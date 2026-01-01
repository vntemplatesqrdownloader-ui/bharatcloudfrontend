import React, { useState } from 'react';
import { Copy, Check, Lock, Calendar } from 'lucide-react';

const APICard = ({ apiKey, isLoggedIn, onCopy }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    if (!isLoggedIn) {
      alert('⚠️ Please login to copy API keys!');
      return;
    }

    try {
      await onCopy(apiKey._id, apiKey.apiKey);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      console.error('Copy error:', error);
    }
  };

  const maskApiKey = (key) => {
    if (!isLoggedIn) {
      return key.slice(0, -5) + '•••••';
    }
    return key;
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-IN', { 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric' 
    });
  };

  const isExpired = new Date(apiKey.expiryDate) < new Date();

  return (
    <div className={`bg-white rounded-xl shadow-xl p-6 border-4 transition-all hover:shadow-2xl hover:scale-105 ${
      isExpired ? 'border-red-500 opacity-60' : 'border-transparent bg-gradient-to-br from-orange-50 via-white to-green-50'
    }`}>
      {/* Category Badge */}
      <div className="flex justify-between items-start mb-4">
        <span className="px-3 py-1 bg-gradient-to-r from-saffron to-green text-white text-xs font-bold rounded-full">
          {apiKey.category}
        </span>
        {isExpired && (
          <span className="px-3 py-1 bg-red-500 text-white text-xs font-bold rounded-full">
            EXPIRED
          </span>
        )}
      </div>

      {/* Tool Name */}
      <h3 className="text-xl font-bold text-gray-800 mb-3">
        {apiKey.toolName}
      </h3>

      {/* API Key Display */}
      <div className="bg-gray-50 rounded-lg p-3 mb-4 flex items-center justify-between border border-gray-200">
        <code className="text-sm font-mono text-gray-700 truncate flex-1">
          {maskApiKey(apiKey.apiKey)}
        </code>
        <button
          onClick={handleCopy}
          disabled={isExpired}
          className={`ml-2 p-2 rounded-lg transition-all ${
            isExpired 
              ? 'bg-gray-300 cursor-not-allowed'
              : copied
                ? 'bg-green text-white'
                : 'bg-saffron text-white hover:bg-orange-600'
          }`}
          title={isLoggedIn ? 'Copy API Key' : 'Login to copy'}
        >
          {copied ? <Check size={18} /> : isLoggedIn ? <Copy size={18} /> : <Lock size={18} />}
        </button>
      </div>

      {/* Details */}
      <p className="text-sm text-gray-600 mb-4 line-clamp-3">
        {apiKey.details}
      </p>

      {/* Expiry Date */}
      <div className="flex items-center justify-between text-xs text-gray-500 pt-3 border-t border-gray-200">
        <div className="flex items-center gap-1">
          <Calendar size={14} />
          <span>Expires: {formatDate(apiKey.expiryDate)}</span>
        </div>
        <span className="text-gray-400">
          Copies: {apiKey.copyCount || 0}
        </span>
      </div>
    </div>
  );
};

export default APICard;