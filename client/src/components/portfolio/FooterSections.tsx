import { motion } from "framer-motion";
import { ChevronRight } from "lucide-react";

export function TechStackSection() {
  const STACK = [
    "KNX", "ETS", "iRidium", "Home Assistant", "Wirenboard", "Control4", 
    "DALI", "Modbus", "MQTT", "Python", "JavaScript", "Linux", 
    "TCP/IP", "API", "Logic Machine", "AutoCAD", "Figma", "LUTRON", "IEC 62443"
  ];

  return (
    <section className="py-24 px-6 md:px-12 border-t border-white/5 overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-sm font-medium tracking-[0.2em] text-white/50 uppercase mb-12 text-center">
          Technology & Protocol Stack
        </h2>
        
        <div className="flex flex-wrap justify-center gap-3 md:gap-4 max-w-4xl mx-auto">
          {STACK.map((tech) => (
            <div 
              key={tech}
              className="px-4 py-2 rounded-md border border-white/10 bg-white/5 text-white/80 font-['Inter'] text-sm hover:bg-white/10 hover:border-white/30 transition-all cursor-default"
            >
              {tech}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ContactSection() {
  return (
    <section className="py-24 px-6 md:px-12 border-t border-white/10 bg-[#050508] relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,rgba(59,130,246,0.05)_0%,transparent_50%)] pointer-events-none" />
      
      <div className="max-w-5xl mx-auto text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass-panel rounded-[2.5rem] p-12 md:p-16 border border-white/10"
        >
          <h2 className="text-3xl md:text-5xl font-light mb-8 tracking-tight">Ready to automate your <span className="font-semibold italic">next project?</span></h2>
          
          <div className="flex flex-col md:flex-row items-center justify-center gap-6 mb-16">
            <a 
              href="mailto:abidathicham15@gmail.com"
              className="group flex items-center gap-3 px-10 py-5 bg-white text-black rounded-full font-semibold transition-all hover:pr-12 hover:shadow-[0_0_40px_rgba(255,255,255,0.2)]"
            >
              Start a Conversation
              <ChevronRight size={20} className="transition-transform group-hover:translate-x-1" />
            </a>
          </div>

          <div className="grid md:grid-cols-3 gap-12 text-left border-t border-white/5 pt-12">
            <div>
              <div className="text-[10px] text-white/30 uppercase tracking-[0.2em] mb-3">Email</div>
              <a href="mailto:abidathicham15@gmail.com" className="text-sm text-white/70 hover:text-white transition-colors font-['Inter']">abidathicham15@gmail.com</a>
            </div>
            <div>
              <div className="text-[10px] text-white/30 uppercase tracking-[0.2em] mb-3">Phone</div>
              <div className="text-sm text-white/70 font-['Inter']">+7 (921) 923-32-98</div>
            </div>
            <div>
              <div className="text-[10px] text-white/30 uppercase tracking-[0.2em] mb-3">Location</div>
              <div className="text-sm text-white/70 font-['Inter']">Saint Petersburg / Algiers</div>
            </div>
          </div>
        </motion.div>
        
        <div className="mt-20 flex flex-col md:flex-row justify-between items-center text-[10px] tracking-[0.3em] text-white/20 uppercase font-bold">
          <div>Engineering Excellence</div>
          <div className="mt-4 md:mt-0">© {new Date().getFullYear()} Hicham Abidat</div>
          <div className="mt-4 md:mt-0">Smart Systems Architect</div>
        </div>
      </div>
    </section>
  );
}
