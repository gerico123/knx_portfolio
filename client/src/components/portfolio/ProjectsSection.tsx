import { motion } from "framer-motion";
import { ExternalLink, Layers, Cpu, Globe, Zap, Shield, Layout } from "lucide-react";

const projects = [
  {
    title: "Luxury Villa KNX Integration",
    category: "Residential Automation",
    description: "Full-scale home automation featuring climate control, lighting scenes, and security integration for a 12,000 sq. ft. villa.",
    image: "https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&q=80&w=800",
    icon: <Layout className="w-5 h-5" />,
    tags: ["KNX", "DALI", "Crestron"]
  },
  {
    title: "Smart Office Complex",
    category: "Commercial Systems",
    description: "Energy-efficient lighting and HVAC management system for a multi-story office building reducing energy costs by 35%.",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=800",
    icon: <Cpu className="w-5 h-5" />,
    tags: ["BACnet", "Energy Management"]
  },
  {
    title: "Industrial Control Center",
    category: "Industrial Systems",
    description: "Centralized monitoring and control system for a manufacturing facility with real-time telemetry and fault detection.",
    image: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&q=80&w=800",
    icon: <Zap className="w-5 h-5" />,
    tags: ["SCADA", "PLC", "Modbus"]
  },
  {
    title: "Smart Space Algiers HQ",
    category: "Showroom Design",
    description: "Concept and implementation of an immersive smart home showroom demonstrating high-end automation possibilities.",
    image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&q=80&w=800",
    icon: <Layers className="w-5 h-5" />,
    tags: ["Design", "Integration"]
  },
  {
    title: "Hospital IoT Network",
    category: "Healthcare Infrastructure",
    description: "Secure, high-availability sensor network for patient monitoring and asset tracking in a private surgical clinic.",
    image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=800",
    icon: <Shield className="w-5 h-5" />,
    tags: ["IoT", "Cybersecurity"]
  },
  {
    title: "Hotel Room Management",
    category: "Hospitality Systems",
    description: "Guest room management system (GRMS) for a 5-star hotel, integrating booking systems with room automation.",
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=800",
    icon: <Globe className="w-5 h-5" />,
    tags: ["GRMS", "Hospitality"]
  }
];

export function ProjectsSection() {
  return (
    <section className="py-24 px-6 md:px-12 max-w-7xl mx-auto">
      <div className="mb-16">
        <h2 className="text-sm font-medium tracking-[0.2em] text-white/50 uppercase mb-4">
          Featured Works
        </h2>
        <h3 className="text-4xl font-light tracking-tight">Recent <span className="font-semibold italic">Projects.</span></h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1, duration: 0.5 }}
            className="group relative"
          >
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-white/5 border border-white/10 transition-all duration-500 group-hover:border-white/20">
              <img 
                src={project.image} 
                alt={project.title}
                className="w-full h-full object-cover opacity-60 transition-transform duration-700 group-hover:scale-110 group-hover:opacity-40"
              />
              
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent p-8 flex flex-col justify-end">
                <div className="flex items-center gap-2 text-white/40 mb-3">
                  {project.icon}
                  <span className="text-xs font-medium tracking-wider uppercase">{project.category}</span>
                </div>
                
                <h4 className="text-2xl font-semibold mb-3 transition-colors group-hover:text-white">
                  {project.title}
                </h4>
                
                <p className="text-sm text-white/60 font-['Inter'] leading-relaxed mb-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, i) => (
                    <span key={i} className="text-[10px] px-2 py-1 rounded-full bg-white/5 border border-white/10 text-white/50">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
