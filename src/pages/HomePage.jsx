import React, { useState, useEffect } from 'react';
import Header from '../components/Header';
import CategoryTabs from '../components/CategoryTabs';
import APICard from '../components/APICard';
import LoginModal from '../components/LoginModal';
import IndianFlag3D from '../components/IndianFlag3D';
import { authAPI, apiKeysAPI } from '../services/api';
import { subscribeToApiKeys } from '../services/firebase';
import { Loader, AlertCircle } from 'lucide-react';

const HomePage = ({ onShowAdmin }) => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState(null);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [activeCategory, setActiveCategory] = useState('All');
  const [apiKeys, setApiKeys] = useState([]);
  const [filteredKeys, setFilteredKeys] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = ['All', 'Gemini', 'GPT', 'Claude', 'Bharat Cloud AI'];

  // Check if user is logged in on mount
  useEffect(() => {
    const token = localStorage.getItem('token');
    const savedUser = localStorage.getItem('user');
    
    if (token && savedUser) {
      setIsLoggedIn(true);
      setUser(JSON.parse(savedUser));
      fetchUserData();
    }
  }, []);

  // Subscribe to real-time Firebase updates
  useEffect(() => {
    const unsubscribe = subscribeToApiKeys((keys) => {
      setApiKeys(keys);
      setFilteredKeys(keys);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  // Filter based on category and search
  useEffect(() => {
    let filtered = apiKeys;

    // Category filter
    if (activeCategory !== 'All') {
      filtered = filtered.filter(key => 
        key.category === activeCategory || 
        key.toolName.toLowerCase().includes(activeCategory.toLowerCase())
      );
    }

    // Search filter
    if (searchQuery) {
      filtered = filtered.filter(key =>
        key.toolName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        key.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
        key.details.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    setFilteredKeys(filtered);
  }, [activeCategory, searchQuery, apiKeys]);

  const handleSearch = (query) => {
    setSearchQuery(query);
  };

  const fetchUserData = async () => {
    try {
      const response = await authAPI.getMe();
      setUser(response.data.data);
      localStorage.setItem('user', JSON.stringify(response.data.data));
    } catch (error) {
      console.error('Error fetching user data:', error);
    }
  };

  const handleLogin = async (email, password) => {
    try {
      const response = await authAPI.login(email, password);
      const { token, ...userData } = response.data.data;
      
      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(userData));
      
      setIsLoggedIn(true);
      setUser(userData);
      setShowLoginModal(false);
    } catch (error) {
      throw error;
    }
  };

  const handleRegister = async (email, password) => {
    try {
      const response = await authAPI.register(email, password);
      const { token, ...userData } = response.data.data;
      
      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(userData));
      
      setIsLoggedIn(true);
      setUser(userData);
      setShowLoginModal(false);
    } catch (error) {
      throw error;
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setIsLoggedIn(false);
    setUser(null);
  };

  const handleCopyKey = async (keyId, apiKey) => {
    try {
      const response = await apiKeysAPI.copy(keyId);
      
      // Update user data
      setUser(prev => ({
        ...prev,
        copyCount: response.data.data.copyCount,
        remainingCopies: response.data.data.remainingCopies
      }));

      // Copy to clipboard
      await navigator.clipboard.writeText(apiKey);
      
      alert(`✅ API Key copied! ${response.data.data.remainingCopies} copies remaining.`);
    } catch (error) {
      const message = error.response?.data?.message || 'Failed to copy API key';
      alert(`❌ ${message}`);
      throw error;
    }
  };

  const filteredApiKeys = activeCategory === 'All' 
    ? filteredKeys 
    : filteredKeys.filter(key => key.category === activeCategory);

  return (
    <div className="min-h-screen bg-gradient-to-b from-saffron via-white to-green relative">
      {/* 3D Indian Flag Background */}
      <IndianFlag3D />
      
      <Header
        isLoggedIn={isLoggedIn}
        user={user}
        onLogin={() => setShowLoginModal(true)}
        onLogout={handleLogout}
        onShowAdmin={onShowAdmin}
        onSearch={handleSearch}
      />

      <main className="max-w-7xl mx-auto px-4 py-8">
        {/* Category Tabs */}
        <CategoryTabs
          categories={categories}
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
          allAiTools={apiKeys}
        />

        {/* Search Results Info */}
        {searchQuery && (
          <div className="text-center mb-4">
            <p className="text-navy font-semibold">
              Showing {filteredApiKeys.length} results for "{searchQuery}"
            </p>
          </div>
        )}

        {/* Loading State */}
        {loading && (
          <div className="flex flex-col items-center justify-center py-20">
            <Loader className="animate-spin text-saffron mb-4" size={48} />
            <p className="text-gray-600">Loading API keys...</p>
          </div>
        )}

        {/* Error State */}
        {error && (
          <div className="flex items-center justify-center py-20">
            <div className="bg-red-100 border border-red-400 text-red-700 px-6 py-4 rounded-lg flex items-center gap-3">
              <AlertCircle size={24} />
              <span>{error}</span>
            </div>
          </div>
        )}

        {/* API Keys Grid */}
        {!loading && !error && (
          <>
            {filteredApiKeys.length === 0 ? (
              <div className="text-center py-20">
                <p className="text-gray-600 text-lg">
                  {searchQuery 
                    ? `No results found for "${searchQuery}"`
                    : 'No API keys available in this category.'}
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6 pb-8 px-4">
                {filteredApiKeys.map((apiKey) => (
                  <APICard
                    key={apiKey._id || apiKey.firebaseId}
                    apiKey={apiKey}
                    isLoggedIn={isLoggedIn}
                    onCopy={handleCopyKey}
                  />
                ))}
              </div>
            )}
          </>
        )}
      </main>

      {/* Login Modal */}
      <LoginModal
        isOpen={showLoginModal}
        onClose={() => setShowLoginModal(false)}
        onLogin={handleLogin}
        onRegister={handleRegister}
      />
    </div>
  );
};

export default HomePage;