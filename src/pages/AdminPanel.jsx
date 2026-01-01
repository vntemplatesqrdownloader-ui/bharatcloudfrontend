import React, { useState, useEffect } from 'react';
import { adminAPI } from '../services/api';
import { 
  Plus, 
  Trash2, 
  Edit, 
  Save, 
  X, 
  Users, 
  Key, 
  Copy as CopyIcon, 
  Eye,
  Loader,
  ArrowLeft
} from 'lucide-react';

const AdminPanel = ({ onBack }) => {
  const [apiKeys, setApiKeys] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  
  // Form state
  const [formData, setFormData] = useState({
    apiKey: '',
    toolName: '',
    category: '',
    details: ''
  });

  const [editingId, setEditingId] = useState(null);
  const [showCategorySuggestions, setShowCategorySuggestions] = useState(false);
  
  // Popular AI categories for suggestions
  const categorySuggestions = [
    'ChatGPT', 'Claude', 'Gemini', 'GPT-4', 'LLaMA', 'DeepSeek', 'Mistral', 'Mixtral',
    'Falcon', 'Cohere', 'Qwen', 'DALL·E', 'Midjourney', 'Stable Diffusion', 'Leonardo AI',
    'Runway ML', 'Pika Labs', 'Luma AI', 'Sora', 'ElevenLabs', 'PlayHT', 'Whisper',
    'Jasper AI', 'Writesonic', 'Copy.ai', 'Ollama', 'LM Studio', 'Auto-GPT', 'LangChain',
    'Hugging Face', 'TensorFlow', 'PyTorch', 'Bharat Cloud AI'
  ];

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [statsRes, keysRes] = await Promise.all([
        adminAPI.getStats(),
        adminAPI.getAllUsers() // We'll use this to get keys indirectly
      ]);
      
      setStats(statsRes.data.data);
      // Fetch keys from Firebase or backend
      fetchAllKeys();
    } catch (error) {
      console.error('Error fetching admin data:', error);
      alert('❌ Failed to load admin data');
    } finally {
      setLoading(false);
    }
  };

  const fetchAllKeys = async () => {
    // This should fetch from your backend API
    try {
      const response = await fetch(`${process.env.REACT_APP_API_URL || 'http://localhost:5000/api'}/keys`);
      const data = await response.json();
      if (data.success) {
        setApiKeys(data.data);
      }
    } catch (error) {
      console.error('Error fetching keys:', error);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Show suggestions when typing in category
    if (name === 'category') {
      setShowCategorySuggestions(value.length > 0);
    }
  };

  const handleCategorySelect = (category) => {
    setFormData(prev => ({
      ...prev,
      category: category
    }));
    setShowCategorySuggestions(false);
  };

  const filteredSuggestions = categorySuggestions.filter(cat =>
    cat.toLowerCase().includes(formData.category.toLowerCase())
  );

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.apiKey || !formData.toolName || !formData.details) {
      alert('⚠️ Please fill all fields!');
      return;
    }

    setSubmitting(true);

    try {
      if (editingId) {
        // Update existing key
        await adminAPI.updateKey(editingId, formData);
        alert('✅ API Key updated successfully!');
        setEditingId(null);
      } else {
        // Create new key
        await adminAPI.createKey(formData);
        alert('✅ API Key created successfully! It will appear on the website instantly.');
      }

      // Reset form
      setFormData({
        apiKey: '',
        toolName: '',
        category: '',
        details: ''
      });
      setShowCategorySuggestions(false);

      // Refresh data
      fetchData();
    } catch (error) {
      console.error('Error submitting form:', error);
      alert(`❌ ${error.response?.data?.message || 'Failed to save API key'}`);
    } finally {
      setSubmitting(false);
    }
  };

  const handleEdit = (key) => {
    setFormData({
      apiKey: key.apiKey,
      toolName: key.toolName,
      category: key.category,
      details: key.details
    });
    setEditingId(key._id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this API key?')) {
      return;
    }

    try {
      await adminAPI.deleteKey(id);
      alert('✅ API Key deleted successfully!');
      fetchData();
    } catch (error) {
      console.error('Error deleting key:', error);
      alert('❌ Failed to delete API key');
    }
  };

  const cancelEdit = () => {
    setEditingId(null);
    setFormData({
      apiKey: '',
      toolName: '',
      category: '',
      details: ''
    });
    setShowCategorySuggestions(false);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-saffron via-white to-green flex items-center justify-center">
        <div className="text-center">
          <Loader className="animate-spin text-saffron mx-auto mb-4" size={48} />
          <p className="text-gray-600">Loading admin panel...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-saffron via-white to-green">
      {/* Header */}
      <div className="bg-gradient-to-r from-saffron via-white to-green shadow-lg border-b-4 border-navy">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              onClick={onBack}
              className="p-2 hover:bg-gray-100 rounded-lg transition-all"
            >
              <ArrowLeft size={24} className="text-gray-700" />
            </button>
            <h1 className="text-2xl font-bold bg-gradient-to-r from-saffron to-green bg-clip-text text-transparent">
              Admin Panel
            </h1>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Stats Cards */}
        {stats && (
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <div className="bg-white rounded-xl shadow-lg p-6 border-2 border-saffron">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm">Total Users</p>
                  <p className="text-3xl font-bold text-gray-800">{stats.totalUsers}</p>
                </div>
                <Users className="text-saffron" size={40} />
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6 border-2 border-green">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm">Active API Keys</p>
                  <p className="text-3xl font-bold text-gray-800">{stats.totalApiKeys}</p>
                </div>
                <Key className="text-green" size={40} />
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6 border-2 border-navy">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm">Total Copies</p>
                  <p className="text-3xl font-bold text-gray-800">{stats.totalCopies}</p>
                </div>
                <CopyIcon className="text-navy" size={40} />
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6 border-2 border-purple-500">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm">Total Views</p>
                  <p className="text-3xl font-bold text-gray-800">{stats.totalViews}</p>
                </div>
                <Eye className="text-purple-500" size={40} />
              </div>
            </div>
          </div>
        )}

        {/* Upload Form */}
        <div className="bg-white rounded-xl shadow-lg p-8 mb-8 border-2 border-saffron">
          <div className="flex items-center gap-3 mb-6">
            <Plus className="text-saffron" size={28} />
            <h2 className="text-2xl font-bold text-gray-800">
              {editingId ? 'Edit API Key' : 'Add New API Key'}
            </h2>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* API Key Input */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                API Key <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="apiKey"
                value={formData.apiKey}
                onChange={handleInputChange}
                required
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-saffron focus:outline-none"
                placeholder="sk-proj-xxxxxxxxxxxxx or AIzaSyXXXXXXXXXX"
              />
            </div>

            {/* Tool Name Input */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                AI Tool Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="toolName"
                value={formData.toolName}
                onChange={handleInputChange}
                required
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-saffron focus:outline-none"
                placeholder="e.g., Google Gemini Pro, OpenAI GPT-4"
              />
            </div>

            {/* Category Input with Autocomplete */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                AI Category / Name <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <input
                  type="text"
                  name="category"
                  value={formData.category}
                  onChange={handleInputChange}
                  onFocus={() => setShowCategorySuggestions(formData.category.length > 0)}
                  onBlur={() => setTimeout(() => setShowCategorySuggestions(false), 200)}
                  required
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-saffron focus:outline-none"
                  placeholder="e.g., ChatGPT, Gemini, Claude, Mistral, etc."
                />
                
                {/* Autocomplete Suggestions */}
                {showCategorySuggestions && filteredSuggestions.length > 0 && (
                  <div className="absolute z-10 w-full mt-1 bg-white border-2 border-saffron rounded-lg shadow-xl max-h-60 overflow-y-auto">
                    {filteredSuggestions.map((cat, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => handleCategorySelect(cat)}
                        className="w-full px-4 py-2 text-left hover:bg-gradient-to-r hover:from-saffron hover:to-green hover:text-white transition-all text-sm"
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                )}
              </div>
              <p className="text-xs text-gray-500 mt-1">
                💡 Type karo aur suggestions milenge, ya manually koi bhi AI naam daal sakte ho
              </p>
            </div>

            {/* Details Textarea */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Details / Description <span className="text-red-500">*</span>
              </label>
              <textarea
                name="details"
                value={formData.details}
                onChange={handleInputChange}
                required
                rows={4}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-saffron focus:outline-none resize-none"
                placeholder="Describe the API key, usage limits, features, etc."
              />
            </div>

            {/* Submit Buttons */}
            <div className="flex gap-4">
              <button
                type="submit"
                disabled={submitting}
                className="flex-1 py-3 bg-gradient-to-r from-saffron to-green text-white font-bold rounded-lg hover:shadow-lg transition-all disabled:opacity-50 flex items-center justify-center gap-2"
              >
                {submitting ? (
                  <>
                    <Loader className="animate-spin" size={20} />
                    {editingId ? 'Updating...' : 'Creating...'}
                  </>
                ) : (
                  <>
                    {editingId ? <Save size={20} /> : <Plus size={20} />}
                    {editingId ? 'Update API Key' : 'Create API Key'}
                  </>
                )}
              </button>

              {editingId && (
                <button
                  type="button"
                  onClick={cancelEdit}
                  className="px-6 py-3 bg-gray-200 text-gray-700 font-bold rounded-lg hover:bg-gray-300 transition-all flex items-center gap-2"
                >
                  <X size={20} />
                  Cancel
                </button>
              )}
            </div>
          </form>
        </div>

        {/* API Keys List */}
        <div className="bg-white rounded-xl shadow-lg p-8 border-2 border-green">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">
            Manage API Keys ({apiKeys.length})
          </h2>

          {apiKeys.length === 0 ? (
            <p className="text-center text-gray-500 py-8">No API keys found. Create one above!</p>
          ) : (
            <div className="space-y-4">
              {apiKeys.map((key) => (
                <div
                  key={key._id}
                  className="border-2 border-gray-200 rounded-lg p-4 hover:border-saffron transition-all"
                >
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <span className="px-3 py-1 bg-gradient-to-r from-saffron to-green text-white text-xs font-bold rounded-full">
                          {key.category}
                        </span>
                        <h3 className="text-lg font-bold text-gray-800">
                          {key.toolName}
                        </h3>
                      </div>
                      <p className="text-sm text-gray-600 mb-2">
                        <strong>API Key:</strong> <code className="bg-gray-100 px-2 py-1 rounded">{key.apiKey}</code>
                      </p>
                      <p className="text-sm text-gray-600 mb-2">
                        {key.details}
                      </p>
                      <p className="text-xs text-gray-500">
                        Copies: {key.copyCount || 0} | Expires: {new Date(key.expiryDate).toLocaleDateString('en-IN')}
                      </p>
                    </div>

                    <div className="flex gap-2 ml-4">
                      <button
                        onClick={() => handleEdit(key)}
                        className="p-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-all"
                        title="Edit"
                      >
                        <Edit size={18} />
                      </button>
                      <button
                        onClick={() => handleDelete(key._id)}
                        className="p-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-all"
                        title="Delete"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminPanel;