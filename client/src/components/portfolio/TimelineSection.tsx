import { motion } from "framer-motion";

const PROJECTS = [
  {
    company: "SmartSpace",
    location: "Saint Petersburg",
    period: "Sept 2024 — Present",
    role: "Senior Smart Systems Engineer",
    highlights: [
      "Full technical ownership of intelligent building projects",
      "Programming 1,000+ KNX devices across a 4-floor commercial complex",
      "Designed unified DALI lighting, HVAC, security, and AV subsystems",
      "Created custom ETS automation tool reducing configuration time by 60%",
      "Engineered high-level architecture processing 150,000+ tags"
    ],
    current: true
  },
  {
    company: "Butler DC",
    location: "Saint Petersburg",
    period: "Apr 2024 — Jul 2024",
    role: "Integration Specialist",
    highlights: [
      "Engineered premium smart home solutions for high-end residential clients",
      "Implemented seamless Control4 to KNX bridging and integration",
      "Designed robust network infrastructure and complex multimedia systems"
    ]
  },
  {
    company: "Domus Sapiens LLC",
    location: "Saint Petersburg",
    period: "Sep 2023 — Apr 2024",
    role: "Automation Engineer",
    highlights: [
      "Led end-to-end smart home and security system installation",
      "Programmed core automation logic and customized user interfaces"
    ]
  },
  {
    company: "SONATRACH",
    location: "Algeria",
    period: "May 2019 — May 2023",
    role: "Industrial Systems Engineer",
    highlights: [
      "Maintained industrial low-voltage systems for critical oil & gas infrastructure",
      "Executed security and automation engineering for hazardous environments",
      "Ensured IEC 62443 compliance for industrial control systems"
    ]
  }
];

export function TimelineSection() {
  return (
    <section className="py-24 px-6 md:px-12 max-w-4xl mx-auto border-t border-white/5">
      <h2 className="text-sm font-medium tracking-[0.2em] text-white/50 uppercase mb-16 text-center">
        Professional Trajectory
      </h2>

      <div className="space-y-12">
        {PROJECTS.map((project, index) => (
          <motion.div 
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="relative pl-8 md:pl-0"
          >
            <div className="grid md:grid-cols-[1fr_3fr] gap-4 md:gap-8">
              {/* Timeline marker for mobile */}
              <div className="absolute left-0 top-2 bottom-0 w-px bg-white/10 md:hidden">
                <div className={`absolute top-0 left-[-4px] w-2 h-2 rounded-full ${project.current ? 'bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.5)]' : 'bg-white/30'}`} />
              </div>

              <div className="text-left md:text-right pt-1">
                <div className="text-xl font-medium text-white mb-1 flex md:justify-end items-center gap-3">
                  {project.company}
                  {project.current && (
                    <span className="md:hidden flex h-2 w-2 rounded-full bg-blue-500"></span>
                  )}
                </div>
                <div className="text-white/50 text-sm font-['Inter']">{project.period}</div>
                <div className="text-white/30 text-sm font-['Inter']">{project.location}</div>
              </div>
              
              <div className="relative md:pl-8 md:border-l border-white/10 pb-12 last:pb-0">
                {/* Timeline marker for desktop */}
                <div className={`hidden md:block absolute top-2 -left-[4.5px] w-2 h-2 rounded-full ${project.current ? 'bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.5)]' : 'bg-white/30'}`} />
                
                <h3 className="text-lg text-white/90 mb-4">{project.role}</h3>
                <ul className="space-y-3">
                  {project.highlights.map((highlight, i) => (
                    <li key={i} className="text-white/60 font-['Inter'] text-sm leading-relaxed flex items-start gap-3">
                      <span className="mt-2 w-1 h-1 rounded-full bg-white/20 shrink-0" />
                      {highlight}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
