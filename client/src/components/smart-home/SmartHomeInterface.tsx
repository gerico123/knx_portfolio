import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { Lightbulb, Sun, ChevronRight, ChevronLeft, Zap } from "lucide-react";
import roomBg from "@/assets/images/room-bg.png";

  // Interfaces for our smart home state
interface LightingState {
  ceiling: { on: boolean; level: number };
  island: { on: boolean; level: number };
  cove: { on: boolean; colorTemp: number }; // 0 (warm) to 100 (cool)
  led: { on: boolean; color: string; level: number };
}

interface ClimateState {
  temp: number;
  setpoint: number;
  mode: "heat" | "cool" | "auto";
}

export function SmartHomeInterface() {
  // State Management
  const [lights, setLights] = useState<LightingState>({
    ceiling: { on: true, level: 80 },
    island: { on: true, level: 60 },
    cove: { on: true, colorTemp: 20 },
    led: { on: false, color: "#3b82f6", level: 100 },
  });

  const [climate, setClimate] = useState<ClimateState>({
    temp: 22.5,
    setpoint: 24.0,
    mode: "heat",
  });

  const [activePanel, setActivePanel] = useState<"lights" | "climate">("lights");

  // Derived styling values based on state
  const ceilingOpacity = lights.ceiling.on ? lights.ceiling.level / 100 : 0;
  const islandOpacity = lights.island.on ? lights.island.level / 100 : 0;
  const ledOpacity = lights.led.on ? (lights.led.level / 100) * 0.8 : 0;
  
  const getCoveColor = (temp: number) => {
    const r = Math.round(255 - (temp / 100) * 64);
    const g = Math.round(147 + (temp / 100) * 72);
    const b = Math.round(41 + (temp / 100) * 213);
    return `rgb(${r}, ${g}, ${b})`;
  };
  const coveColor = getCoveColor(lights.cove.colorTemp);
  const coveOpacity = lights.cove.on ? 0.6 : 0;

  const getClimateTint = () => {
    if (climate.mode === "heat") return "rgba(245, 158, 11, 0.05)";
    if (climate.mode === "cool") return "rgba(59, 130, 246, 0.05)";
    return "transparent";
  };

  return (
    <section className="relative w-full h-[100svh] min-h-[800px] overflow-hidden bg-black font-['Space_Grotesk'] text-white">
      
      {/* 1. THE ROOM ENVIRONMENT (Background layer) */}
      <div className="absolute inset-0 z-0">
        <div 
          className="absolute inset-0 bg-cover bg-center transition-all duration-700 ease-in-out"
          style={{ 
            backgroundImage: `url(${roomBg})`,
            filter: 'brightness(0.95) contrast(1.05)'
          }}
        />

        <div 
          className="absolute inset-0 bg-black transition-opacity duration-500"
          style={{ opacity: 0.8 - (ceilingOpacity * 0.4) - (islandOpacity * 0.2) }}
        />

        <div 
          className="absolute inset-0 transition-opacity duration-300"
          style={{ 
            background: 'radial-gradient(circle at 50% 0%, rgba(255,255,255,0.4) 0%, transparent 60%)',
            opacity: ceilingOpacity,
            mixBlendMode: 'overlay'
          }}
        />
        
        <div 
          className="absolute inset-x-0 bottom-[30%] h-1/2 transition-opacity duration-300"
          style={{ 
            background: 'radial-gradient(ellipse at 50% 50%, rgba(255,250,230,0.5) 0%, transparent 50%)',
            opacity: islandOpacity,
            mixBlendMode: 'soft-light'
          }}
        />

        <div 
          className="absolute inset-x-0 top-0 h-32 transition-all duration-500"
          style={{ 
            background: `linear-gradient(to bottom, ${coveColor}, transparent)`,
            opacity: coveOpacity,
            mixBlendMode: 'screen'
          }}
        />

        <div 
          className="absolute inset-0 transition-colors duration-1000"
          style={{ backgroundColor: getClimateTint(), mixBlendMode: 'color' }}
        />

        {/* Decorative LED Ceiling Glow */}
        <div 
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] blur-[120px] rounded-full transition-all duration-1000"
          style={{ 
            background: lights.led.color,
            opacity: ledOpacity * 0.4,
            mixBlendMode: 'screen'
          }}
        />
      </div>

      <div className="relative z-10 w-full h-full flex flex-col md:flex-row items-center md:items-end justify-between p-6 md:p-12 pb-24 md:pb-12 pointer-events-none">
        <div className="self-start md:self-end md:max-w-md pointer-events-auto">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
          >
            <div className="inline-block px-3 py-1 mb-4 rounded-full border border-white/20 bg-white/5 backdrop-blur-md text-xs font-medium tracking-widest uppercase text-white/70">
              Interactive Environment
            </div>
            <h1 className="text-4xl md:text-5xl font-light tracking-tight mb-2">
              Smart Systems<br />
              <span className="font-semibold">Architect.</span>
            </h1>
            <p className="text-white/60 font-['Inter'] text-sm md:text-base leading-relaxed">
              Demonstrating KNX architecture and UI integration. 
              Control the environment below to experience the responsiveness.
            </p>
          </motion.div>
        </div>

        <div className="w-full md:w-96 flex flex-col items-center md:items-end gap-4 pointer-events-auto mt-auto">
          <div className="flex bg-black/40 backdrop-blur-xl border border-white/10 rounded-full p-1 w-full md:w-auto shadow-2xl">
            {(['lights', 'climate'] as const).map((panel) => (
              <button
                key={panel}
                onClick={() => setActivePanel(panel)}
                className={`flex-1 md:w-24 px-4 py-2 rounded-full text-xs font-medium tracking-wider uppercase transition-all duration-300 ${
                  activePanel === panel 
                    ? 'bg-white/10 text-white shadow-sm' 
                    : 'text-white/40 hover:text-white/70'
                }`}
              >
                {panel}
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activePanel}
              initial={{ opacity: 0, y: 10, filter: 'blur(5px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              exit={{ opacity: 0, y: -10, filter: 'blur(5px)' }}
              transition={{ duration: 0.3 }}
              className="w-full glass-panel rounded-3xl p-6"
            >
              {activePanel === 'lights' && (
                <div className="space-y-6">
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <div className="flex items-center gap-3">
                        <div className={`p-2 rounded-full ${lights.ceiling.on ? 'bg-white/10 text-white' : 'bg-black/50 text-white/30'}`}>
                          <Lightbulb size={16} />
                        </div>
                        <span className="text-sm font-medium tracking-wide">Ceiling Spots</span>
                      </div>
                      <Switch 
                        checked={lights.ceiling.on}
                        onCheckedChange={(c) => setLights(p => ({ ...p, ceiling: { ...p.ceiling, on: c, level: c ? 100 : 0 } }))}
                      />
                    </div>
                    <div className={`transition-opacity duration-300 ${lights.ceiling.on ? 'opacity-100' : 'opacity-30 pointer-events-none'}`}>
                      <Slider
                        value={[lights.ceiling.level]}
                        min={0} max={100} step={1}
                        onValueChange={([v]) => setLights(p => ({ ...p, ceiling: { ...p.ceiling, level: v, on: v > 0 } }))}
                        className="py-2"
                      />
                    </div>
                  </div>

                  <div className="h-[1px] w-full bg-white/10" />

                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <div className="flex items-center gap-3">
                        <div className={`p-2 rounded-full ${lights.island.on ? 'bg-white/10 text-white' : 'bg-black/50 text-white/30'}`}>
                          <Lightbulb size={16} />
                        </div>
                        <span className="text-sm font-medium tracking-wide">Island Pendants</span>
                      </div>
                      <Switch 
                        checked={lights.island.on}
                        onCheckedChange={(c) => setLights(p => ({ ...p, island: { ...p.island, on: c, level: c ? 100 : 0 } }))}
                      />
                    </div>
                    <div className={`transition-opacity duration-300 ${lights.island.on ? 'opacity-100' : 'opacity-30 pointer-events-none'}`}>
                      <Slider
                        value={[lights.island.level]}
                        min={0} max={100} step={1}
                        onValueChange={([v]) => setLights(p => ({ ...p, island: { ...p.island, level: v, on: v > 0 } }))}
                        className="py-2"
                      />
                    </div>
                  </div>

                  <div className="h-[1px] w-full bg-white/10" />

                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <div className="flex items-center gap-3">
                        <div className={`p-2 rounded-full ${lights.cove.on ? 'bg-white/10 text-white' : 'bg-black/50 text-white/30'}`}>
                          <Sun size={16} />
                        </div>
                        <span className="text-sm font-medium tracking-wide">Ambient Cove</span>
                      </div>
                      <Switch 
                        checked={lights.cove.on}
                        onCheckedChange={(c) => setLights(p => ({ ...p, cove: { ...p.cove, on: c, colorTemp: c ? p.cove.colorTemp : 0 } }))}
                      />
                    </div>
                    <div className={`transition-opacity duration-300 ${lights.cove.on ? 'opacity-100' : 'opacity-30 pointer-events-none'}`}>
                      <div className="flex items-center justify-between text-xs text-white/40 mb-2 font-['Inter']">
                        <span>Warm</span>
                        <span>Cool</span>
                      </div>
                      <Slider
                        value={[lights.cove.colorTemp]}
                        min={0} max={100} step={1}
                        onValueChange={([v]) => setLights(p => ({ ...p, cove: { ...p.cove, colorTemp: v, on: true } }))}
                        className="py-2"
                      />
                    </div>
                  </div>

                  <div className="h-[1px] w-full bg-white/10" />

                  {/* Ceiling LED Decoration */}
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <div className="flex items-center gap-3">
                        <div className={`p-2 rounded-full ${lights.led.on ? 'bg-white/10 text-white' : 'bg-black/50 text-white/30'}`} style={{ color: lights.led.on ? lights.led.color : undefined }}>
                          <Zap size={16} />
                        </div>
                        <span className="text-sm font-medium tracking-wide">Accent LED</span>
                      </div>
                      <Switch 
                        checked={lights.led.on}
                        onCheckedChange={(c) => setLights(p => ({ ...p, led: { ...p.led, on: c, level: c ? 100 : 0 } }))}
                      />
                    </div>
                    <div className={`transition-opacity duration-300 ${lights.led.on ? 'opacity-100' : 'opacity-30 pointer-events-none'}`}>
                      <Slider
                        value={[lights.led.level]}
                        min={0} max={100} step={1}
                        onValueChange={([v]) => setLights(p => ({ ...p, led: { ...p.led, level: v, on: v > 0 } }))}
                        className="py-2"
                      />
                      {lights.led.on && (
                        <div className="flex gap-2 pt-2">
                          {['#3b82f6', '#ef4444', '#10b981', '#a855f7', '#f59e0b'].map(color => (
                            <button
                              key={color}
                              onClick={() => setLights(p => ({ ...p, led: { ...p.led, color } }))}
                              className={`w-6 h-6 rounded-full border-2 transition-transform hover:scale-110 ${lights.led.color === color ? 'border-white' : 'border-transparent'}`}
                              style={{ backgroundColor: color }}
                            />
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )}

              {activePanel === 'climate' && (
                <div className="flex flex-col items-center py-4 space-y-8">
                  <div className="flex gap-2 p-1 bg-black/40 rounded-full border border-white/5">
                    <button 
                      onClick={() => setClimate(p => ({ ...p, mode: 'cool' }))}
                      className={`px-4 py-1.5 rounded-full text-xs tracking-wider transition-all ${climate.mode === 'cool' ? 'bg-blue-500/20 text-blue-400 glow-blue' : 'text-white/40 hover:text-white/70'}`}
                    >
                      COOL
                    </button>
                    <button 
                      onClick={() => setClimate(p => ({ ...p, mode: 'auto' }))}
                      className={`px-4 py-1.5 rounded-full text-xs tracking-wider transition-all ${climate.mode === 'auto' ? 'bg-white/10 text-white' : 'text-white/40 hover:text-white/70'}`}
                    >
                      AUTO
                    </button>
                    <button 
                      onClick={() => setClimate(p => ({ ...p, mode: 'heat' }))}
                      className={`px-4 py-1.5 rounded-full text-xs tracking-wider transition-all ${climate.mode === 'heat' ? 'bg-amber-500/20 text-amber-400 glow-amber' : 'text-white/40 hover:text-white/70'}`}
                    >
                      HEAT
                    </button>
                  </div>

                  <div className="flex items-center justify-center gap-8">
                    <button 
                      onClick={() => setClimate(p => ({ ...p, setpoint: Math.max(16, p.setpoint - 0.5) }))}
                      className="p-3 rounded-full hover:bg-white/5 transition-colors text-white/50 hover:text-white"
                    >
                      <ChevronLeft size={24} />
                    </button>
                    
                    <div className="text-center">
                      <div className="text-6xl font-light tracking-tighter tabular-nums mb-1">
                        {climate.setpoint.toFixed(1)}°
                      </div>
                      <div className="text-sm font-['Inter'] text-white/40">
                        Current: {climate.temp.toFixed(1)}°C
                      </div>
                    </div>

                    <button 
                      onClick={() => setClimate(p => ({ ...p, setpoint: Math.min(30, p.setpoint + 0.5) }))}
                      className="p-3 rounded-full hover:bg-white/5 transition-colors text-white/50 hover:text-white"
                    >
                      <ChevronRight size={24} />
                    </button>
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
