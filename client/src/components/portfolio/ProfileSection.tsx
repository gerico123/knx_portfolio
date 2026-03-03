import { motion } from "framer-motion";
import userPhoto from "@assets/photo_5222280525559566771_y_(1)_1772447465837.jpg";

export function ProfileSection() {
  return (
    <section className="py-24 px-6 md:px-12 max-w-7xl mx-auto border-t border-white/10">
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
        className="grid lg:grid-cols-12 gap-12 lg:gap-24 items-center"
      >
        <div className="lg:col-span-4 relative group">
          <div className="absolute -inset-4 bg-white/5 rounded-3xl blur-2xl group-hover:bg-white/10 transition-colors duration-500" />
          <div className="relative aspect-[4/5] rounded-2xl overflow-hidden border border-white/10 grayscale hover:grayscale-0 transition-all duration-700 shadow-2xl">
            <img 
              src={userPhoto} 
              alt="Hicham Abidat" 
              className="w-full h-full object-cover scale-110 group-hover:scale-100 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          </div>
        </div>
        
        <div className="lg:col-span-8">
          <h2 className="text-sm font-medium tracking-[0.2em] text-white/50 uppercase mb-4">
            Profile Overview
          </h2>
          <div className="h-1 w-12 bg-white/20 mb-8" />
          
          <blockquote className="text-2xl md:text-4xl font-light leading-tight tracking-tight text-white/90 mb-8">
            "Senior Smart Systems Engineer with 7+ years delivering residential, commercial, and industrial automation projects. Specialized in <span className="text-white font-semibold italic">KNX architecture</span> and programming."
          </blockquote>
          
          <div className="grid md:grid-cols-2 gap-8 text-white/60 font-['Inter'] text-sm md:text-base leading-relaxed">
            <p>
              My expertise lies in translating complex architectural requirements into robust, high-performance automation systems. From luxury villas to industrial control centers, I focus on scalability and reliability.
            </p>
            <p>
              I bridge the gap between advanced hardware protocols and intuitive user experiences, ensuring every system I engineer is not just functional, but seamless to live with.
            </p>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
