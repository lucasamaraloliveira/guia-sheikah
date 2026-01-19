
import React, { useState, useEffect } from 'react';
import { Tab, Quest, GameItem, Shrine, KorokSeed, MapRegion, Memory, UserStats } from './types';
import { ALL_QUESTS, ALL_ITEMS, ALL_SHRINES, ALL_MEMORIES, ALL_KOROKS, REGIONS } from './data/gameData';
import { SheikahFrame } from './components/SheikahFrame';
import { askHylianGuide } from './services/geminiService';
import { persistenceService } from './services/persistenceService';
import { MapContainer, ImageOverlay, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import {
  Shield,
  Sword,
  Map as MapIcon,
  MessageSquare,
  CheckCircle,
  Circle,
  Info,
  Search,
  Gem,
  Wind,
  ChevronLeft,
  Menu,
  X,
  Compass,
  Trophy
} from 'lucide-react';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<Tab>(Tab.OVERVIEW);
  const [quests, setQuests] = useState<Quest[]>(ALL_QUESTS);
  const [items, setItems] = useState<GameItem[]>(ALL_ITEMS);
  const [shrines, setShrines] = useState<Shrine[]>(ALL_SHRINES);
  const [koroks, setKoroks] = useState<KorokSeed[]>(ALL_KOROKS);
  const [memories, setMemories] = useState<Memory[]>(ALL_MEMORIES);

  const [selectedRegion, setSelectedRegion] = useState<string>("Todas");

  const [chatInput, setChatInput] = useState("");
  const [chatHistory, setChatHistory] = useState<{ role: 'user' | 'guide', text: string }[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(window.innerWidth > 1024);

  // Helper para encontrar a próxima missão principal pendente
  const nextMainQuest = quests.find(q => q.type === 'Main' && !q.completed);

  // Load data on mount
  useEffect(() => {
    const loaded = persistenceService.loadData({
      quests: ALL_QUESTS,
      items: ALL_ITEMS,
      shrines: ALL_SHRINES,
      koroks: ALL_KOROKS,
      memories: ALL_MEMORIES
    });
    setQuests(loaded.quests);
    setItems(loaded.items);
    setShrines(loaded.shrines);
    setKoroks(loaded.koroks);
    setMemories(loaded.memories);
  }, []);

  // Save data on change
  useEffect(() => {
    persistenceService.saveData({ quests, items, shrines, koroks, memories });
  }, [quests, items, shrines, koroks, memories]);

  const stats = persistenceService.calculateStats(
    { quests, items, shrines, koroks, memories },
    900,
    15 // Approximate sets
  );

  const handleTabChange = (tab: Tab) => {
    setActiveTab(tab);
    if (window.innerWidth < 1024) {
      setIsSidebarOpen(false);
    }
  };

  const toggleQuest = (id: string) => {
    setQuests(prev => prev.map(q => q.id === id ? { ...q, completed: !q.completed } : q));
  };

  const toggleShrine = (id: string) => {
    setShrines(prev => prev.map(s => s.id === id ? { ...s, completed: !s.completed } : s));
  };

  const toggleItem = (id: string) => {
    setItems(prev => prev.map(i => i.id === id ? { ...i, collected: !i.collected } : i));
  };

  const toggleMemory = (id: string) => {
    setMemories(prev => prev.map(m => m.id === id ? { ...m, found: !m.found } : m));
  };

  const toggleKorok = (id: string) => {
    setKoroks(prev => prev.map(k => k.id === id ? { ...k, collected: !k.collected } : k));
  };

  const handleAskGuide = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim()) return;

    const userMsg = chatInput;
    setChatInput("");
    setChatHistory(prev => [...prev, { role: 'user', text: userMsg }]);
    setIsTyping(true);

    const response = await askHylianGuide(userMsg);
    setChatHistory(prev => [...prev, { role: 'guide', text: response }]);
    setIsTyping(false);
  };

  return (
    <div className="min-h-screen bg-[#0c0f14] text-slate-200 overflow-hidden flex flex-col md:flex-row relative">
      <div className="scan-line" />

      {/* Sidebar Toggle */}
      <button
        onClick={() => setIsSidebarOpen(true)}
        className={`fixed top-4 left-4 z-50 p-3 bg-[#0c131d] border border-[#00d4ff]/40 rounded-xl text-[#00d4ff] sheikah-glow lg:hidden ${isSidebarOpen ? 'opacity-0' : 'opacity-100'}`}
      >
        <Menu size={24} />
      </button>

      {/* Sidebar */}
      <aside className={`fixed inset-y-0 left-0 z-50 transition-all duration-300 lg:relative lg:translate-x-0 ${isSidebarOpen ? 'w-72 translate-x-0 p-4' : 'w-0 -translate-x-full lg:w-28 lg:translate-x-0 lg:p-4'}`}>
        <div className="h-full sheikah-bg border border-[#00d4ff]/30 rounded-3xl flex flex-col backdrop-blur-xl relative">
          {/* Collapse Button - Repositioned to the edge like the reference image */}
          <button
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="absolute top-10 -right-3 z-[100] hidden lg:flex w-6 h-6 bg-[#00d4ff] text-white rounded-full items-center justify-center sheikah-glow border-2 border-[#0c0f14] shadow-lg transition-all hover:scale-110 active:scale-95"
            title={isSidebarOpen ? "Recolher Menu" : "Expandir Menu"}
          >
            <ChevronLeft size={14} className={`transition-transform ${!isSidebarOpen ? 'rotate-180' : ''}`} />
          </button>

          <div className="flex flex-col h-full overflow-hidden rounded-3xl">
            <div className={`p-6 flex ${isSidebarOpen ? 'flex-row items-center gap-3' : 'flex-col items-center justify-center gap-2'} shrink-0 transition-all duration-300`}>
              <div className={`bg-[#00d4ff] rounded-full flex items-center justify-center sheikah-glow transition-all ${isSidebarOpen ? 'w-10 h-10' : 'w-14 h-14'}`}>
                <Compass size={isSidebarOpen ? 24 : 32} className="text-black" />
              </div>
              <h1 className={`font-black sheikah-blue uppercase whitespace-nowrap transition-all duration-300 ${isSidebarOpen ? 'text-lg' : 'text-[10px] tracking-widest text-center leading-tight'}`}>
                {isSidebarOpen ? 'Guia Sheikah' : (
                  <>
                    <span className="block">Guia</span>
                    <span className="block opacity-60">Sheikah</span>
                  </>
                )}
              </h1>
            </div>

            <nav className="flex-grow px-3 space-y-2 overflow-y-auto custom-scrollbar">
              {Object.values(Tab).map((tab) => (
                <button
                  key={tab}
                  onClick={() => handleTabChange(tab)}
                  className={`w-full flex ${isSidebarOpen ? 'flex-row items-center gap-3 p-4' : 'flex-col items-center justify-center p-3 gap-2'} rounded-2xl transition-all ${activeTab === tab ? 'bg-[#00d4ff]/20 text-[#00d4ff] sheikah-glow' : 'text-slate-400 hover:bg-white/5'}`}
                  title={tab}
                >
                  <div className={`transition-transform duration-300 ${!isSidebarOpen ? 'scale-110' : ''}`}>
                    {tab === Tab.OVERVIEW && <Info size={isSidebarOpen ? 20 : 24} />}
                    {tab === Tab.QUESTS && <CheckCircle size={isSidebarOpen ? 20 : 24} />}
                    {tab === Tab.SHRINES && <MapIcon size={isSidebarOpen ? 20 : 24} />}
                    {tab === Tab.MAP && <Compass size={isSidebarOpen ? 20 : 24} />}
                    {tab === Tab.ITEMS && <Sword size={isSidebarOpen ? 20 : 24} />}
                    {tab === Tab.KOROKS && <Wind size={isSidebarOpen ? 20 : 24} />}
                    {tab === Tab.ASSISTANT && <MessageSquare size={isSidebarOpen ? 20 : 24} />}
                  </div>
                  <span className={`font-black uppercase transition-all duration-300 flex flex-col justify-center items-center ${isSidebarOpen
                      ? 'text-xs h-auto'
                      : 'text-[8px] tracking-[0.2em] text-center w-full leading-tight min-h-[20px] max-w-[80px]'
                    }`}>
                    {isSidebarOpen ? tab : (
                      tab.split(' ').map((word, idx) => (
                        <span key={idx} className={`block w-full truncate px-1 ${idx > 0 ? 'opacity-60' : ''}`}>
                          {word}
                        </span>
                      ))
                    )}
                  </span>
                </button>
              ))}
            </nav>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-grow relative h-screen overflow-y-auto custom-scrollbar p-6 md:p-12 pt-20 md:pt-12">
        <div className="max-w-6xl mx-auto space-y-8 sm:space-y-12">

          {activeTab === Tab.OVERVIEW && (
            <div className="space-y-8 animate-in">
              <header>
                <div className="flex items-center gap-2 text-[#00d4ff] text-[10px] font-black tracking-widest mb-2">
                  <Trophy size={14} /> STATUS DA JORNADA
                </div>
                <h2 className="text-4xl md:text-6xl font-black tracking-tighter uppercase">Painel de <span className="sheikah-blue">Progresso</span></h2>
              </header>

              {/* Próximo Objetivo Principal */}
              {nextMainQuest && (
                <div className="animate-in slide-in-from-top-4 duration-700">
                  <SheikahFrame title="PRÓXIMO OBJETIVO PRINCIPAL" className="!bg-[#00d4ff]/5 border-[#00d4ff]/40">
                    <div className="flex items-start gap-6 py-2">
                      <div className="w-12 h-12 bg-[#00d4ff]/20 rounded-2xl flex items-center justify-center shrink-0 sheikah-glow">
                        <Trophy className="text-[#00d4ff]" />
                      </div>
                      <div className="flex-grow">
                        <h3 className="text-xl font-black text-[#00d4ff] uppercase tracking-tighter">{nextMainQuest.title}</h3>
                        <p className="text-slate-400 text-sm mt-1">{nextMainQuest.description}</p>
                        <div className="flex items-center gap-3 mt-4">
                          <div className="flex items-center gap-1.5 px-3 py-1 bg-black/40 rounded-full border border-white/10">
                            <Compass size={12} className="text-[#00d4ff]" />
                            <span className="text-[10px] font-black text-slate-300 uppercase tracking-widest">{nextMainQuest.location}</span>
                          </div>
                          <button
                            onClick={() => handleTabChange(Tab.QUESTS)}
                            className="text-[10px] font-black text-[#00d4ff] uppercase hover:underline"
                          >
                            Ver Detalhes →
                          </button>
                        </div>
                      </div>
                    </div>
                  </SheikahFrame>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                <SheikahFrame title="CONCLUSÃO TOTAL">
                  <div className="text-center py-4">
                    <p className="text-4xl sm:text-5xl font-black text-[#00d4ff]">{stats.totalCompletion.toFixed(1)}%</p>
                    <div className="mt-4 h-2 bg-black/50 rounded-full overflow-hidden border border-white/10">
                      <div className="h-full bg-[#00d4ff] transition-all duration-1000" style={{ width: `${stats.totalCompletion}%` }} />
                    </div>
                  </div>
                </SheikahFrame>

                <SheikahFrame title="SANTUÁRIOS">
                  <div className="flex justify-between items-center text-3xl font-black py-4">
                    <span>{stats.shrinesCompleted}</span>
                    <span className="text-slate-600">/ 120</span>
                  </div>
                </SheikahFrame>

                <SheikahFrame title="KOROKS">
                  <div className="flex justify-between items-center text-3xl font-black py-4">
                    <span>{stats.koroksCollected}</span>
                    <span className="text-slate-600">/ 900</span>
                  </div>
                </SheikahFrame>

                <SheikahFrame title="MEMÓRIAS">
                  <div className="flex justify-between items-center text-3xl font-black py-4">
                    <span>{memories.filter(m => m.found).length}</span>
                    <span className="text-slate-600">/ 13</span>
                  </div>
                </SheikahFrame>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {REGIONS.map(reg => {
                  const regionShrines = shrines.filter(s => s.region === reg.name && s.completed).length;
                  return (
                    <div key={reg.id} className="p-6 bg-white/5 border border-white/10 rounded-3xl group hover:bg-[#00d4ff]/5 transition-all">
                      <h4 className="font-bold text-[#00d4ff] uppercase text-[10px] mb-3">{reg.name}</h4>
                      <div className="space-y-2">
                        <div className="flex justify-between text-[10px] font-black uppercase text-slate-500">
                          <span>Santuários</span>
                          <span className="text-slate-200">{regionShrines} / {reg.shrines}</span>
                        </div>
                        <div className="h-1 bg-black/40 rounded-full overflow-hidden">
                          <div className="h-full bg-[#00d4ff]/60 transition-all duration-500" style={{ width: `${(regionShrines / reg.shrines) * 100}%` }} />
                        </div>
                      </div>
                      <button
                        onClick={() => { setSelectedRegion(reg.name); handleTabChange(Tab.SHRINES); }}
                        className="mt-4 w-full py-2 bg-white/5 border border-white/5 rounded-lg text-[9px] font-black uppercase tracking-widest text-slate-500 group-hover:text-[#00d4ff] group-hover:bg-[#00d4ff]/10 group-hover:border-[#00d4ff]/20 transition-all"
                      >
                        Mapear Região
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {activeTab === Tab.QUESTS && (
            <div className="space-y-6 sm:space-y-8 animate-in">
              <header className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div>
                  <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black flex items-center gap-3"><CheckCircle className="text-[#00d4ff]" /> Diário de Aventuras</h2>
                  <p className="text-slate-500 text-xs sm:text-sm mt-1">Sincronizado com a Pedra Guia</p>
                </div>
                <div className="bg-[#00d4ff]/10 px-4 py-2 rounded-xl border border-[#00d4ff]/20 self-start md:self-auto">
                  <span className="text-[10px] font-black text-[#00d4ff] uppercase tracking-widest">Concluídas: {quests.filter(q => q.completed).length} / {quests.length}</span>
                </div>
              </header>

              <div className="space-y-10 sm:space-y-12">
                {['Main', 'DLC', 'Side', 'Shrine'].map(type => {
                  const typeQuests = quests.filter(q => q.type === type);
                  if (typeQuests.length === 0) return null;
                  return (
                    <section key={type} className="space-y-4">
                      <h3 className="text-[11px] sm:text-xs font-black text-slate-500 uppercase tracking-[0.3em] flex items-center gap-2">
                        <div className="w-8 h-[1px] bg-slate-800" />
                        {type === 'Main' ? 'Missões Principais' :
                          type === 'DLC' ? 'Conteúdo Adicional' :
                            type === 'Side' ? 'Missões Secundárias' : 'Missões de Santuário'}
                      </h3>
                      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 sm:gap-4">
                        {typeQuests.map(q => {
                          const isCurrentObjective = nextMainQuest?.id === q.id;
                          return (
                            <div
                              key={q.id}
                              onClick={() => toggleQuest(q.id)}
                              className={`p-4 sm:p-5 rounded-2xl border cursor-pointer transition-all group relative overflow-hidden ${q.completed ? 'bg-green-500/5 border-green-500/10' : isCurrentObjective ? 'bg-[#00d4ff]/10 border-[#00d4ff]/40' : 'bg-[#0c131d]/60 border-white/5 hover:border-[#00d4ff]/30'}`}
                            >
                              {isCurrentObjective && !q.completed && (
                                <div className="absolute top-0 left-0 w-1 h-full bg-[#00d4ff] sheikah-glow animate-pulse" />
                              )}
                              <div className="flex items-start gap-4">
                                <div className={`mt-1 shrink-0 transition-transform ${!q.completed && 'group-hover:scale-110'}`}>
                                  {q.completed ? <CheckCircle className="text-green-500" size={20} /> : <Circle className={`text-slate-700 ${isCurrentObjective && 'text-[#00d4ff]'}`} size={20} />}
                                </div>
                                <div className="flex-grow">
                                  <div className="flex items-center gap-2 flex-wrap">
                                    <h4 className={`font-bold transition-colors text-sm sm:text-base ${q.completed ? 'text-slate-600 line-through' : 'text-slate-100'}`}>{q.title}</h4>
                                    {isCurrentObjective && !q.completed && <span className="bg-[#00d4ff]/20 text-[#00d4ff] text-[8px] font-black px-1.5 py-0.5 rounded uppercase border border-[#00d4ff]/30">Próximo</span>}
                                  </div>
                                  <p className="text-xs text-slate-500 mt-1 leading-relaxed line-clamp-2 md:line-clamp-none">{q.description}</p>
                                  <div className="flex items-center gap-2 mt-3 text-[9px] font-black text-[#00d4ff]/60 uppercase tracking-widest">
                                    <Compass size={10} /> {q.location}
                                  </div>
                                </div>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </section>
                  );
                })}
              </div>
            </div>
          )}

          {activeTab === Tab.SHRINES && (
            <div className="space-y-6 sm:space-y-10 animate-in">
              <header className="flex flex-col xl:flex-row xl:items-center justify-between gap-6 lg:gap-8">
                <div className="space-y-1">
                  <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black flex items-center gap-3">
                    <MapIcon className="text-[#00d4ff] shrink-0" size={28} />
                    <span className="truncate">Lista de Santuários</span>
                  </h2>
                  <p className="text-slate-500 text-xs sm:text-sm">Localizações catalogadas em todo o reino</p>
                </div>

                {/* Filtro por Região */}
                <div className="w-full xl:w-auto flex flex-col sm:flex-row items-stretch sm:items-center gap-4 p-3 sm:p-4 bg-black/40 rounded-2xl sm:rounded-3xl border border-[#00d4ff]/20 backdrop-blur-md sheikah-glow overflow-hidden">
                  <div className="flex items-center gap-2 shrink-0 px-1">
                    <Search size={14} className="text-[#00d4ff]" />
                    <span className="text-[10px] font-black text-slate-300 uppercase tracking-widest leading-none">Localização:</span>
                  </div>

                  <div className="flex gap-2 overflow-x-auto pb-2 sm:pb-0 custom-scrollbar max-w-full xl:max-w-lg">
                    <button
                      onClick={() => setSelectedRegion("Todas")}
                      className={`px-4 py-2 rounded-xl text-[9px] font-black uppercase transition-all duration-300 border shrink-0 ${selectedRegion === "Todas" ? 'bg-[#00d4ff] text-black border-[#00d4ff] sheikah-glow' : 'bg-white/5 text-slate-400 border-white/5 hover:border-[#00d4ff]/40 hover:text-slate-200'}`}
                    >
                      Todas
                    </button>
                    {REGIONS.map(reg => (
                      <button
                        key={reg.id}
                        onClick={() => setSelectedRegion(reg.name)}
                        className={`px-4 py-2 rounded-xl text-[9px] font-black uppercase transition-all duration-300 border shrink-0 whitespace-nowrap ${selectedRegion === reg.name ? 'bg-[#00d4ff] text-black border-[#00d4ff] sheikah-glow' : 'bg-white/5 text-slate-400 border-white/5 hover:border-[#00d4ff]/40 hover:text-slate-200'}`}
                      >
                        {reg.name}
                      </button>
                    ))}
                  </div>
                </div>
              </header>

              <div className="space-y-12">
                {REGIONS.filter(r => selectedRegion === "Todas" || r.name === selectedRegion).map(region => {
                  const regionShrines = shrines.filter(s => s.region === region.name);
                  const completedInRegion = regionShrines.filter(s => s.completed).length;

                  return (
                    <section key={region.id} className="space-y-5 sm:space-y-7">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/5 pb-3">
                        <div className="flex items-center gap-3">
                          <h3 className="text-base sm:text-lg font-black text-[#00d4ff] uppercase tracking-tighter flex items-center gap-2">
                            <Compass size={18} className="shrink-0" /> {region.name}
                          </h3>
                          <div className="hidden xs:block h-1.5 w-24 sm:w-32 bg-black/50 rounded-full overflow-hidden">
                            <div className="h-full bg-[#00d4ff]/40 transition-all duration-700" style={{ width: `${(completedInRegion / regionShrines.length) * 100}%` }} />
                          </div>
                        </div>
                        <div className="flex items-center justify-between sm:justify-end gap-4">
                          <div className="xs:hidden h-1 w-full bg-black/50 rounded-full overflow-hidden flex-grow mr-4">
                            <div className="h-full bg-[#00d4ff]/40 transition-all duration-700" style={{ width: `${(completedInRegion / regionShrines.length) * 100}%` }} />
                          </div>
                          <span className="text-[10px] font-bold text-slate-500 uppercase whitespace-nowrap tracking-wide">{completedInRegion} / {regionShrines.length} CONCLUÍDOS</span>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4">
                        {regionShrines.map(s => (
                          <div
                            key={s.id}
                            onClick={() => toggleShrine(s.id)}
                            className={`p-3 sm:p-4 rounded-xl border cursor-pointer transition-all flex items-center justify-between group ${s.completed ? 'bg-[#00d4ff]/10 border-[#00d4ff]/30' : 'bg-[#0c131d]/60 border-white/5 hover:border-[#00d4ff]/40'}`}
                          >
                            <div className="overflow-hidden pr-2">
                              <h4 className={`font-bold text-xs sm:text-sm truncate leading-tight ${s.completed ? 'text-[#00d4ff]' : 'text-slate-400 group-hover:text-slate-200'}`}>{s.name}</h4>
                              <span className="text-[8px] sm:text-[9px] text-slate-600 uppercase font-black tracking-wider">{s.type}</span>
                            </div>
                            <div className={`shrink-0 transition-all ${s.completed ? 'scale-100 opacity-100' : 'scale-75 opacity-20 group-hover:opacity-50'}`}>
                              <CheckCircle size={14} className={s.completed ? 'text-[#00d4ff]' : 'text-slate-400'} />
                            </div>
                          </div>
                        ))}
                      </div>
                    </section>
                  );
                })}
              </div>
            </div>
          )}

          {activeTab === Tab.MAP && (
            <div className="space-y-6 sm:space-y-8 animate-in h-full flex flex-col">
              <header className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div>
                  <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black flex items-center gap-3"><Compass className="text-[#00d4ff]" /> Mapa de Memórias</h2>
                  <p className="text-slate-500 text-xs sm:text-sm mt-1">Localização das lembranças perdidas de Zelda</p>
                </div>
                <div className="bg-[#00d4ff]/10 px-4 py-2 rounded-xl border border-[#00d4ff]/20 self-start sm:self-auto">
                  <span className="text-[10px] font-black text-[#00d4ff] uppercase tracking-widest">Encontradas: {memories.filter(m => m.found).length} / {memories.length}</span>
                </div>
              </header>

              <div className="rounded-3xl border border-[#00d4ff]/20 overflow-hidden sheikah-glow bg-black/40 relative h-[600px] w-full">
                <MapContainer
                  center={[0, 0]}
                  zoom={1}
                  crs={L.CRS.Simple}
                  className="w-full h-full"
                  style={{ background: '#0c0f14', height: '100%', width: '100%' }}
                >
                  <ImageOverlay
                    url="/mapa-hyrule.jpg"
                    bounds={[[-350, -450], [350, 450]]}
                  />
                  {memories.map(m => (
                    <Marker
                      key={m.id}
                      position={m.coordinates}
                      icon={L.divIcon({
                        className: 'custom-div-icon',
                        html: `<div class="w-6 h-6 rounded-full border-2 ${m.found ? 'bg-[#00d4ff] border-white' : 'bg-black/80 border-[#00d4ff]'} sheikah-glow flex items-center justify-center animate-pulse"><div class="w-1.5 h-1.5 bg-white rounded-full"></div></div>`,
                        iconSize: [24, 24],
                        iconAnchor: [12, 12]
                      })}
                    >
                      <Popup className="sheikah-popup">
                        <div className="p-2 min-w-[200px] bg-[#0c131d] text-slate-200 border border-[#00d4ff]/20 rounded-xl">
                          <img src={m.image} className="w-full h-24 object-cover rounded-lg mb-2 border border-[#00d4ff]/10" alt={m.name} />
                          <h4 className="font-bold text-[#00d4ff] text-sm uppercase mb-1">{m.name}</h4>
                          <p className="text-[10px] text-slate-400 mb-3">{m.location}</p>
                          <button
                            onClick={() => toggleMemory(m.id)}
                            className={`w-full py-1.5 rounded-lg text-[9px] font-black uppercase transition-all ${m.found ? 'bg-green-500/20 text-green-500 border border-green-500/30' : 'bg-[#00d4ff]/20 text-[#00d4ff] border border-[#00d4ff]/30'}`}
                          >
                            {m.found ? 'Encontrada' : 'Marcar como Encontrada'}
                          </button>
                        </div>
                      </Popup>
                    </Marker>
                  ))}
                </MapContainer>
              </div>
            </div>
          )}

          {activeTab === Tab.ITEMS && (
            <div className="space-y-6 sm:space-y-8 animate-in">
              <header className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div>
                  <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black flex items-center gap-3"><Sword className="text-[#00d4ff]" /> Equipamentos</h2>
                  <p className="text-slate-500 text-xs sm:text-sm mt-1">Coleção de trajes e armas lendárias</p>
                </div>
                <div className="bg-[#00d4ff]/10 px-4 py-2 rounded-xl border border-[#00d4ff]/20 self-start sm:self-auto">
                  <span className="text-[10px] font-black text-[#00d4ff] uppercase tracking-widest">Coletados: {items.filter(i => i.collected).length} / {items.length}</span>
                </div>
              </header>
              <div className="grid grid-cols-1 xs:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4">
                {items.map(i => (
                  <div key={i.id} onClick={() => toggleItem(i.id)} className={`p-4 rounded-2xl border cursor-pointer transition-all flex flex-col h-full group ${i.collected ? 'bg-yellow-500/10 border-yellow-500/30' : 'bg-white/5 border-white/10 hover:border-[#00d4ff]/40'}`}>
                    <div className="flex justify-between items-start mb-3">
                      <span className="text-[9px] font-black text-[#00d4ff] uppercase tracking-widest px-2 py-0.5 bg-[#00d4ff]/10 rounded-md border border-[#00d4ff]/20">{i.category}</span>
                      {i.collected && <Gem size={14} className="text-yellow-500 sheikah-glow" />}
                    </div>
                    <h5 className={`font-bold text-sm sm:text-base mb-1 ${i.collected ? 'text-slate-100' : 'text-slate-400 group-hover:text-slate-300'}`}>{i.name}</h5>
                    <div className="mt-auto flex items-center gap-1.5 text-[9px] font-bold text-slate-600 uppercase">
                      <Compass size={10} /> {i.location}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}


          {activeTab === Tab.KOROKS && (
            <div className="space-y-6 sm:space-y-8 animate-in">
              <header className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div>
                  <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black flex items-center gap-3"><Wind className="text-[#00d4ff]" /> Sementes Korok</h2>
                  <p className="text-slate-500 text-xs sm:text-sm mt-1">Hestu está esperando por você em Kakariko!</p>
                </div>
                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                  <div className="bg-[#00d4ff]/10 px-4 py-2 rounded-xl border border-[#00d4ff]/20">
                    <span className="text-[10px] font-black text-[#00d4ff] uppercase tracking-widest">Coletados: {koroks.filter(k => k.collected).length} / {koroks.length}</span>
                  </div>
                  <select
                    value={selectedRegion}
                    onChange={(e) => setSelectedRegion(e.target.value)}
                    className="bg-[#0c131d] border border-white/10 text-slate-300 text-xs font-bold px-4 py-2 rounded-xl focus:outline-none focus:border-[#00d4ff]/40 uppercase tracking-tighter"
                  >
                    <option value="Todas">Todas as Regiões</option>
                    {REGIONS.map(reg => <option key={reg.id} value={reg.name}>{reg.name}</option>)}
                  </select>
                </div>
              </header>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {koroks.filter(k => {
                  if (selectedRegion === "Todas") return true;
                  return k.region.trim().toLowerCase() === selectedRegion.trim().toLowerCase();
                }).map(k => (
                  <div
                    key={k.id}
                    onClick={() => toggleKorok(k.id)}
                    className={`p-5 rounded-2xl border cursor-pointer transition-all flex items-start gap-4 hover:translate-y-[-2px] ${k.collected ? 'bg-green-500/10 border-green-500/30' : 'bg-white/5 border-white/10 hover:border-[#00d4ff]/40'}`}
                  >
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 border ${k.collected ? 'bg-green-500/20 border-green-500/40 text-green-500' : 'bg-[#00d4ff]/10 border-[#00d4ff]/20 text-[#00d4ff]'}`}>
                      <Wind size={20} className={k.collected ? 'animate-bounce' : ''} />
                    </div>
                    <div className="flex-grow">
                      <div className="flex justify-between items-start mb-1">
                        <span className="text-[8px] font-black text-[#00d4ff] uppercase tracking-widest px-2 py-0.5 bg-[#00d4ff]/10 rounded-md border border-[#00d4ff]/20">{k.region}</span>
                        {k.collected && <Gem size={12} className="text-green-500 sheikah-glow" />}
                      </div>
                      <p className={`text-sm ${k.collected ? 'text-slate-400 line-through' : 'text-slate-200'} leading-relaxed font-medium`}>{k.description}</p>
                    </div>
                  </div>
                ))}
              </div>

              {koroks.filter(k => {
                if (selectedRegion === "Todas") return true;
                return k.region.trim().toLowerCase() === selectedRegion.trim().toLowerCase();
              }).length === 0 && (
                  <div className="h-64 flex flex-col items-center justify-center text-center opacity-50 grayscale">
                    <Wind size={48} className="text-slate-600 mb-4" />
                    <p className="text-lg font-bold">Nenhum Korok catalogado nesta região</p>
                    <p className="text-xs uppercase tracking-widest mt-1">Tente outra área do mapa</p>
                  </div>
                )}
            </div>
          )}

          {activeTab === Tab.ASSISTANT && (
            <div className="h-[70vh] flex flex-col pt-10 lg:pt-0">
              <h2 className="text-3xl md:text-4xl font-black mb-6 flex items-center gap-3 shrink-0">
                <MessageSquare className="text-[#00d4ff]" size={36} /> Guia AI
              </h2>

              <SheikahFrame className="flex-grow flex flex-col mb-4 overflow-hidden !p-0 !bg-black/20 backdrop-blur-xl">
                <div className="flex-grow overflow-y-auto p-4 md:p-6 space-y-6 custom-scrollbar">
                  {chatHistory.length === 0 && (
                    <div className="h-full flex flex-col items-center justify-center text-center px-6">
                      <MessageSquare size={32} className="text-[#00d4ff] mb-4" />
                      <p className="text-xl font-bold mb-2">Conhecimento de Hyrule</p>
                      <p className="text-sm text-slate-500 max-w-xs">Pergunte sobre qualquer segredo escondido no Reino.</p>
                    </div>
                  )}
                  {chatHistory.map((msg, idx) => (
                    <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'} animate-in`}>
                      <div className={`max-w-[80%] p-4 rounded-2xl text-sm ${msg.role === 'user' ? 'bg-[#00d4ff] text-black font-bold' : 'bg-white/10 text-slate-200 border border-white/10'}`}>
                        {msg.text}
                      </div>
                    </div>
                  ))}
                  {isTyping && <div className="text-[#00d4ff] animate-pulse text-xs font-bold uppercase tracking-widest">Sintonizando...</div>}
                </div>

                <form onSubmit={handleAskGuide} className="p-4 bg-black/40 border-t border-[#00d4ff]/20">
                  <div className="relative flex gap-2">
                    <input
                      type="text"
                      value={chatInput}
                      onChange={(e) => setChatInput(e.target.value)}
                      placeholder="Ex: Como derrote Lynels brancos?"
                      className="flex-grow bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#00d4ff]/50 transition-all"
                    />
                    <button type="submit" disabled={isTyping || !chatInput.trim()} className="bg-[#00d4ff] text-black px-4 rounded-xl font-bold">Enviar</button>
                  </div>
                </form>
              </SheikahFrame>
            </div>
          )}

        </div>
      </main>
    </div>
  );
};

export default App;
