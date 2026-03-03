import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Network, 
  Cpu, 
  Settings2, 
  Database, 
  TerminalSquare, 
  Building2, 
  Layers 
} from "lucide-react";

const EXPERTISE = [
  {
    id: "knx",
    title: "KNX Architecture & Programming (ETS)",
    icon: Network,
    description: "Expert level KNX system design, programming, and commissioning using ETS. Specialized in complex topologies, large-scale deployments, and custom logic implementation.",
    primary: true
  },
  {
    id: "integration",
    title: "High-Level Integration",
    icon: Layers,
    description: "Seamlessly connecting diverse subsystems using iRidium, Home Assistant, and Wirenboard to create unified, intuitive user interfaces."
  },
  {
    id: "protocols",
    title: "Multi-Protocol Mastery",
    icon: Database,
    description: "Fluent in bridging Modbus RTU/TCP, DALI, MQTT, and TCP/IP networks to ensure robust data exchange across heterogeneous systems."
  },
  {
    id: "hvac",
    title: "HVAC Systems & Custom Integrations",
    icon: Settings2,
    description: "Advanced climate control logic, balancing energy efficiency with optimal comfort through precise PID tuning and zone management."
  },
  {
    id: "automation",
    title: "Configuration Automation",
    icon: TerminalSquare,
    description: "Developed custom ETS automation tools reducing configuration time by up to 60%, establishing rigorous project standardization protocols."
  },
  {
    id: "commissioning",
    title: "High-Load Stabilization",
    icon: Building2,
    description: "Proven track record in the commissioning and stabilization of complex, high-load facilities ensuring zero-downtime operation."
  },
  {
    id: "data",
    title: "Data Architecture Design",
    icon: Cpu,
    description: "Architecting massive data structures managing over 150,000+ tags with optimized polling rates and fault-tolerant redundancy."
  }
];

export function ExpertiseSection() {
  const [activeId, setActiveId] = useState<string>("knx");

  return (
    <section className="py-24 px-6 md:px-12 bg-[#0a0a0f] border-t border-white/5">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-sm font-medium tracking-[0.2em] text-white/50 uppercase mb-16 text-center">
          Core Technical Expertise
        </h2>

        <div className="grid md:grid-cols-12 gap-8 lg:gap-16">
          {/* Interactive Grid */}
          <div className="md:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {EXPERTISE.map((item) => {
              const Icon = item.icon;
              const isActive = activeId === item.id;
              
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveId(item.id)}
                  className={`
                    flex flex-col items-start text-left p-6 rounded-2xl border transition-all duration-300
                    ${item.primary ? 'sm:col-span-2' : ''}
                    ${isActive 
                      ? 'bg-white/10 border-white/20 shadow-[0_0_30px_-5px_rgba(255,255,255,0.1)]' 
                      : 'bg-white/5 border-white/5 hover:bg-white/[0.07] hover:border-white/10'}
                  `}
                >
                  <Icon 
                    size={24} 
                    className={`mb-4 ${isActive ? 'text-white' : 'text-white/50'}`} 
                    strokeWidth={1.5}
                  />
                  <h3 className={`font-medium ${isActive ? 'text-white' : 'text-white/70'}`}>
                    {item.title}
                  </h3>
                </button>
              );
            })}
          </div>

          {/* Details Panel */}
          <div className="md:col-span-5 flex flex-col justify-center">
            <AnimatePresence mode="wait">
              {EXPERTISE.map((item) => item.id === activeId && (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                  className="p-8 rounded-3xl bg-gradient-to-br from-white/10 to-transparent border border-white/10 relative overflow-hidden"
                >
                  <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none">
                    <item.icon size={120} strokeWidth={0.5} />
                  </div>
                  
                  <h4 className="text-2xl font-light mb-4 text-white relative z-10">
                    {item.title}
                  </h4>
                  <p className="text-white/60 font-['Inter'] leading-relaxed relative z-10">
                    {item.description}
                  </p>
                  
                  {item.primary && (
                    <div className="mt-8 inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-500/10 text-blue-400 text-xs font-medium tracking-wide border border-blue-500/20">
                      <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" />
                      Primary Domain
                    </div>
                  )}
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
