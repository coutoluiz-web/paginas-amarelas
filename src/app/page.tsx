'use client';

import { useState } from 'react';
import { 
  Sparkles, 
  Database, 
  Globe, 
  Code2, 
  Zap, 
  Search, 
  CheckCircle2, 
  AlertCircle, 
  Bot, 
  Send,
  Building2,
  Phone,
  MapPin,
  Star,
  ExternalLink,
  Layers
} from 'lucide-react';

interface Business {
  id: number;
  name: string;
  category: string;
  rating: number;
  reviews: number;
  address: string;
  phone: string;
  aiSummary: string;
  verified: boolean;
}

const mockBusinesses: Business[] = [
  {
    id: 1,
    name: 'Restaurante Sabor & Arte',
    category: 'Gastronomia',
    rating: 4.9,
    reviews: 128,
    address: 'Av. Paulista, 1500 - São Paulo, SP',
    phone: '(11) 98765-4321',
    aiSummary: 'Especializado em culinária contemporânea com ingredientes orgânicos locais e ambiente executivo.',
    verified: true,
  },
  {
    id: 2,
    name: 'TechSolutions Consultoria',
    category: 'Tecnologia',
    rating: 4.8,
    reviews: 94,
    address: 'Rua Faria Lima, 2200 - São Paulo, SP',
    phone: '(11) 97123-8899',
    aiSummary: 'Desenvolvimento de software sob medida, automações com IA e infraestrutura em nuvem.',
    verified: true,
  },
  {
    id: 3,
    name: 'Clínica Saúde Plena',
    category: 'Saúde',
    rating: 5.0,
    reviews: 215,
    address: 'Rua Oscar Freire, 800 - São Paulo, SP',
    phone: '(11) 93344-5566',
    aiSummary: 'Atendimento médico multidisciplinar e exames preventivos de alta precisão com agendamento online.',
    verified: true,
  },
];

export default function Home() {
  const [activeTab, setActiveTab] = useState<'demo' | 'ai-test' | 'integration'>('demo');
  const [selectedAI, setSelectedAI] = useState<'gemini' | 'claude'>('gemini');
  const [promptInput, setPromptInput] = useState('');
  const [aiResponse, setAiResponse] = useState('');
  const [loadingAI, setLoadingAI] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Todas');

  const categories = ['Todas', 'Gastronomia', 'Tecnologia', 'Saúde', 'Serviços'];

  const filteredBusinesses = mockBusinesses.filter((b) => {
    const matchesCategory = selectedCategory === 'Todas' || b.category === selectedCategory;
    const matchesSearch = b.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          b.aiSummary.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleTestAI = async () => {
    if (!promptInput.trim()) return;
    setLoadingAI(true);
    setAiResponse('');

    try {
      const res = await fetch('/api/ai/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: promptInput, provider: selectedAI }),
      });

      const data = await res.json();
      if (data.error) {
        setAiResponse(`❌ Erro: ${data.error}`);
      } else {
        setAiResponse(data.response);
      }
    } catch (err: any) {
      setAiResponse(`❌ Falha de rede ou servidor: ${err?.message}`);
    } finally {
      setLoadingAI(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#090d16] text-gray-100 font-sans selection:bg-amber-500/30 selection:text-amber-300">
      
      {/* HEADER / NAVBAR */}
      <header className="border-b border-gray-800/80 bg-[#0c1220]/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-amber-500 to-yellow-400 flex items-center justify-center shadow-lg shadow-amber-500/20 text-gray-950 font-bold">
              <Zap className="w-6 h-6 fill-current" />
            </div>
            <div>
              <span className="text-xl font-bold tracking-tight bg-gradient-to-r from-amber-400 via-yellow-200 to-white bg-clip-text text-transparent">
                Páginas Amarelas AI
              </span>
              <span className="ml-2 text-xs px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/20 font-medium">
                SaaS Starter
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setActiveTab('demo')}
              className={`px-4 py-2 text-sm font-medium rounded-lg transition-all ${
                activeTab === 'demo'
                  ? 'bg-amber-500 text-gray-950 shadow-md font-semibold'
                  : 'text-gray-400 hover:text-white hover:bg-gray-800/60'
              }`}
            >
              <Building2 className="w-4 h-4 inline mr-1.5" />
              Guia Comercial
            </button>

            <button
              onClick={() => setActiveTab('ai-test')}
              className={`px-4 py-2 text-sm font-medium rounded-lg transition-all ${
                activeTab === 'ai-test'
                  ? 'bg-amber-500 text-gray-950 shadow-md font-semibold'
                  : 'text-gray-400 hover:text-white hover:bg-gray-800/60'
              }`}
            >
              <Bot className="w-4 h-4 inline mr-1.5" />
              Testar IAs (Gemini / Claude)
            </button>

            <button
              onClick={() => setActiveTab('integration')}
              className={`px-4 py-2 text-sm font-medium rounded-lg transition-all ${
                activeTab === 'integration'
                  ? 'bg-amber-500 text-gray-950 shadow-md font-semibold'
                  : 'text-gray-400 hover:text-white hover:bg-gray-800/60'
              }`}
            >
              <Layers className="w-4 h-4 inline mr-1.5" />
              Status de Integração
            </button>
          </div>
        </div>
      </header>

      {/* MAIN CONTAINER */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

        {/* HERO BANNER */}
        <section className="mb-10 p-8 rounded-3xl bg-gradient-to-br from-[#131b2e] via-[#0f172a] to-[#090d16] border border-amber-500/20 shadow-2xl relative overflow-hidden">
          <div className="absolute -right-16 -top-16 w-80 h-80 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
          <div className="relative z-10 max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-semibold uppercase tracking-wider mb-4">
              <Sparkles className="w-3.5 h-3.5" /> Next.js 15 + Supabase + Gemini & Claude + Vercel
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-3">
              Seu SaaS de Busca Comercial Inteligente
            </h1>
            <p className="text-gray-300 text-base sm:text-lg leading-relaxed mb-6">
              Plataforma pronta para conectar com **Supabase** (Banco de Dados e Login), **Gemini & Claude** (IA para recomendações e análises), **GitHub** (código) e **Vercel** (deploy em produção).
            </p>

            <div className="flex flex-wrap gap-4 text-xs font-mono text-gray-400">
              <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-gray-900/80 border border-gray-800">
                <Database className="w-4 h-4 text-emerald-400" /> Supabase Ready
              </span>
              <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-gray-900/80 border border-gray-800">
                <Sparkles className="w-4 h-4 text-amber-400" /> Gemini 2.5 SDK
              </span>
              <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-gray-900/80 border border-gray-800">
                <Bot className="w-4 h-4 text-purple-400" /> Claude 3.5 SDK
              </span>
              <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-gray-900/80 border border-gray-800">
                <Globe className="w-4 h-4 text-sky-400" /> Vercel Deploy
              </span>
            </div>
          </div>
        </section>

        {/* TAB CONTENT 1: GUIA COMERCIAL DEMO */}
        {activeTab === 'demo' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row gap-4 justify-between items-stretch sm:items-center">
              {/* BUSCA */}
              <div className="relative flex-1">
                <Search className="w-5 h-5 absolute left-3.5 top-3 text-gray-400" />
                <input
                  type="text"
                  placeholder="Busque por empresas, serviços ou termos de IA..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-11 pr-4 py-2.5 rounded-xl bg-gray-900/90 border border-gray-800 text-white placeholder-gray-500 focus:outline-none focus:border-amber-500 transition-colors"
                />
              </div>

              {/* FILTRO CATEGORIAS */}
              <div className="flex gap-2 overflow-x-auto pb-1 sm:pb-0">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-3 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                      selectedCategory === cat
                        ? 'bg-amber-500 text-gray-950 font-bold'
                        : 'bg-gray-900 border border-gray-800 text-gray-300 hover:border-gray-700'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* LISTA DE EMPRESAS */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredBusinesses.map((b) => (
                <div
                  key={b.id}
                  className="p-6 rounded-2xl bg-gray-900/70 border border-gray-800/80 hover:border-amber-500/40 transition-all duration-300 hover:shadow-xl hover:shadow-amber-500/5 group flex flex-col justify-between"
                >
                  <div>
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <span className="text-xs font-medium px-2.5 py-1 rounded-md bg-amber-500/10 text-amber-400 border border-amber-500/20">
                          {b.category}
                        </span>
                        <h3 className="text-lg font-bold text-white mt-2 group-hover:text-amber-400 transition-colors">
                          {b.name}
                        </h3>
                      </div>
                      <div className="flex items-center gap-1 bg-gray-800/80 px-2 py-1 rounded-lg border border-gray-700 text-amber-400 text-xs font-bold">
                        <Star className="w-3.5 h-3.5 fill-current" />
                        {b.rating}
                      </div>
                    </div>

                    <p className="text-xs text-gray-400 leading-relaxed mb-4 bg-gray-950/60 p-3 rounded-xl border border-gray-800">
                      <Sparkles className="w-3 h-3 text-amber-400 inline mr-1" />
                      {b.aiSummary}
                    </p>
                  </div>

                  <div className="space-y-2 text-xs text-gray-400 border-t border-gray-800/80 pt-4">
                    <div className="flex items-center gap-2">
                      <MapPin className="w-3.5 h-3.5 text-gray-500 shrink-0" />
                      <span className="truncate">{b.address}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Phone className="w-3.5 h-3.5 text-gray-500 shrink-0" />
                      <span>{b.phone}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB CONTENT 2: TESTE DE IAS */}
        {activeTab === 'ai-test' && (
          <div className="max-w-3xl mx-auto space-y-6">
            <div className="p-6 rounded-2xl bg-gray-900/80 border border-gray-800">
              <h2 className="text-xl font-bold text-white mb-2 flex items-center gap-2">
                <Bot className="w-5 h-5 text-amber-400" /> Playground de Teste de IAs
              </h2>
              <p className="text-sm text-gray-400 mb-6">
                Teste as chamadas diretas ao **Gemini** e ao **Claude** configuradas no servidor Next.js.
              </p>

              {/* SELETOR DE MODELO */}
              <div className="flex gap-4 mb-4">
                <button
                  onClick={() => setSelectedAI('gemini')}
                  className={`flex-1 p-3 rounded-xl border text-xs font-bold flex items-center justify-center gap-2 transition-all ${
                    selectedAI === 'gemini'
                      ? 'bg-amber-500/20 border-amber-500 text-amber-300'
                      : 'bg-gray-950 border-gray-800 text-gray-400 hover:border-gray-700'
                  }`}
                >
                  <Sparkles className="w-4 h-4" /> Google Gemini
                </button>

                <button
                  onClick={() => setSelectedAI('claude')}
                  className={`flex-1 p-3 rounded-xl border text-xs font-bold flex items-center justify-center gap-2 transition-all ${
                    selectedAI === 'claude'
                      ? 'bg-purple-500/20 border-purple-500 text-purple-300'
                      : 'bg-gray-950 border-gray-800 text-gray-400 hover:border-gray-700'
                  }`}
                >
                  <Bot className="w-4 h-4" /> Anthropic Claude
                </button>
              </div>

              {/* CAMPO DE PROMPT */}
              <div className="space-y-3">
                <textarea
                  rows={4}
                  placeholder={`Digite uma pergunta para o ${selectedAI === 'gemini' ? 'Gemini' : 'Claude'} (Ex: "Crie uma descrição para um restaurante italiano em SP")...`}
                  value={promptInput}
                  onChange={(e) => setPromptInput(e.target.value)}
                  className="w-full p-3.5 rounded-xl bg-gray-950 border border-gray-800 text-white placeholder-gray-500 focus:outline-none focus:border-amber-500 text-sm"
                />

                <button
                  onClick={handleTestAI}
                  disabled={loadingAI || !promptInput.trim()}
                  className="w-full py-3 rounded-xl bg-amber-500 hover:bg-amber-400 disabled:opacity-50 text-gray-950 font-bold text-sm flex items-center justify-center gap-2 transition-colors shadow-lg shadow-amber-500/20"
                >
                  {loadingAI ? (
                    <span>Processando resposta...</span>
                  ) : (
                    <>
                      <Send className="w-4 h-4" /> Enviar para {selectedAI === 'gemini' ? 'Gemini' : 'Claude'}
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* RESPOSTA DA IA */}
            {aiResponse && (
              <div className="p-6 rounded-2xl bg-gray-950 border border-amber-500/30">
                <h3 className="text-xs font-bold text-amber-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" /> Resposta da IA ({selectedAI.toUpperCase()}):
                </h3>
                <div className="text-sm text-gray-200 whitespace-pre-wrap leading-relaxed">
                  {aiResponse}
                </div>
              </div>
            )}
          </div>
        )}

        {/* TAB CONTENT 3: INTEGRATION STATUS */}
        {activeTab === 'integration' && (
          <div className="max-w-4xl mx-auto space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* CARD SUPABASE */}
              <div className="p-6 rounded-2xl bg-gray-900/80 border border-gray-800 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-base font-bold text-white flex items-center gap-2">
                      <Database className="w-5 h-5 text-emerald-400" /> Supabase Database & Auth
                    </h3>
                    <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                      Conectado SDK
                    </span>
                  </div>
                  <p className="text-xs text-gray-400 mb-4">
                    Clientes browser e server configurados em <code className="text-amber-300">src/lib/supabase/</code>.
                  </p>
                </div>
                <div className="text-xs text-gray-400 bg-gray-950 p-3 rounded-xl border border-gray-800">
                  Preencha <code className="text-emerald-400">NEXT_PUBLIC_SUPABASE_URL</code> no arquivo <code className="text-amber-300">.env.local</code>.
                </div>
              </div>

              {/* CARD IAS */}
              <div className="p-6 rounded-2xl bg-gray-900/80 border border-gray-800 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-base font-bold text-white flex items-center gap-2">
                      <Bot className="w-5 h-5 text-amber-400" /> Gemini & Claude APIs
                    </h3>
                    <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-amber-500/10 text-amber-400 border border-amber-500/20">
                      Pronto no Servidor
                    </span>
                  </div>
                  <p className="text-xs text-gray-400 mb-4">
                    SDKs oficiais instalados em <code className="text-amber-300">src/lib/ai/</code>.
                  </p>
                </div>
                <div className="text-xs text-gray-400 bg-gray-950 p-3 rounded-xl border border-gray-800">
                  Insira <code className="text-amber-300">GEMINI_API_KEY</code> e <code className="text-purple-300">ANTHROPIC_API_KEY</code> no <code className="text-amber-300">.env.local</code>.
                </div>
              </div>
            </div>

            {/* DEPLOY CHECKLIST */}
            <div className="p-6 rounded-2xl bg-gray-900/80 border border-gray-800 space-y-4">
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-amber-400" /> Checklist de Publicação (GitHub + Vercel)
              </h3>

              <div className="space-y-3 text-xs">
                <div className="p-3.5 rounded-xl bg-gray-950 border border-gray-800 flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0 mt-0.5">1</div>
                  <div>
                    <strong className="text-white">Push para o GitHub:</strong>
                    <p className="text-gray-400 mt-0.5">Execute <code className="text-amber-300">git add . && git commit -m "SaaS setup" && git push</code> no terminal.</p>
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-gray-950 border border-gray-800 flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0 mt-0.5">2</div>
                  <div>
                    <strong className="text-white">Importar na Vercel:</strong>
                    <p className="text-gray-400 mt-0.5">No painel da Vercel, selecione "Add Project", escolha o repositório do GitHub e adicione as variáveis de ambiente.</p>
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-gray-950 border border-gray-800 flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0 mt-0.5">3</div>
                  <div>
                    <strong className="text-white">Deploy Automático Ativo:</strong>
                    <p className="text-gray-400 mt-0.5">A partir de agora, qualquer alteração enviada ao GitHub atualizará o site da Vercel em segundos.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

      </main>

      {/* FOOTER */}
      <footer className="border-t border-gray-800/80 bg-[#070a12] py-6 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-gray-500">
          <div>
            © {new Date().getFullYear()} Páginas Amarelas SaaS — Desenvolvido com Antigravity IDE
          </div>
          <div className="flex items-center gap-4">
            <span>Next.js 15</span>
            <span>•</span>
            <span>Supabase</span>
            <span>•</span>
            <span>Gemini & Claude</span>
            <span>•</span>
            <span>Vercel</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
