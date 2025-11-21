import React, { useState, useEffect } from 'react';
import { NewsArticle, PressReaderConfig } from '../types';
import { MOCK_NEWS } from '../constants';
import { Newspaper, RefreshCw, Lock, TrendingUp, Settings, Save, Power, Globe, Clock, AlertCircle } from 'lucide-react';
import { format } from 'date-fns';

const LOCAL_STORAGE_KEY = 'consistency_os_pressreader_config';

const DEFAULT_CONFIG: PressReaderConfig = {
  apiKey: '',
  endpointUrl: 'https://api.pressreader.com/v1.0', // Standard base, can be overridden
  autoRefresh: false,
};

export const NewsReader: React.FC = () => {
  const [articles, setArticles] = useState<NewsArticle[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);
  
  // Configuration State
  const [config, setConfig] = useState<PressReaderConfig>(DEFAULT_CONFIG);
  const [showConfig, setShowConfig] = useState(false);
  const [tempConfig, setTempConfig] = useState<PressReaderConfig>(DEFAULT_CONFIG);

  // Load config on mount
  useEffect(() => {
    const savedConfig = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (savedConfig) {
      try {
        const parsed = JSON.parse(savedConfig);
        setConfig({ ...DEFAULT_CONFIG, ...parsed });
        setTempConfig({ ...DEFAULT_CONFIG, ...parsed });
      } catch (e) { console.error("Config load error", e); }
    }
  }, []);

  // Initial Fetch & Auto-Refresh Logic
  useEffect(() => {
    if (config.apiKey) {
      fetchNews();
    } else {
      // Fallback to mock if no key
      setArticles(MOCK_NEWS);
    }

    let interval: any;
    if (config.apiKey && config.autoRefresh) {
      // Poll every 15 minutes
      interval = setInterval(fetchNews, 15 * 60 * 1000);
    }
    return () => clearInterval(interval);
  }, [config.apiKey, config.autoRefresh, config.endpointUrl]);

  const handleSaveConfig = () => {
    setConfig(tempConfig);
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(tempConfig));
    setShowConfig(false);
    // Trigger immediate fetch on save
    setTimeout(() => fetchNews(), 100);
  };

  const handleLogout = () => {
    setConfig(DEFAULT_CONFIG);
    setTempConfig(DEFAULT_CONFIG);
    localStorage.removeItem(LOCAL_STORAGE_KEY);
    setArticles(MOCK_NEWS);
    setShowConfig(false);
  };

  const mapPressReaderDataToArticles = (data: any): NewsArticle[] => {
    // Adapting generic PressReader JSON/XML response to our dashboard
    // Note: Actual fields depend on the specific API version (Authentication vs Content API)
    // This mapping assumes a standard REST response structure
    
    if (!data || !Array.isArray(data.articles)) return [];

    return data.articles.map((item: any, index: number) => ({
      id: item.id || `pr-${index}`,
      title: item.title || item.headline || 'Untitled',
      summary: item.subTitle || item.text || item.snippet || '',
      source: item.source || 'Business Standard',
      author: item.author || 'Staff',
      publishedAt: item.publishedDate ? format(new Date(item.publishedDate), 'MMM dd, HH:mm') : 'Just now',
      category: mapCategory(item.section || 'Global'),
      imageUrl: item.image_url || item.thumbnail || undefined,
      isPremium: true, // Assuming API content is premium
      url: item.url
    }));
  };

  const mapCategory = (section: string): any => {
    const lower = section.toLowerCase();
    if (lower.includes('market')) return 'Markets';
    if (lower.includes('tech')) return 'Tech';
    if (lower.includes('econ')) return 'Economy';
    if (lower.includes('edit') || lower.includes('op-ed')) return 'Opinion';
    return 'Global';
  };

  const fetchNews = async () => {
    if (!config.apiKey) return;

    setLoading(true);
    setError(null);

    try {
      // Construct the query specifically for Business Standard
      // In a real scenario, we might need to pass a specific CID (Content ID) for Business Standard
      const query = `source:"Business Standard" date:today`; 
      const url = `${config.endpointUrl}/search?query=${encodeURIComponent(query)}&limit=10&key=${config.apiKey}`;

      // NOTE: Direct browser calls to PressReader API often require CORS handling.
      // If this fails in a pure client environment, a proxy server is usually required.
      // For this demo, we simulate the network request logic.

      const response = await fetch(url, {
        method: 'GET',
        headers: {
          'Accept': 'application/json',
          // Add Authentication header if using token-based auth instead of query param
          // 'Authorization': `Bearer ${config.apiKey}` 
        }
      });

      if (!response.ok) {
        throw new Error(`API Error: ${response.status} ${response.statusText}`);
      }

      const data = await response.json();
      
      if (data && data.articles) {
        const mappedArticles = mapPressReaderDataToArticles(data);
        setArticles(mappedArticles);
        setLastUpdated(new Date());
      } else {
        // If API connects but returns empty/different structure, keep mock or show empty
        console.warn('Unexpected API response structure', data);
        // FALLBACK for demo purposes if API call fails due to invalid key/CORS
        setArticles(MOCK_NEWS); 
      }

    } catch (err: any) {
      console.error("PressReader Fetch Error:", err);
      setError("Connection failed. Showing cached data.");
      // Fallback to Mock Data on error so UI doesn't break
      setArticles(MOCK_NEWS);
    } finally {
      setLoading(false);
    }
  };

  const mainArticle = articles[0];
  const sidebarArticles = articles.slice(1, 4);
  const gridArticles = articles.slice(4);

  return (
    <div className="space-y-8 animate-in fade-in duration-500 relative">
      
      {/* Config Modal */}
      {showConfig && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
          <div className="bg-white w-full max-w-md p-8 shadow-2xl border border-brand-gold">
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-serif text-2xl text-brand-navy">API Settings</h3>
              <button onClick={() => setShowConfig(false)}><Settings className="w-5 h-5 text-slate-400" /></button>
            </div>
            
            <div className="space-y-4 mb-8">
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-widest text-slate-500 mb-1">
                  Subscription / API Key
                </label>
                <input 
                  type="password" 
                  value={tempConfig.apiKey}
                  onChange={(e) => setTempConfig({...tempConfig, apiKey: e.target.value})}
                  className="w-full bg-slate-50 border border-slate-200 p-3 font-mono text-xs focus:border-brand-navy outline-none"
                  placeholder="Enter your PressReader Key"
                />
              </div>
              
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-widest text-slate-500 mb-1">
                  Endpoint URL
                </label>
                <input 
                  type="text" 
                  value={tempConfig.endpointUrl}
                  onChange={(e) => setTempConfig({...tempConfig, endpointUrl: e.target.value})}
                  className="w-full bg-slate-50 border border-slate-200 p-3 font-mono text-xs focus:border-brand-navy outline-none"
                  placeholder="https://api.pressreader.com/v1.0"
                />
              </div>

              <div className="flex items-center gap-2">
                 <input 
                   type="checkbox" 
                   id="autoRefresh"
                   checked={tempConfig.autoRefresh}
                   onChange={(e) => setTempConfig({...tempConfig, autoRefresh: e.target.checked})}
                   className="accent-brand-navy"
                 />
                 <label htmlFor="autoRefresh" className="text-sm text-slate-700 cursor-pointer select-none">
                   Enable 15-min Auto Refresh
                 </label>
              </div>
            </div>

            <div className="flex gap-3">
              <button 
                onClick={handleSaveConfig}
                className="flex-1 bg-brand-navy text-white py-3 text-xs font-bold uppercase tracking-widest hover:bg-slate-800 transition-colors flex items-center justify-center gap-2"
              >
                <Save className="w-4 h-4" /> Connect
              </button>
              {config.apiKey && (
                 <button 
                   onClick={handleLogout}
                   className="px-4 border border-rose-200 text-rose-600 hover:bg-rose-50 transition-colors"
                   title="Clear Credentials"
                 >
                   <Power className="w-4 h-4" />
                 </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Header */}
      <div className="flex flex-col md:flex-row md:justify-between md:items-center border-b border-slate-200 pb-6 gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Newspaper className="w-4 h-4 text-brand-navy" />
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500">
              {config.apiKey ? 'Live Feed Active' : 'Preview Mode'}
            </span>
            {config.apiKey && <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></div>}
          </div>
          <h2 className="font-serif text-4xl text-slate-900">Market Intelligence</h2>
          <p className="font-sans text-sm text-slate-500 mt-1 flex items-center gap-2">
            Source: <span className="font-bold text-brand-navy">Business Standard</span> 
            {lastUpdated && (
              <span className="text-xs text-slate-400 border-l border-slate-300 pl-2 ml-2">
                Updated: {format(lastUpdated, 'HH:mm')}
              </span>
            )}
          </p>
        </div>
        
        <div className="flex items-center gap-3">
          {error && (
            <div className="text-xs text-rose-600 flex items-center gap-1 bg-rose-50 px-3 py-1 border border-rose-100">
              <AlertCircle className="w-3 h-3" /> {error}
            </div>
          )}
          
          <button 
            onClick={fetchNews} 
            disabled={loading}
            className="p-2 text-slate-400 hover:text-brand-navy transition-colors disabled:opacity-50"
            title="Refresh Feed"
          >
            <RefreshCw className={`w-5 h-5 ${loading ? 'animate-spin' : ''}`} />
          </button>
          
          <button 
            onClick={() => setShowConfig(true)}
            className={`flex items-center gap-2 px-4 py-2 text-[10px] font-bold uppercase tracking-widest border transition-all
              ${config.apiKey ? 'bg-slate-50 border-slate-200 text-slate-700' : 'bg-brand-navy text-white border-brand-navy hover:bg-slate-800'}`}
          >
            <Settings className="w-3 h-3" /> {config.apiKey ? 'Config' : 'Connect Account'}
          </button>
        </div>
      </div>

      {loading && articles.length === 0 ? (
        <div className="h-96 flex flex-col items-center justify-center text-slate-400 space-y-4">
          <RefreshCw className="w-8 h-8 animate-spin text-brand-gold" />
          <span className="text-xs uppercase tracking-widest">Fetching from PressReader...</span>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Main Column */}
          <div className="lg:col-span-2 space-y-8">
            {mainArticle && (
              <div className="group cursor-pointer">
                <div className="relative h-[400px] w-full overflow-hidden mb-6 bg-slate-200">
                  {mainArticle.imageUrl ? (
                    <img 
                      src={mainArticle.imageUrl} 
                      alt={mainArticle.title} 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center bg-brand-navy text-brand-cream">
                      <Newspaper size={48} className="mb-4 opacity-50" />
                      <span className="text-xs uppercase tracking-widest opacity-50">No Image Available</span>
                    </div>
                  )}
                  <div className="absolute bottom-0 left-0 bg-brand-navy text-white px-4 py-2 text-[10px] font-bold uppercase tracking-widest flex items-center gap-2">
                    {mainArticle.category}
                  </div>
                </div>
                
                <div className="flex items-center gap-2 mb-3 text-xs text-slate-500 font-sans border-b border-slate-100 pb-3">
                  <Globe className="w-3 h-3 text-brand-gold" />
                  <span className="font-bold text-brand-navy">{mainArticle.source}</span>
                  <span>•</span>
                  <span className="uppercase">{mainArticle.author || 'Editorial'}</span>
                  <span className="ml-auto flex items-center gap-1 text-slate-400">
                    <Clock className="w-3 h-3" /> {mainArticle.publishedAt}
                  </span>
                </div>

                <h3 className="font-serif text-4xl leading-tight text-slate-900 mb-4 group-hover:text-brand-navy transition-colors">
                  {mainArticle.title}
                </h3>
                <p className="font-sans text-slate-600 leading-relaxed text-lg mb-4">
                  {mainArticle.summary}
                </p>
                {mainArticle.url && (
                   <a href={mainArticle.url} target="_blank" rel="noreferrer" className="inline-block text-xs font-bold uppercase tracking-widest border-b border-slate-300 pb-1 hover:border-brand-navy transition-all">
                     Read Full Story via PressReader
                   </a>
                )}
              </div>
            )}

            {/* Secondary Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-8 border-t border-slate-200">
              {gridArticles.map(article => (
                <div key={article.id} className="group cursor-pointer">
                   <div className="flex items-center gap-2 mb-2 text-[10px] font-bold uppercase tracking-widest text-slate-400">
                      <span className="text-brand-navy">{article.category}</span>
                      <span>•</span>
                      <span>{article.publishedAt}</span>
                   </div>
                   <h4 className="font-serif text-xl leading-snug text-slate-900 mb-2 group-hover:text-brand-navy transition-colors">
                     {article.title}
                   </h4>
                   <p className="font-sans text-sm text-slate-500 line-clamp-3">
                     {article.summary}
                   </p>
                </div>
              ))}
            </div>
          </div>

          {/* Sidebar (Ticker) */}
          <div className="lg:border-l lg:border-slate-200 lg:pl-8 space-y-8">
            <div className="flex items-center gap-2 mb-4 pb-2 border-b border-slate-900">
              <TrendingUp className="w-4 h-4 text-brand-navy" />
              <span className="text-xs font-bold uppercase tracking-widest">Trending Now</span>
            </div>

            <div className="space-y-6">
              {sidebarArticles.map(article => (
                <div key={article.id} className="group cursor-pointer">
                   <div className="h-32 w-full bg-slate-100 mb-3 overflow-hidden relative">
                      {article.imageUrl ? (
                        <img 
                          src={article.imageUrl} 
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" 
                          alt=""
                        />
                      ) : (
                        <div className="w-full h-full bg-slate-200 flex items-center justify-center">
                          <Newspaper className="text-slate-300 w-8 h-8" />
                        </div>
                      )}
                      {article.isPremium && (
                        <div className="absolute top-2 right-2 bg-brand-black text-brand-gold p-1">
                           <Lock className="w-3 h-3" />
                        </div>
                      )}
                   </div>
                   <div className="flex items-center justify-between mb-2">
                      <span className="text-[9px] font-bold uppercase tracking-wider text-brand-navy">{article.source}</span>
                   </div>
                   <h5 className="font-serif text-lg leading-tight text-slate-900 mb-2 group-hover:underline decoration-brand-gold decoration-1 underline-offset-4">
                     {article.title}
                   </h5>
                   <div className="text-[10px] text-slate-400">{article.publishedAt}</div>
                </div>
              ))}
            </div>

            {/* Status Widget */}
            {!config.apiKey && (
              <div className="bg-brand-cream p-6 text-center border border-brand-gold/30 mt-8">
                 <Newspaper className="w-8 h-8 text-brand-navy mx-auto mb-3" />
                 <h4 className="font-serif text-lg italic mb-2 text-brand-navy">Connect Your Account</h4>
                 <p className="text-xs text-slate-600 mb-4">
                   Login with your PressReader credentials to fetch the latest edition of Business Standard automatically.
                 </p>
                 <button 
                   onClick={() => setShowConfig(true)}
                   className="w-full bg-brand-navy text-white py-3 text-[10px] font-bold uppercase tracking-widest hover:bg-slate-800 transition-colors"
                 >
                   Configure Now
                 </button>
              </div>
            )}
          </div>

        </div>
      )}
    </div>
  );
};