import React, { useState } from 'react';
import { LogOut, CreditCard, Mail, Shield, Search } from 'lucide-react';

const Header = ({ isLoggedIn, user, onLogin, onLogout, onShowAdmin, onSearch }) => {
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = (e) => {
    setSearchQuery(e.target.value);
    if (onSearch) {
      onSearch(e.target.value);
    }
  };

  return (
    <header className="bg-gradient-to-r from-saffron via-white to-green shadow-lg sticky top-0 z-50 border-b-4 border-navy">
      <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between gap-4">
        {/* Logo + Title Section (Left) */}
        <div className="flex items-center gap-3">
          <div className="text-2xl font-black text-navy tracking-tight">
            <span className="bg-gradient-to-r from-saffron via-navy to-green bg-clip-text text-transparent">
              BharatCloud AI
            </span>
          </div>
          <div className="px-2 py-1 bg-navy text-white text-[10px] font-bold rounded-full">
            by BTC
          </div>
        </div>

        {/* Search Bar (Center) */}
        <div className="flex-1 max-w-md">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              value={searchQuery}
              onChange={handleSearch}
              placeholder="Search AI tools..."
              className="w-full pl-10 pr-4 py-2 border-2 border-navy rounded-full focus:outline-none focus:ring-2 focus:ring-saffron"
            />
          </div>
        </div>

        {/* Auth Section */}
        <div className="flex items-center gap-4">
          {user?.role === 'admin' && (
            <button
              onClick={onShowAdmin}
              className="px-4 py-2 bg-gray-700 text-white rounded-lg text-sm hover:bg-gray-800 flex items-center gap-2"
            >
              <Shield size={16} />
              Admin Panel
            </button>
          )}

          {!isLoggedIn ? (
            <button
              onClick={onLogin}
              className="px-6 py-2 bg-gradient-to-r from-saffron to-green text-white rounded-lg font-semibold hover:shadow-lg transition-all"
            >
              Login
            </button>
          ) : (
            <div className="relative">
              <button
                onClick={() => setShowProfileMenu(!showProfileMenu)}
                className="w-10 h-10 bg-gradient-to-br from-saffron to-green text-white rounded-full font-bold hover:shadow-lg transition-all flex items-center justify-center"
              >
                {user.email.charAt(0).toUpperCase()}
              </button>

              {showProfileMenu && (
                <div className="absolute right-0 mt-2 w-64 bg-white rounded-lg shadow-xl border-2 border-saffron z-50">
                  <div className="p-4 border-b border-gray-200">
                    <div className="flex items-center gap-2 text-sm text-gray-600 mb-2">
                      <Mail size={16} />
                      <span className="truncate">{user.email}</span>
                    </div>
                    <div className="text-sm text-gray-600 mb-1">
                      <strong>Plan:</strong> {user.subscription.toUpperCase()}
                    </div>
                    <div className="text-sm text-gray-600">
                      <strong>API Copies:</strong> {user.copyCount}/{user.maxCopyLimit}
                    </div>
                  </div>

                  <button 
                    className="w-full px-4 py-3 text-left hover:bg-orange-50 flex items-center gap-2 text-sm border-b"
                    onClick={() => alert('Upgrade feature coming soon!')}
                  >
                    <CreditCard size={16} className="text-saffron" />
                    <span>Upgrade to Premium</span>
                  </button>

                  <button
                    onClick={() => {
                      setShowProfileMenu(false);
                      onLogout();
                    }}
                    className="w-full px-4 py-3 text-left hover:bg-red-50 flex items-center gap-2 text-sm text-red-600"
                  >
                    <LogOut size={16} />
                    <span>Logout</span>
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;