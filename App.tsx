
import React, { useState, useEffect } from 'react';
import { INITIAL_CATEGORIES } from './constants';
import { Category, AppState } from './types';
import { GiphyService } from './services/giphyService';
import triggerConfetti from './components/Confetti';

const CategoryCard: React.FC<{ 
  category: Category; 
  isSelected: boolean; 
  onSelect: (cat: Category) => void 
}> = ({ category, isSelected, onSelect }) => (
  <button
    onClick={() => onSelect(category)}
    className={`p-6 rounded-3xl transition-all transform hover:scale-105 active:scale-95 flex flex-col items-center justify-center gap-3 shadow-lg border-4 ${
      isSelected 
        ? `${category.color} border-white ring-4 ring-yellow-400` 
        : 'bg-white border-transparent text-gray-700 hover:bg-gray-50'
    }`}
  >
    <span className="text-5xl">{category.icon}</span>
    <span className={`text-xl font-bold ${isSelected ? 'text-white' : 'text-gray-800'}`}>
      {category.name}
    </span>
  </button>
);

const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>('KEY_ENTRY');
  const [giphyKey, setGiphyKey] = useState("");
  const [categories, setCategories] = useState<Category[]>(INITIAL_CATEGORIES);
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null);
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [loadingMessage, setLoadingMessage] = useState("Looking in the magic hat...");
  const [error, setError] = useState<string | null>(null);
  const [customName, setCustomName] = useState("");

  // Load key from localStorage if it exists
  useEffect(() => {
    const savedKey = localStorage.getItem('giphy_api_key');
    if (savedKey) {
      setGiphyKey(savedKey);
      GiphyService.initialize(savedKey);
      setAppState('SELECTING');
    }
  }, []);

  const handleSaveKey = (e: React.FormEvent) => {
    e.preventDefault();
    if (!giphyKey.trim()) return;
    
    localStorage.setItem('giphy_api_key', giphyKey);
    GiphyService.initialize(giphyKey);
    setAppState('SELECTING');
  };

  const handleAddCustomCategory = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customName.trim()) return;
    
    const newCat: Category = {
      id: Date.now().toString(),
      name: customName,
      icon: '✨',
      prompt: customName,
      color: 'bg-purple-400'
    };
    setCategories([...categories, newCat]);
    setSelectedCategory(newCat);
    setCustomName("");
  };

  const startGiphySearch = async () => {
    if (!selectedCategory) return;
    
    setError(null);
    setAppState('GENERATING');
    
    const messages = [
      "Searching for the best GIF...",
      "Found something sparkly...",
      "Getting the confetti ready...",
      "Almost there! ✨"
    ];

    let msgIdx = 0;
    const messageInterval = setInterval(() => {
      setLoadingMessage(messages[msgIdx % messages.length]);
      msgIdx++;
    }, 1500);

    try {
      const result = await GiphyService.findRewardGif(selectedCategory.name);
      setImageUrl(result.imageUrl);
      setAppState('REWARD');
      triggerConfetti();
    } catch (err: any) {
      setError(err.message || "Oops! Giphy is sleepy. Try again!");
      setAppState('SELECTING');
    } finally {
      clearInterval(messageInterval);
    }
  };

  const reset = () => {
    setImageUrl(null);
    setAppState('SELECTING');
    setError(null);
  };

  const clearKey = () => {
    localStorage.removeItem('giphy_api_key');
    setGiphyKey("");
    setAppState('KEY_ENTRY');
  };

  if (appState === 'KEY_ENTRY') {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-indigo-100 to-purple-100">
        <div className="bg-white p-10 rounded-[3rem] shadow-2xl max-w-md border-b-8 border-purple-200 animate-in zoom-in duration-500">
          <span className="text-8xl mb-6 block animate-bounce">🎁</span>
          <h1 className="text-4xl font-kids text-purple-600 mb-4">Magic Reward GIF</h1>
          <p className="text-gray-600 mb-8 font-semibold">Ready for surprises? Enter your Giphy API Key to start the magic!</p>
          
          <form onSubmit={handleSaveKey} className="space-y-4">
            <input 
              type="password"
              value={giphyKey}
              onChange={(e) => setGiphyKey(e.target.value)}
              placeholder="Your Giphy API Key"
              className="w-full bg-gray-50 border-4 border-gray-100 rounded-3xl px-6 py-4 text-center text-lg focus:outline-none focus:border-purple-400 transition-colors"
              required
            />
            <button
              type="submit"
              className="w-full bg-purple-500 hover:bg-purple-600 text-white font-bold py-4 px-8 rounded-3xl text-xl shadow-lg transition-transform hover:scale-105 active:scale-95"
            >
              Let's Go! ✨
            </button>
          </form>
          
          <p className="mt-8 text-xs text-gray-400">
            Don't have a key? Get one for free at <a href="https://developers.giphy.com/dashboard/" target="_blank" className="underline">developers.giphy.com</a>
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pb-20">
      <header className="bg-white shadow-sm py-6 mb-8 sticky top-0 z-10 border-b-4 border-yellow-200">
        <div className="container mx-auto px-4 flex justify-between items-center">
          <h1 className="text-3xl font-kids text-orange-500 flex items-center gap-2 cursor-pointer" onClick={reset}>
            <span className="text-4xl">🌟</span> Magic Rewards
          </h1>
          <div className="flex gap-4">
            <button 
              onClick={clearKey}
              className="text-gray-400 hover:text-red-500 text-sm font-bold flex items-center gap-1"
            >
              Change Key 🔑
            </button>
            {appState === 'REWARD' && (
              <button 
                onClick={reset}
                className="bg-yellow-400 hover:bg-yellow-500 text-yellow-900 font-bold py-2 px-6 rounded-full transition-colors"
              >
                Start Over
              </button>
            )}
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 max-w-4xl">
        {appState === 'SELECTING' && (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
            <div className="text-center mb-10">
              <h2 className="text-4xl font-kids text-gray-800 mb-2">Pick your reward!</h2>
              <p className="text-lg text-gray-500">What would make you happy today?</p>
            </div>

            {error && (
              <div className="bg-red-50 text-red-600 p-4 rounded-2xl mb-6 text-center border-2 border-red-200 font-bold">
                {error}
              </div>
            )}

            <div className="grid grid-cols-2 md:grid-cols-3 gap-6 mb-12">
              {categories.map(cat => (
                <CategoryCard 
                  key={cat.id} 
                  category={cat} 
                  isSelected={selectedCategory?.id === cat.id} 
                  onSelect={setSelectedCategory} 
                />
              ))}
            </div>

            <div className="bg-white p-8 rounded-[2.5rem] shadow-md border-b-4 border-gray-100 mb-20">
              <h3 className="text-xl font-bold text-gray-700 mb-4 flex items-center gap-2">
                <span>🎨</span> Create a new one?
              </h3>
              <form onSubmit={handleAddCustomCategory} className="flex gap-3">
                <input 
                  type="text" 
                  value={customName}
                  onChange={(e) => setCustomName(e.target.value)}
                  placeholder="Type anything... like 'Golden Kittens'"
                  className="flex-1 bg-gray-50 border-2 border-gray-100 rounded-2xl px-6 py-4 text-lg focus:outline-none focus:border-purple-300 transition-colors"
                />
                <button 
                  type="submit"
                  className="bg-purple-500 hover:bg-purple-600 text-white font-bold py-4 px-8 rounded-2xl transition-all shadow-md active:scale-95"
                >
                  Add
                </button>
              </form>
            </div>

            <div className="fixed bottom-8 left-0 right-0 px-4 flex justify-center z-20">
              <button
                disabled={!selectedCategory}
                onClick={startGiphySearch}
                className={`w-full max-w-md py-6 px-10 rounded-full text-2xl font-kids shadow-2xl transform transition-all flex items-center justify-center gap-4 ${
                  selectedCategory 
                    ? 'bg-gradient-to-r from-orange-400 to-pink-500 text-white hover:scale-105 active:scale-95' 
                    : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                }`}
              >
                <span>🎁</span> GIVE ME MY REWARD!
              </button>
            </div>
          </div>
        )}

        {appState === 'GENERATING' && (
          <div className="flex flex-col items-center justify-center py-20 text-center animate-in fade-in duration-500">
            <div className="text-9xl mb-8 animate-spin-slow">🎩</div>
            <h2 className="text-4xl font-kids text-orange-500 mb-6">{loadingMessage}</h2>
            <div className="w-64 h-4 bg-gray-200 rounded-full overflow-hidden">
              <div className="h-full bg-gradient-to-r from-purple-400 to-pink-500 animate-[loading_1.5s_ease-in-out_infinite]"></div>
            </div>
            <style>{`
              @keyframes loading {
                0% { width: 0%; transform: translateX(-100%); }
                50% { width: 100%; transform: translateX(0); }
                100% { width: 0%; transform: translateX(100%); }
              }
              .animate-spin-slow { animation: spin 3s linear infinite; }
              @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
            `}</style>
          </div>
        )}

        {appState === 'REWARD' && imageUrl && (
          <div className="flex flex-col items-center py-4 animate-in zoom-in duration-700">
            <div className="text-center mb-8">
              <h2 className="text-6xl font-kids text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-purple-600 mb-4 animate-bounce">
                Hooray! 🥳
              </h2>
              <p className="text-xl font-bold text-gray-600">You earned a {selectedCategory?.name} reward!</p>
            </div>

            <div className="relative group mb-8">
              <div className="absolute -inset-6 bg-gradient-to-r from-pink-500 via-yellow-400 to-cyan-500 rounded-[4rem] blur-2xl opacity-60 animate-pulse"></div>
              
              <div className="relative bg-white p-6 rounded-[3rem] shadow-2xl border-4 border-white overflow-hidden max-w-full min-h-[400px] flex items-center justify-center">
                <img 
                  src={imageUrl}
                  alt={selectedCategory?.name}
                  className="w-full max-w-[500px] rounded-[2rem] shadow-inner"
                  style={{ maxHeight: '60vh', objectFit: 'contain' }}
                />
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-6 mt-8">
              <button 
                onClick={triggerConfetti}
                className="bg-pink-500 hover:bg-pink-600 text-white font-bold py-5 px-12 rounded-[2rem] text-2xl shadow-xl transition-transform hover:scale-110 active:scale-95 flex items-center gap-3 font-kids"
              >
                <span>🎉</span> MORE PARTY!
              </button>
              <button 
                onClick={reset}
                className="bg-white border-4 border-gray-100 hover:border-yellow-200 text-gray-700 font-bold py-5 px-12 rounded-[2rem] text-2xl shadow-xl transition-transform hover:scale-110 active:scale-95 flex items-center gap-3 font-kids"
              >
                <span>🔄</span> New Reward
              </button>
            </div>
          </div>
        )}
      </main>

      <footer className="mt-20 py-8 text-center text-gray-400 text-sm">
        Powered by Giphy Magic ✨
      </footer>
    </div>
  );
};

export default App;
