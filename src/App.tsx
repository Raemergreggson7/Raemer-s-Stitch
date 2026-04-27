/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Heart, 
  Activity, 
  Wind, 
  Flame, 
  Droplets, 
  ChevronRight, 
  Phone, 
  Search, 
  Info,
  ShieldAlert,
  ArrowLeft,
  CircleCheck,
  Stethoscope,
  BookOpen
} from 'lucide-react';

// Types
interface Step {
  title: string;
  description: string;
  instruction: string;
  illustrationType?: 'chest' | 'hands' | 'head' | 'water' | 'bandage' | 'side';
}

interface FirstAidTopic {
  id: string;
  title: string;
  icon: any;
  color: string;
  emergency: boolean;
  steps: Step[];
  prevention?: string;
}

const TOPICS: FirstAidTopic[] = [
  {
    id: 'cpr',
    title: 'CPR (Adult)',
    icon: Heart,
    color: 'bg-red-500',
    emergency: true,
    steps: [
      {
        title: 'Check Surroundings',
        description: 'Ensure the area is safe for you and the victim.',
        instruction: 'Look for traffic, fire, or downed power lines.',
        illustrationType: 'head'
      },
      {
        title: 'Check Responsiveness',
        description: 'Tap their shoulder and shout.',
        instruction: 'Are you okay? Shout loudly.',
        illustrationType: 'hands'
      },
      {
        title: 'Call 911',
        description: 'If unresponsive, call emergency services immediately.',
        instruction: 'Put your phone on speaker so you can use both hands.',
        illustrationType: 'hands'
      },
      {
        title: 'Chest Compressions',
        description: 'Push hard and fast in the center of the chest.',
        instruction: '100-120 compressions per minute. Push down at least 2 inches.',
        illustrationType: 'chest'
      },
      {
        title: 'Use AED',
        description: 'If an AED is available, turn it on and follow the prompts.',
        instruction: 'Do not stop compressions while someone else prepares the AED.',
        illustrationType: 'chest'
      }
    ]
  },
  {
    id: 'choking',
    title: 'Choking',
    icon: Wind,
    color: 'bg-blue-500',
    emergency: true,
    steps: [
      {
        title: 'Assess Severity',
        description: 'Can they cough or speak?',
        instruction: 'If they can cough, encourage them to keep coughing.',
        illustrationType: 'head'
      },
      {
        title: 'Stand Behind',
        description: 'Place your arms around their waist.',
        instruction: 'Lean them forward slightly.',
        illustrationType: 'chest'
      },
      {
        title: 'Abdominal Thrusts',
        description: 'Make a fist and place it above the navel.',
        instruction: 'Perform quick, upward thrusts (Heimlich maneuver).',
        illustrationType: 'hands'
      }
    ]
  },
  {
    id: 'burns',
    title: 'Burns',
    icon: Flame,
    color: 'bg-orange-500',
    emergency: false,
    steps: [
      {
        title: 'Cool the Burn',
        description: 'Use cool (not cold) running water.',
        instruction: 'Hold the area under water for at least 10-20 minutes.',
        illustrationType: 'water'
      },
      {
        title: 'Remove Jewelry',
        description: 'Gently remove rings or tight clothing.',
        instruction: 'Do this before swelling occurs.',
        illustrationType: 'hands'
      },
      {
        title: 'Apply Dressing',
        description: 'Cover with a clean, non-stick bandage.',
        instruction: 'Wrap loosely to avoid pressure on the burned skin.',
        illustrationType: 'bandage'
      }
    ]
  },
  {
    id: 'bleeding',
    title: 'Severe Bleeding',
    icon: Droplets,
    color: 'bg-red-600',
    emergency: true,
    steps: [
      {
        title: 'Direct Pressure',
        description: 'Apply pressure directly to the wound.',
        instruction: 'Use a clean cloth or bandage. Do not remove it if it gets soaked.',
        illustrationType: 'bandage'
      },
      {
        title: 'Elevate',
        description: 'Raise the injured area above heart level.',
        instruction: 'This helps reduce blood flow to the wound.',
        illustrationType: 'side'
      }
    ]
  },
  {
    id: 'seizures',
    title: 'Seizures',
    icon: Activity,
    color: 'bg-purple-500',
    emergency: true,
    steps: [
      {
        title: 'Safety First',
        description: 'Keep the person safe from injury.',
        instruction: 'Move objects out of the way. Do not restrain them.',
        illustrationType: 'side'
      },
      {
        title: 'Protect the Head',
        description: 'Place something soft under their head.',
        instruction: 'Folded clothing or a cushion works well.',
        illustrationType: 'head'
      },
      {
        title: 'Recovery Position',
        description: 'Once finished, roll them onto their side.',
        instruction: 'Help keep their airway clear.',
        illustrationType: 'side'
      }
    ]
  }
];

function DummyIllustration({ type, colorClass }: { type?: Step['illustrationType'], colorClass: string }) {
  const baseColor = colorClass.replace('bg-', 'text-');
  
  return (
    <div className="relative w-full h-full flex items-center justify-center p-8 bg-neutral-50 rounded-3xl border border-dashed border-neutral-200 overflow-hidden group">
      <motion.div 
        key={type}
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-[280px] aspect-square relative"
      >
        {/* The "Dummy" Body Base */}
        <svg viewBox="0 0 200 200" className={`w-full h-full ${baseColor} opacity-20`}>
           <path d="M100 40c-15 0-25 10-25 25s10 25 25 25 25-10 25-25-10-25-25-25zM100 100c-30 0-55 20-55 50v40h110v-40c0-30-25-50-55-50z" fill="currentColor" />
        </svg>

        {/* Dynamic Overlay based on type */}
        <div className="absolute inset-0 flex items-center justify-center">
          {type === 'chest' && (
            <motion.div 
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 0.6, repeat: Infinity }}
              className="text-white bg-blue-600 p-4 rounded-full shadow-2xl"
            >
              <Heart size={48} className="fill-white" />
            </motion.div>
          )}
          {type === 'hands' && (
            <div className="flex gap-4">
              <motion.div animate={{ rotate: [0, -10, 0] }} transition={{ duration: 2, repeat: Infinity }}>
                <CircleCheck size={64} className="text-blue-600" />
              </motion.div>
            </div>
          )}
          {type === 'head' && (
            <motion.div 
              animate={{ x: [-5, 5, -5] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="relative"
            >
               <div className="w-24 h-24 bg-blue-100 rounded-full border-4 border-blue-400 flex items-center justify-center">
                  <Wind size={40} className="text-blue-500" />
               </div>
            </motion.div>
          )}
          {type === 'water' && (
            <div className="relative">
              <motion.div 
                animate={{ y: [0, 40], opacity: [0.8, 0] }}
                transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                className="absolute -top-12 left-1/2 -translate-x-1/2"
              >
                <div className="w-1 h-20 bg-blue-400 rounded-full blur-[1px]" />
              </motion.div>
              <Droplets size={64} className="text-blue-500 mt-8" />
            </div>
          )}
          {type === 'bandage' && (
            <div className="bg-white border-4 border-blue-400 rounded-2xl p-4 shadow-xl">
               <ShieldAlert size={48} className="text-blue-600" />
            </div>
          )}
          {type === 'side' && (
            <motion.div 
              animate={{ rotate: [0, 90, 90, 0] }}
              transition={{ duration: 5, repeat: Infinity }}
              className="text-blue-600"
            >
              <Activity size={80} />
            </motion.div>
          )}
        </div>
      </motion.div>

      {/* Instructional Badge */}
      <div className="absolute top-4 right-4 bg-white px-3 py-1 rounded-full shadow-sm border border-neutral-100 flex items-center gap-2">
         <div className="w-2 h-2 rounded-full bg-blue-500 animate-ping" />
         <span className="text-[10px] font-black uppercase tracking-widest text-neutral-400">Dummy Simulation</span>
      </div>
    </div>
  );
}

export default function App() {
  const [selectedTopic, setSelectedTopic] = useState<FirstAidTopic | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [currentStep, setCurrentStep] = useState(0);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const filteredTopics = useMemo(() => {
    return TOPICS.filter(t => 
      t.title.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [searchQuery]);

  const handleSelectTopic = (topic: FirstAidTopic) => {
    setSelectedTopic(topic);
    setCurrentStep(0);
    setIsSidebarOpen(false);
  };

  const nextStep = () => {
    if (selectedTopic && currentStep < selectedTopic.steps.length - 1) {
      setCurrentStep(prev => prev + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(prev => prev - 1);
    }
  };

  return (
    <div className="flex h-screen bg-slate-50 font-sans text-slate-900 overflow-hidden relative">
      {/* Mobile Menu Toggle */}
      <div className="lg:hidden fixed bottom-6 right-6 z-[60]">
        <button 
          onClick={() => setIsSidebarOpen(!isSidebarOpen)}
          className="w-14 h-14 bg-slate-900 text-white rounded-full flex items-center justify-center shadow-2xl border border-slate-700"
        >
          {isSidebarOpen ? <ChevronRight size={24} className="rotate-180" /> : <Search size={24} />}
        </button>
      </div>

      {/* Sidebar: Navigation & Library */}
      <aside className={`
        fixed inset-y-0 left-0 z-50 w-80 bg-slate-900 text-white flex flex-col shrink-0 border-r border-slate-800 transition-transform duration-300 ease-in-out
        lg:relative lg:translate-x-0
        ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        <div className="p-6 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <motion.div 
              animate={{ scale: [1, 1.1, 1], opacity: [0.8, 1, 0.8] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center font-bold text-xl text-white"
            >
              S
            </motion.div>
            <span className="text-2xl font-black tracking-tight italic">STITCH</span>
          </div>
          <button className="lg:hidden text-slate-500" onClick={() => setIsSidebarOpen(false)}>
            <ArrowLeft size={20} />
          </button>
        </div>

        <div className="p-4 border-b border-slate-800">
          <div className="relative group">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={14} />
            <input 
              type="text" 
              placeholder="Search protocols..."
              className="w-full pl-9 pr-3 py-2 bg-slate-800 border border-slate-700 rounded text-sm focus:ring-2 focus:ring-blue-500 outline-none transition-all"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        <nav className="flex-1 overflow-y-auto p-4 space-y-6 custom-scrollbar">
          {/* Emergency Protocols */}
          <section>
            <div className="text-[10px] uppercase tracking-widest text-slate-500 font-black mb-3 px-2">Critical Responses</div>
            <div className="space-y-1">
              {filteredTopics.filter(t => t.emergency).map((topic) => (
                <button
                  key={topic.id}
                  onClick={() => handleSelectTopic(topic)}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded text-sm transition-all text-left ${
                    selectedTopic?.id === topic.id 
                    ? 'bg-blue-600 text-white font-bold' 
                    : 'text-slate-400 hover:bg-slate-800 hover:text-white'
                  }`}
                >
                  <div className={`w-1.5 h-1.5 rounded-full ${selectedTopic?.id === topic.id ? 'bg-white animate-pulse' : 'bg-red-500'}`} />
                  {topic.title}
                </button>
              ))}
            </div>
          </section>

          {/* Library Section */}
          <section>
            <div className="text-[10px] uppercase tracking-widest text-slate-500 font-black mb-3 px-2">First Aid Library</div>
            <div className="space-y-1">
              {filteredTopics.filter(t => !t.emergency).map((topic) => (
                <button
                  key={topic.id}
                  onClick={() => handleSelectTopic(topic)}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded text-sm transition-all text-left ${
                    selectedTopic?.id === topic.id 
                    ? 'bg-blue-600 text-white font-bold' 
                    : 'text-slate-400 hover:bg-slate-800 hover:text-white'
                  }`}
                >
                  <topic.icon size={14} className={selectedTopic?.id === topic.id ? 'text-white' : 'text-slate-500'} />
                  {topic.title}
                </button>
              ))}
            </div>
          </section>
        </nav>

        <div className="p-4 border-t border-slate-800">
          <div className="bg-red-950/50 border border-red-900 rounded p-3">
            <div className="text-red-400 text-[10px] font-black uppercase tracking-widest mb-1 text-center">Emergency Hotline</div>
            <div className="text-red-100 text-2xl font-mono font-black text-center flex items-center justify-center gap-2">
              <Phone size={20} className="text-red-500" />
              911
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 bg-slate-50 relative overflow-hidden">
        {!selectedTopic ? (
          <div className="flex-1 flex flex-col items-center justify-center p-6 md:p-12 text-center overflow-y-auto">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="max-w-2xl space-y-8"
            >
              <div className="space-y-4">
                <h2 className="text-3xl md:text-5xl font-black text-slate-900 tracking-tight leading-none">
                  Select a <span className="text-blue-600">Protocol</span> to Begin
                </h2>
                <p className="text-slate-500 text-base md:text-lg">
                  Access verified life-saving instructions immediately. Search for a specific emergency or browse the critical response list in the sidebar.
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-white border border-slate-200 p-6 rounded-xl text-left space-y-3">
                  <div className="w-10 h-10 bg-slate-100 rounded flex items-center justify-center text-slate-500">
                    <Activity size={20} />
                  </div>
                  <h3 className="font-bold">Real-time Guidance</h3>
                  <p className="text-sm text-slate-400">Step-by-step illustrations for critical first aid moments.</p>
                </div>
                <div className="bg-white border border-slate-200 p-6 rounded-xl text-left space-y-3">
                  <div className="w-10 h-10 bg-slate-100 rounded flex items-center justify-center text-slate-500">
                    <Stethoscope size={20} />
                  </div>
                  <h3 className="font-bold">Dummy Integration</h3>
                  <p className="text-sm text-slate-400">High-density visual dummy simulations for better training results.</p>
                </div>
              </div>
            </motion.div>
          </div>
        ) : (
          <>
            {/* Protocol Header */}
            <header className="min-h-20 bg-white border-b border-slate-200 flex flex-col sm:row items-start sm:items-center justify-between px-4 sm:px-8 py-4 sm:py-0 shrink-0 gap-4 sm:gap-0">
              <div className="flex items-center gap-4 w-full sm:w-auto">
                <button 
                  onClick={() => setSelectedTopic(null)}
                  className="p-2 hover:bg-slate-100 rounded transition-colors text-slate-400 flex shrink-0"
                >
                  <ArrowLeft size={18} />
                </button>
                <div className="overflow-hidden">
                  <h1 className="text-base sm:text-lg font-black text-slate-800 truncate">
                    Protocol: {selectedTopic.title}
                  </h1>
                  <div className="flex gap-2">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${
                      selectedTopic.emergency ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'
                    }`}>
                      {selectedTopic.emergency ? 'High Priority' : 'General Care'}
                    </span>
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-between sm:justify-end gap-4 sm:gap-8 font-mono w-full sm:w-auto border-t sm:border-t-0 pt-3 sm:pt-0 border-slate-100">
                <div className="text-left sm:text-right">
                  <div className="text-slate-400 text-[10px] lowercase font-black tracking-widest uppercase">Elapsed</div>
                  <div className="text-slate-900 text-lg sm:text-2xl font-black">04:12.8</div>
                </div>
                <div className="hidden sm:block w-px h-10 bg-slate-200"></div>
                <div className="text-right">
                  <div className="text-slate-400 text-[10px] lowercase font-black tracking-widest uppercase">Status</div>
                  <div className="text-green-600 text-base sm:text-lg font-black">Step {currentStep + 1} Ready</div>
                </div>
              </div>
            </header>

            {/* Protocol Content Grid */}
            <div className="flex-1 p-4 sm:p-8 flex flex-col lg:grid lg:grid-cols-12 gap-6 overflow-y-auto lg:overflow-hidden relative">
              {/* Left: Guide & Illustration */}
              <div className="lg:col-span-8 flex flex-col gap-6 lg:overflow-hidden min-h-[400px] lg:min-h-0">
                <div className="bg-white rounded-xl border border-slate-200 overflow-hidden flex-1 flex flex-col shadow-sm">
                  <div className="p-4 border-b border-slate-100 flex justify-between items-center bg-slate-50 shrink-0">
                    <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">
                      Task {currentStep + 1} of {selectedTopic.steps.length}
                    </span>
                    <span className="hidden sm:inline text-[10px] text-blue-600 font-black uppercase tracking-widest">
                       Reference Visualization
                    </span>
                  </div>
                  
                  <div className="flex-1 min-h-0 bg-slate-50/50 p-4 sm:p-6 flex flex-col overflow-y-auto">
                    <div className="h-60 sm:h-72 lg:flex-1 relative flex items-center justify-center border-2 border-dashed border-slate-200 rounded-lg bg-white overflow-hidden shadow-inner shrink-0">
                      <DummyIllustration 
                        type={selectedTopic.steps[currentStep].illustrationType} 
                        colorClass={selectedTopic.color} 
                      />
                    </div>
                    
                    <div className="mt-6 space-y-4">
                      <h3 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight leading-none">
                        {selectedTopic.steps[currentStep].title}
                      </h3>
                      <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
                        {selectedTopic.steps[currentStep].description}
                      </p>
                      <div className="p-4 bg-blue-50 border-l-4 border-blue-600 rounded-r shadow-sm">
                        <p className="text-blue-900 font-bold italic text-sm sm:text-base">
                          {selectedTopic.steps[currentStep].instruction}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="p-4 bg-white border-t border-slate-100 flex flex-col sm:row gap-4 shrink-0 shadow-lg">
                    <button 
                      onClick={prevStep}
                      disabled={currentStep === 0}
                      className="w-full sm:w-auto px-6 py-4 border border-slate-200 rounded font-black text-xs uppercase tracking-widest disabled:opacity-30 hover:bg-slate-50 transition-all flex items-center justify-center gap-2"
                    >
                      Back
                    </button>
                    <button 
                      onClick={currentStep === selectedTopic.steps.length - 1 ? () => setSelectedTopic(null) : nextStep}
                      className="flex-1 py-4 bg-blue-600 text-white rounded font-black text-xs uppercase tracking-widest shadow-xl shadow-blue-900/10 hover:bg-blue-700 transition-all flex items-center justify-center gap-2"
                    >
                      {currentStep === selectedTopic.steps.length - 1 ? 'End Protocol' : 'Proceed to Next Step'}
                      <ChevronRight size={14} />
                    </button>
                  </div>
                </div>
              </div>

              {/* Right: Checklist & Context */}
              <div className="lg:col-span-4 flex flex-col gap-6 lg:overflow-y-auto mb-20 lg:mb-0">
                <div className="bg-white rounded-xl border border-slate-200 p-6 flex flex-col gap-4 shadow-sm">
                  <div className="flex items-center gap-2 text-slate-400 text-[10px] font-black uppercase tracking-widest">
                    <CircleCheck size={14} />
                    <span>Checklist</span>
                  </div>
                  <ul className="space-y-2">
                    {selectedTopic.steps.map((step, idx) => (
                      <li 
                        key={idx}
                        className={`flex items-center gap-3 p-3 rounded border transition-all ${
                          idx < currentStep 
                            ? 'bg-green-50 border-green-100' 
                            : idx === currentStep 
                            ? 'bg-blue-50 border-blue-200' 
                            : 'bg-slate-50 border-slate-100'
                        }`}
                      >
                        <div className={`w-5 h-5 rounded flex items-center justify-center text-[10px] font-black leading-none shrink-0 ${
                          idx < currentStep ? 'bg-green-500 text-white' : idx === currentStep ? 'bg-blue-600 text-white' : 'bg-slate-200 text-slate-500'
                        }`}>
                          {idx < currentStep ? '✓' : idx + 1}
                        </div>
                        <span className={`text-xs sm:text-sm truncate ${idx < currentStep ? 'text-green-900 font-medium line-through opacity-50' : idx === currentStep ? 'text-blue-900 font-bold' : 'text-slate-400'}`}>
                          {step.title}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-slate-900 rounded-xl p-6 text-white flex flex-col gap-6 shadow-xl">
                  <h3 className="text-[10px] font-black uppercase tracking-widest text-slate-500">Telemetry</h3>
                  <div className="space-y-4">
                    <div className="flex justify-between items-end border-b border-slate-800 pb-2">
                      <span className="text-xs text-slate-400">Heart Sync</span>
                      <span className="text-xs font-mono font-bold text-red-500">Unstable</span>
                    </div>
                    <div className="flex justify-between items-end border-b border-slate-800 pb-2">
                      <span className="text-xs text-slate-400">Timestamp</span>
                      <span className="text-xs font-mono font-bold">{new Date().toLocaleTimeString()}</span>
                    </div>
                  </div>
                  <div className="mt-2">
                    <div className="h-1 bg-slate-800 rounded-full overflow-hidden">
                      <motion.div 
                        animate={{ width: ['0%', '100%'] }} 
                        transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                        className="h-full bg-blue-600"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </>
        )}

        {/* Global Footer / Status Bar - Hidden on very small screens */}
        <footer className="hidden sm:flex h-10 bg-slate-100 border-t border-slate-200 items-center px-4 sm:px-8 text-[10px] text-slate-500 font-bold tracking-tighter uppercase shrink-0 z-40">
          <div className="flex gap-4 sm:gap-6 items-center overflow-hidden">
            <span className="flex items-center gap-2 whitespace-nowrap">
              <div className="w-1.5 h-1.5 rounded-full bg-green-500" /> 
              GPS ACTIVE
            </span>
            <span className="text-slate-400">|</span>
            <span className="truncate">STITCH-DENSITY-771</span>
            <span className="text-slate-400 hidden lg:inline">|</span>
            <span className="text-blue-600 animate-pulse hidden lg:inline">TRANSMITTING</span>
          </div>
          <div className="ml-auto flex gap-4 whitespace-nowrap">
            <button className="hover:text-blue-600 transition-colors">Emergency Docs</button>
          </div>
        </footer>
      </main>

      {/* Overlay for sidebar on mobile */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-40 lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}
    </div>
  );
}


