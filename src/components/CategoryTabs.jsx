import React, { useState } from 'react';
import { Filter, X, Sparkles } from 'lucide-react';

// Full list of AI tools
const allTools = [
  // TOP AI CHAT / LLM MODELS
  { name: 'ChatGPT (OpenAI GPT-3.5 / GPT-4 / GPT-4o)', category: 'Top AI Chat / LLM Models' },
  { name: 'Claude (Anthropic)', category: 'Top AI Chat / LLM Models' },
  { name: 'Gemini (Google AI – Bard)', category: 'Top AI Chat / LLM Models' },
  { name: 'Meta LLaMA (LLaMA 2 / LLaMA 3)', category: 'Top AI Chat / LLM Models' },
  { name: 'DeepSeek AI', category: 'Top AI Chat / LLM Models' },
  { name: 'Mistral AI', category: 'Top AI Chat / LLM Models' },
  { name: 'Mixtral', category: 'Top AI Chat / LLM Models' },
  { name: 'Falcon LLM', category: 'Top AI Chat / LLM Models' },
  { name: 'Cohere AI', category: 'Top AI Chat / LLM Models' },
  { name: 'Qwen (Alibaba AI)', category: 'Top AI Chat / LLM Models' },

  // OPEN SOURCE LLMs
  { name: 'LLaMA 2 / 3', category: 'Open Source LLMs' },
  { name: 'Mistral 7B / 8x7B', category: 'Open Source LLMs' },
  { name: 'Falcon 7B / 40B', category: 'Open Source LLMs' },
  { name: 'Phi-2 / Phi-3 (Microsoft)', category: 'Open Source LLMs' },
  { name: 'OpenChat', category: 'Open Source LLMs' },
  { name: 'Vicuna', category: 'Open Source LLMs' },
  { name: 'Orca (Microsoft)', category: 'Open Source LLMs' },
  { name: 'Baichuan', category: 'Open Source LLMs' },
  { name: 'Yi AI', category: 'Open Source LLMs' },
  { name: 'Nous Hermes', category: 'Open Source LLMs' },

  // AI RUNNERS
  { name: 'Ollama', category: 'AI Runners / Local AI Tools' },
  { name: 'LM Studio', category: 'AI Runners / Local AI Tools' },
  { name: 'Text Generation WebUI', category: 'AI Runners / Local AI Tools' },
  { name: 'Jan AI', category: 'AI Runners / Local AI Tools' },
  { name: 'KoboldAI', category: 'AI Runners / Local AI Tools' },
  { name: 'GPT4All', category: 'AI Runners / Local AI Tools' },
  { name: 'LocalAI', category: 'AI Runners / Local AI Tools' },
  { name: 'AnythingLLM', category: 'AI Runners / Local AI Tools' },
  { name: 'OpenWebUI', category: 'AI Runners / Local AI Tools' },
  { name: 'Auto-GPT', category: 'AI Runners / Local AI Tools' },

  // AI AGENTS
  { name: 'Auto-GPT', category: 'AI Agents / Automation' },
  { name: 'BabyAGI', category: 'AI Agents / Automation' },
  { name: 'CrewAI', category: 'AI Agents / Automation' },
  { name: 'LangChain', category: 'AI Agents / Automation' },
  { name: 'LangGraph', category: 'AI Agents / Automation' },
  { name: 'MetaGPT', category: 'AI Agents / Automation' },
  { name: 'AgentGPT', category: 'AI Agents / Automation' },
  { name: 'SuperAGI', category: 'AI Agents / Automation' },
  { name: 'TaskWeaver', category: 'AI Agents / Automation' },
  { name: 'Semantic Kernel (Microsoft)', category: 'AI Agents / Automation' },

  // AI FRAMEWORKS
  { name: 'Hugging Face Transformers', category: 'AI Frameworks / SDKs' },
  { name: 'TensorFlow', category: 'AI Frameworks / SDKs' },
  { name: 'PyTorch', category: 'AI Frameworks / SDKs' },
  { name: 'JAX', category: 'AI Frameworks / SDKs' },
  { name: 'ONNX', category: 'AI Frameworks / SDKs' },
  { name: 'FastAPI (AI backend)', category: 'AI Frameworks / SDKs' },
  { name: 'Gradio', category: 'AI Frameworks / SDKs' },
  { name: 'Streamlit', category: 'AI Frameworks / SDKs' },
  { name: 'Ray AI', category: 'AI Frameworks / SDKs' },
  { name: 'MLflow', category: 'AI Frameworks / SDKs' },

  // IMAGE GENERATION
  { name: 'DALL·E', category: 'Image Generation AI' },
  { name: 'Midjourney', category: 'Image Generation AI' },
  { name: 'Stable Diffusion', category: 'Image Generation AI' },
  { name: 'Leonardo AI', category: 'Image Generation AI' },
  { name: 'Playground AI', category: 'Image Generation AI' },
  { name: 'Ideogram', category: 'Image Generation AI' },
  { name: 'Adobe Firefly', category: 'Image Generation AI' },
  { name: 'Krea AI', category: 'Image Generation AI' },
  { name: 'BlueWillow', category: 'Image Generation AI' },
  { name: 'Fooocus', category: 'Image Generation AI' },

  // VIDEO AI
  { name: 'Runway ML', category: 'Video AI' },
  { name: 'Pika Labs', category: 'Video AI' },
  { name: 'Luma AI', category: 'Video AI' },
  { name: 'Sora (OpenAI)', category: 'Video AI' },
  { name: 'Synthesia', category: 'Video AI' },
  { name: 'HeyGen', category: 'Video AI' },
  { name: 'Colossyan', category: 'Video AI' },
  { name: 'DeepBrain AI', category: 'Video AI' },
  { name: 'D-ID', category: 'Video AI' },
  { name: 'Hour One', category: 'Video AI' },

  // VOICE / SPEECH
  { name: 'ElevenLabs', category: 'Voice / Speech AI' },
  { name: 'PlayHT', category: 'Voice / Speech AI' },
  { name: 'Murf AI', category: 'Voice / Speech AI' },
  { name: 'Coqui AI', category: 'Voice / Speech AI' },
  { name: 'Resemble AI', category: 'Voice / Speech AI' },
  { name: 'OpenAI TTS', category: 'Voice / Speech AI' },
  { name: 'VALL-E', category: 'Voice / Speech AI' },
  { name: 'Whisper (Speech to Text)', category: 'Voice / Speech AI' },
  { name: 'Speechify', category: 'Voice / Speech AI' },
  { name: 'AssemblyAI', category: 'Voice / Speech AI' },

  // WRITING / CONTENT
  { name: 'Jasper AI', category: 'AI Writing / Content Tools' },
  { name: 'Writesonic', category: 'AI Writing / Content Tools' },
  { name: 'Copy.ai', category: 'AI Writing / Content Tools' },
  { name: 'Rytr', category: 'AI Writing / Content Tools' },
  { name: 'Sudowrite', category: 'AI Writing / Content Tools' },
  { name: 'Notion AI', category: 'AI Writing / Content Tools' },
  { name: 'Grammarly AI', category: 'AI Writing / Content Tools' },
  { name: 'QuillBot', category: 'AI Writing / Content Tools' },
  { name: 'Wordtune', category: 'AI Writing / Content Tools' },
  { name: 'Anyword', category: 'AI Writing / Content Tools' },
];

const CategoryTabs = ({ onCategoryChange }) => {
  const [showFilterModal, setShowFilterModal] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');

  // Filter tools safely
  const filteredTools = allTools.filter(
    (tool) =>
      tool &&
      tool.name &&
      tool.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Handle category click
  const handleCategoryClick = (name) => {
    setActiveCategory(name);
    onCategoryChange(name);
    setShowFilterModal(false);
  };

  // Handle All button click (modal + homepage)
  const handleAllClick = () => {
    setActiveCategory('All');
    setSearchTerm('');
    onCategoryChange('All');
    setShowFilterModal(true);
  };

  // Reset Filters button
  const handleResetFilters = () => {
    setActiveCategory('All');
    setSearchTerm('');
    onCategoryChange('All');
  };

  return (
    <>
      {/* All AI Tools button */}
      <div className="py-4 px-4 flex gap-4 overflow-x-auto">
        <button onClick={handleAllClick} className="flex-shrink-0">
          <div className="w-24 h-24 bg-gradient-to-br from-saffron via-white to-green rounded-xl shadow-lg hover:shadow-2xl transition-all border-2 flex flex-col items-center justify-center gap-1 hover:scale-105">
            <Filter size={24} className="text-navy" />
            <span className="text-xs font-bold text-navy text-center px-1">
              AI Tools ▼
            </span>
          </div>
        </button>
      </div>

      {/* Filter Modal */}
      {showFilterModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4 overflow-y-auto">
          <div className="bg-white rounded-2xl shadow-2xl max-w-6xl w-full max-h-[90vh] overflow-hidden my-8">
            {/* Header */}
            <div className="bg-gradient-to-r from-saffron via-white to-green p-4 flex items-center justify-between border-b-2 border-navy sticky top-0 z-10">
              <h2 className="text-2xl font-bold text-navy flex items-center gap-2">
                <Filter size={24} /> Complete AI Tools
              </h2>
              <div className="flex gap-2">
                <button
                  onClick={handleResetFilters}
                  className="px-3 py-1 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-all text-sm"
                >
                  All
                </button>
                <button
                  onClick={() => setShowFilterModal(false)}
                  className="p-2 hover:bg-gray-100 rounded-full transition-all"
                >
                  <X size={24} className="text-navy" />
                </button>
              </div>
            </div>

            {/* Search */}
            <div className="p-4 flex gap-2">
              <input
                type="text"
                placeholder="Search AI tools..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="flex-1 p-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-saffron"
              />
              <button
                onClick={() => setSearchTerm('')}
                className="px-4 py-2 bg-saffron text-white rounded-lg hover:bg-orange-500 transition-all"
              >
                Clear
              </button>
            </div>

            {/* Tools */}
            <div className="p-4 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
              {filteredTools.length > 0 ? (
                filteredTools.map((tool, i) => (
                  <button
                    key={i}
                    onClick={() => handleCategoryClick(tool.name)}
                    className="p-3 bg-gradient-to-br from-gray-50 to-gray-100 hover:from-gray-500 hover:to-gray-600 hover:text-white rounded-lg text-sm font-semibold transition-all border-2 border-gray-200 hover:border-gray-700"
                  >
                    {tool.name}
                  </button>
                ))
              ) : (
                <p className="text-gray-500 col-span-full text-center">
                  No tools found.
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default CategoryTabs;
