import React, { useState } from 'react';
import { Filter, X, ChevronDown } from 'lucide-react';

const CategoryTabs = ({ categories, activeCategory, onCategoryChange, allAiTools }) => {
  const [showFilterModal, setShowFilterModal] = useState(false);
  const [showFiltersDropdown, setShowFiltersDropdown] = useState(false);

  const handleAllClick = () => {
    onCategoryChange('All');
    setShowFiltersDropdown(false);
  };

  const handleFilterSelect = (filterName) => {
    onCategoryChange(filterName);
    setShowFiltersDropdown(false);
  };

  // Top 10 AI categories to show
  const topFilters = [
    { name: 'ChatGPT', icon: '🤖', gradient: 'from-green-400 to-blue-500' },
    { name: 'Claude', icon: '🧠', gradient: 'from-purple-400 to-pink-500' },
    { name: 'Gemini', icon: '💎', gradient: 'from-yellow-400 to-red-500' },
    { name: 'LLaMA', icon: '🦙', gradient: 'from-blue-400 to-indigo-500' },
    { name: 'DeepSeek', icon: '🔍', gradient: 'from-cyan-400 to-blue-600' },
    { name: 'Mistral', icon: '🌪️', gradient: 'from-gray-400 to-gray-600' },
    { name: 'Stable Diffusion', icon: '🎨', gradient: 'from-pink-400 to-purple-500' },
    { name: 'Midjourney', icon: '🖼️', gradient: 'from-indigo-400 to-purple-600' },
    { name: 'ElevenLabs', icon: '🎙️', gradient: 'from-orange-400 to-red-500' },
    { name: 'Runway', icon: '🎬', gradient: 'from-teal-400 to-green-500' },
    { name: 'DALL·E', icon: '🎨', gradient: 'from-blue-400 to-purple-500' },
    { name: 'Whisper', icon: '🎧', gradient: 'from-green-400 to-teal-500' }
  ];

  const allAiCategories = [
    { section: '🤖 Commercial LLMs', items: ['ChatGPT', 'Claude', 'Gemini', 'LLaMA', 'DeepSeek', 'Mistral', 'Mixtral', 'Falcon', 'Cohere', 'Qwen'] },
    { section: '🧠 Open Source LLMs', items: ['LLaMA 2/3', 'Mistral 7B', 'Falcon 7B', 'Phi-2/3', 'OpenChat', 'Vicuna', 'Orca', 'Baichuan', 'Yi AI', 'Nous Hermes'] },
    { section: '🧰 AI Runners', items: ['Ollama', 'LM Studio', 'Text Generation WebUI', 'Jan AI', 'KoboldAI', 'GPT4All', 'LocalAI', 'AnythingLLM', 'OpenWebUI', 'Auto-GPT'] },
    { section: '🤖 AI Agents', items: ['Auto-GPT', 'BabyAGI', 'CrewAI', 'LangChain', 'LangGraph', 'MetaGPT', 'AgentGPT', 'SuperAGI', 'TaskWeaver', 'Semantic Kernel'] },
    { section: '🎨 Image Generation', items: ['DALL·E', 'Midjourney', 'Stable Diffusion', 'Leonardo AI', 'Playground AI', 'Ideogram', 'Adobe Firefly', 'Krea AI', 'BlueWillow', 'Fooocus'] },
    { section: '🎬 Video AI', items: ['Runway ML', 'Pika Labs', 'Luma AI', 'Sora', 'Synthesia', 'HeyGen', 'Colossyan', 'DeepBrain AI', 'D-ID', 'Hour One'] },
    { section: '🎙️ Voice AI', items: ['ElevenLabs', 'PlayHT', 'Murf AI', 'Coqui AI', 'Resemble AI', 'OpenAI TTS', 'VALL-E', 'Whisper', 'Speechify', 'AssemblyAI'] },
    { section: '✍️ Writing Tools', items: ['Jasper AI', 'Writesonic', 'Copy.ai', 'Rytr', 'Sudowrite', 'Notion AI', 'Grammarly AI', 'QuillBot', 'Wordtune', 'Anyword'] }
  ];

  return (
    <>
      {/* Mobile Friendly Filter Bar */}
      <div className="py-4 px-4">
        <div className="flex items-center gap-3">
          {/* For Students Badge */}
          <div className="flex items-center gap-2 px-4 py-2 bg-white rounded-full shadow-md border-2 border-saffron">
            <span className="text-2xl">🎓</span>
            <span className="text-sm font-bold text-navy">For Students</span>
          </div>

          {/* Filters Dropdown */}
          <div className="relative flex-1">
            <button
              onClick={() => setShowFiltersDropdown(!showFiltersDropdown)}
              className="w-full flex items-center justify-between gap-2 px-4 py-2 bg-white rounded-full shadow-md border-2 border-navy hover:bg-gray-50 transition-all"
            >
              <div className="flex items-center gap-2">
                <Filter size={18} className="text-navy" />
                <span className="text-sm font-bold text-navy">Filters</span>
              </div>
              <ChevronDown size={18} className={`text-navy transition-transform ${showFiltersDropdown ? 'rotate-180' : ''}`} />
            </button>

            {/* Filters Dropdown Menu */}
            {showFiltersDropdown && (
              <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-2xl shadow-2xl border-2 border-navy z-50 max-h-96 overflow-y-auto">
                {allAiCategories.map((category, idx) => (
                  <div key={idx} className="p-4 border-b border-gray-200 last:border-b-0">
                    <h4 className="text-sm font-bold text-navy mb-2">{category.section}</h4>
                    <div className="grid grid-cols-2 gap-2">
                      {category.items.map((item, i) => (
                        <button
                          key={i}
                          onClick={() => handleFilterSelect(item)}
                          className="px-3 py-2 bg-gradient-to-r from-orange-50 to-green-50 hover:from-saffron hover:to-green hover:text-white rounded-lg text-xs font-semibold transition-all text-left"
                        >
                          {item}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* All Button */}
          <button
            onClick={handleAllClick}
            className={`px-4 py-2 rounded-full shadow-md font-bold text-sm transition-all ${
              activeCategory === 'All'
                ? 'bg-gradient-to-r from-saffron to-green text-white border-2 border-navy'
                : 'bg-white text-navy border-2 border-gray-300 hover:bg-gray-50'
            }`}
          >
            All
          </button>
        </div>

        {/* Active Filter Display */}
        {activeCategory !== 'All' && (
          <div className="mt-3 flex items-center gap-2">
            <span className="text-sm text-gray-600">Active filter:</span>
            <div className="flex items-center gap-2 px-3 py-1 bg-gradient-to-r from-saffron to-green text-white rounded-full text-sm font-bold">
              {activeCategory}
              <button
                onClick={handleAllClick}
                className="ml-1 hover:bg-white hover:text-navy rounded-full p-1 transition-all"
              >
                <X size={14} />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Filter Modal - Complete AI List */}
      {showFilterModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4 overflow-y-auto">
          <div className="bg-white rounded-2xl shadow-2xl max-w-6xl w-full max-h-[90vh] overflow-hidden my-8">
            {/* Modal Header */}
            <div className="bg-gradient-to-r from-saffron via-white to-green p-6 flex items-center justify-between border-b-4 border-navy sticky top-0">
              <h2 className="text-3xl font-bold text-navy flex items-center gap-2">
                <Filter size={28} />
                Complete AI Tools Directory
              </h2>
              <button
                onClick={() => setShowFilterModal(false)}
                className="p-2 hover:bg-gray-100 rounded-full transition-all"
              >
                <X size={28} className="text-navy" />
              </button>
            </div>

            {/* Modal Body - Complete List */}
            <div className="p-6 overflow-y-auto max-h-[calc(90vh-100px)]">
              {/* Commercial LLMs */}
              <div className="mb-8">
                <h3 className="text-xl font-bold text-saffron mb-4 flex items-center gap-2">
                  🤖 Commercial Large Language Models
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
                  {['ChatGPT (GPT-3.5/4/4o)', 'Claude (Anthropic)', 'Gemini (Google)', 'Meta LLaMA 2/3', 'DeepSeek AI', 'Mistral AI', 'Mixtral', 'Falcon LLM', 'Cohere AI', 'Qwen (Alibaba)'].map((tool, i) => (
                    <button key={i} onClick={() => { onCategoryChange(tool.split(' ')[0]); setShowFilterModal(false); }} className="p-3 bg-gradient-to-br from-blue-50 to-blue-100 hover:from-blue-500 hover:to-blue-600 hover:text-white rounded-lg text-sm font-semibold transition-all border-2 border-blue-200 hover:border-blue-700">
                      {tool}
                    </button>
                  ))}
                </div>
              </div>

              {/* Open Source LLMs */}
              <div className="mb-8">
                <h3 className="text-xl font-bold text-green mb-4 flex items-center gap-2">
                  🧠 Open Source LLMs (Self-Hosted)
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
                  {['LLaMA 2/3', 'Mistral 7B/8x7B', 'Falcon 7B/40B', 'Phi-2/3 (MS)', 'OpenChat', 'Vicuna', 'Orca (Microsoft)', 'Baichuan', 'Yi AI', 'Nous Hermes'].map((tool, i) => (
                    <button key={i} onClick={() => { onCategoryChange(tool.split(' ')[0]); setShowFilterModal(false); }} className="p-3 bg-gradient-to-br from-green-50 to-green-100 hover:from-green-500 hover:to-green-600 hover:text-white rounded-lg text-sm font-semibold transition-all border-2 border-green-200 hover:border-green-700">
                      {tool}
                    </button>
                  ))}
                </div>
              </div>

              {/* AI Runners */}
              <div className="mb-8">
                <h3 className="text-xl font-bold text-purple-600 mb-4 flex items-center gap-2">
                  🧰 AI Runners / Local AI Tools
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
                  {['Ollama', 'LM Studio', 'Text Generation WebUI', 'Jan AI', 'KoboldAI', 'GPT4All', 'LocalAI', 'AnythingLLM', 'OpenWebUI', 'Auto-GPT'].map((tool, i) => (
                    <button key={i} onClick={() => { onCategoryChange(tool); setShowFilterModal(false); }} className="p-3 bg-gradient-to-br from-purple-50 to-purple-100 hover:from-purple-500 hover:to-purple-600 hover:text-white rounded-lg text-sm font-semibold transition-all border-2 border-purple-200 hover:border-purple-700">
                      {tool}
                    </button>
                  ))}
                </div>
              </div>

              {/* AI Agents */}
              <div className="mb-8">
                <h3 className="text-xl font-bold text-indigo-600 mb-4 flex items-center gap-2">
                  🤖 AI Agents / Automation
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
                  {['Auto-GPT', 'BabyAGI', 'CrewAI', 'LangChain', 'LangGraph', 'MetaGPT', 'AgentGPT', 'SuperAGI', 'TaskWeaver', 'Semantic Kernel'].map((tool, i) => (
                    <button key={i} onClick={() => { onCategoryChange(tool); setShowFilterModal(false); }} className="p-3 bg-gradient-to-br from-indigo-50 to-indigo-100 hover:from-indigo-500 hover:to-indigo-600 hover:text-white rounded-lg text-sm font-semibold transition-all border-2 border-indigo-200 hover:border-indigo-700">
                      {tool}
                    </button>
                  ))}
                </div>
              </div>

              {/* AI Frameworks */}
              <div className="mb-8">
                <h3 className="text-xl font-bold text-cyan-600 mb-4 flex items-center gap-2">
                  🧠 AI Frameworks / SDKs
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
                  {['Hugging Face', 'TensorFlow', 'PyTorch', 'JAX', 'ONNX', 'FastAPI', 'Gradio', 'Streamlit', 'Ray AI', 'MLflow'].map((tool, i) => (
                    <button key={i} onClick={() => { onCategoryChange(tool); setShowFilterModal(false); }} className="p-3 bg-gradient-to-br from-cyan-50 to-cyan-100 hover:from-cyan-500 hover:to-cyan-600 hover:text-white rounded-lg text-sm font-semibold transition-all border-2 border-cyan-200 hover:border-cyan-700">
                      {tool}
                    </button>
                  ))}
                </div>
              </div>

              {/* Image Generation */}
              <div className="mb-8">
                <h3 className="text-xl font-bold text-pink-600 mb-4 flex items-center gap-2">
                  🎨 Image Generation AI
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
                  {['DALL·E', 'Midjourney', 'Stable Diffusion', 'Leonardo AI', 'Playground AI', 'Ideogram', 'Adobe Firefly', 'Krea AI', 'BlueWillow', 'Fooocus'].map((tool, i) => (
                    <button key={i} onClick={() => { onCategoryChange(tool); setShowFilterModal(false); }} className="p-3 bg-gradient-to-br from-pink-50 to-pink-100 hover:from-pink-500 hover:to-pink-600 hover:text-white rounded-lg text-sm font-semibold transition-all border-2 border-pink-200 hover:border-pink-700">
                      {tool}
                    </button>
                  ))}
                </div>
              </div>

              {/* Video AI */}
              <div className="mb-8">
                <h3 className="text-xl font-bold text-red-600 mb-4 flex items-center gap-2">
                  🎬 Video AI
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
                  {['Runway ML', 'Pika Labs', 'Luma AI', 'Sora (OpenAI)', 'Synthesia', 'HeyGen', 'Colossyan', 'DeepBrain AI', 'D-ID', 'Hour One'].map((tool, i) => (
                    <button key={i} onClick={() => { onCategoryChange(tool.split(' ')[0]); setShowFilterModal(false); }} className="p-3 bg-gradient-to-br from-red-50 to-red-100 hover:from-red-500 hover:to-red-600 hover:text-white rounded-lg text-sm font-semibold transition-all border-2 border-red-200 hover:border-red-700">
                      {tool}
                    </button>
                  ))}
                </div>
              </div>

              {/* Voice AI */}
              <div className="mb-8">
                <h3 className="text-xl font-bold text-orange-600 mb-4 flex items-center gap-2">
                  🎙️ Voice / Speech AI
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
                  {['ElevenLabs', 'PlayHT', 'Murf AI', 'Coqui AI', 'Resemble AI', 'OpenAI TTS', 'VALL-E', 'Whisper', 'Speechify', 'AssemblyAI'].map((tool, i) => (
                    <button key={i} onClick={() => { onCategoryChange(tool.split(' ')[0]); setShowFilterModal(false); }} className="p-3 bg-gradient-to-br from-orange-50 to-orange-100 hover:from-orange-500 hover:to-orange-600 hover:text-white rounded-lg text-sm font-semibold transition-all border-2 border-orange-200 hover:border-orange-700">
                      {tool}
                    </button>
                  ))}
                </div>
              </div>

              {/* Writing Tools */}
              <div className="mb-8">
                <h3 className="text-xl font-bold text-teal-600 mb-4 flex items-center gap-2">
                  ✍️ AI Writing / Content Tools
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
                  {['Jasper AI', 'Writesonic', 'Copy.ai', 'Rytr', 'Sudowrite', 'Notion AI', 'Grammarly AI', 'QuillBot', 'Wordtune', 'Anyword'].map((tool, i) => (
                    <button key={i} onClick={() => { onCategoryChange(tool.split(' ')[0]); setShowFilterModal(false); }} className="p-3 bg-gradient-to-br from-teal-50 to-teal-100 hover:from-teal-500 hover:to-teal-600 hover:text-white rounded-lg text-sm font-semibold transition-all border-2 border-teal-200 hover:border-teal-700">
                      {tool}
                    </button>
                  ))}
                </div>
              </div>

              {/* Data Analytics */}
              <div className="mb-8">
                <h3 className="text-xl font-bold text-gray-700 mb-4 flex items-center gap-2">
                  📊 Data / Analytics AI
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
                  {['DataRobot', 'H2O.ai', 'Dataiku', 'RapidMiner', 'Databricks AI', 'Snowflake Cortex', 'BigML', 'Alteryx', 'Domino Data Lab', 'Seldon'].map((tool, i) => (
                    <button key={i} onClick={() => { onCategoryChange(tool.split(' ')[0]); setShowFilterModal(false); }} className="p-3 bg-gradient-to-br from-gray-50 to-gray-100 hover:from-gray-500 hover:to-gray-600 hover:text-white rounded-lg text-sm font-semibold transition-all border-2 border-gray-200 hover:border-gray-700">
                      {tool}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default CategoryTabs;