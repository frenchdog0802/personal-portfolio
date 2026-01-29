import React, { useState, useEffect } from 'react';
import {
  Github, Linkedin, Mail, FileText,
  Terminal, Database, Cpu, Globe,
  Code, Server, BookOpen, ChevronRight, ExternalLink
} from 'lucide-react';

// --- DATA STRUCTURES ---

interface Project {
  title: string;
  role: string;
  tech: string[];
  description: string;
  impact: string; // "What you built / solved"
  links: { demo?: string; repo?: string };
}

interface ExperienceItem {
  role: string;
  company: string;
  duration: string;
  points: string[];
}

interface BlogPost {
  title: string;
  date: string;
  readTime: string;
  category: string;
}

export const App: React.FC = () => {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setTimeout(() => setLoaded(true), 100);
  }, []);

  // --- CONTENT CONFIGURATION ---

  const skills = {
    languages: ["Java", "JavaScript", "Python", "SQL"],
    backend: ["Spring Boot", "Node.js", "Express", "REST APIs"],
    database: ["PostgreSQL", "MongoDB", "MySQL"],
    tools: ["Git", "Docker", "Postman", "Linux"],
    concepts: ["DSA", "System Design", "OOP", "Auth (JWT/OAuth)"]
  };

  const projects: Project[] = [
    {
      title: "Pantry Planner App",
      role: "Full Stack Engineer",
      tech: ["Spring Boot", "React", "PostgreSQL"],
      description: "A complete inventory management system for household nutrition.",
      impact: "Designed a REST API with role-based auth (Admin/User) to handle secure data access.",
      links: { repo: "#", demo: "#" }
    },
    {
      title: "Algorithmic Problem Solver",
      role: "Backend Logic",
      tech: ["Java", "JUnit", "Data Structures"],
      description: "A centralized repository of optimized solutions for complex LeetCode problems.",
      impact: "Implemented efficient algorithms using Sliding Window and DFS patterns to optimize runtime.",
      links: { repo: "#" }
    }
  ];

  const experience: ExperienceItem[] = [
    {
      role: "Software Engineering Student",
      company: "Centennial College",
      duration: "2024 - Present",
      points: [
        "Specializing in Java backend development and cloud architecture.",
        "Led a group of 4 to build a final project application using Spring Boot."
      ]
    },
    // Add your internships or past jobs here
  ];

  const blogPosts: BlogPost[] = [
    { title: "How I approach Backend Interview Problems", date: "Jan 20, 2026", readTime: "5 min", category: "Interview Prep" },
    { title: "Understanding JWT Authentication Flow", date: "Dec 15, 2025", readTime: "8 min", category: "Security" },
    { title: "My Favorite LeetCode Patterns", date: "Nov 28, 2025", readTime: "4 min", category: "Algorithms" }
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-300 font-mono relative overflow-x-hidden selection:bg-cyan-900 selection:text-white pb-20">

      {/* --- FX LAYERS --- */}
      <div className="fixed inset-0 cyber-grid z-0 pointer-events-none opacity-40"></div>
      <div className="fixed inset-0 scanline z-50 opacity-10 pointer-events-none"></div>

      <div className={`relative z-10 transition-opacity duration-1000 ${loaded ? 'opacity-100' : 'opacity-0'}`}>

        {/* --- NAV / HUD --- */}
        <header className="fixed top-0 w-full border-b border-cyan-900/30 bg-slate-950/90 backdrop-blur-md z-40">
          <div className="max-w-5xl mx-auto py-3 px-6 flex justify-between items-center">
            <div className="text-cyan-400 font-bold tracking-widest text-sm flex items-center gap-2">
              <Terminal size={16} /> ALBERT_DEV
            </div>
            <nav className="hidden md:flex gap-6 text-xs text-slate-500">
              {["ABOUT", "SKILLS", "PROJECTS", "EXP", "CONTACT"].map((item) => (
                <a key={item} href={`#${item.toLowerCase()}`} className="hover:text-cyan-400 transition-colors">
                  {item}
                </a>
              ))}
            </nav>
          </div>
        </header>

        <main className="max-w-4xl mx-auto px-6 pt-32 space-y-32">

          {/* 1. HERO SECTION */}
          <section className="min-h-[60vh] flex flex-col justify-center">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 border border-cyan-500/30 text-cyan-400 text-xs rounded bg-cyan-950/20">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
                </span>
                OPEN TO WORK
              </div>

              <h1 className="text-5xl md:text-7xl font-bold text-white tracking-tight">
                Albert <span className="text-slate-600">(odindog)</span>
              </h1>
              <h2 className="text-2xl md:text-3xl text-cyan-400 font-medium">
                Backend-Focused Software Engineer
              </h2>
              <p className="text-xl text-slate-400 max-w-2xl leading-relaxed">
                I build scalable APIs, clean backend systems, and solve complex data problems.
              </p>

              <div className="flex gap-4 pt-4">
                <a href="#projects" className="px-6 py-3 bg-cyan-600 hover:bg-cyan-500 text-white font-bold rounded flex items-center gap-2 transition-all">
                  <Code size={18} /> View Projects
                </a>
                <a href="#contact" className="px-6 py-3 border border-slate-700 hover:border-cyan-500 text-slate-300 hover:text-cyan-400 rounded flex items-center gap-2 transition-all">
                  <Mail size={18} /> Contact Me
                </a>
              </div>
            </div>
          </section>

          {/* 2. ABOUT ME */}
          <section id="about" className="grid md:grid-cols-3 gap-12 border-t border-slate-800 pt-16">
            <div className="md:col-span-1">
              <h3 className="text-2xl font-bold text-white flex items-center gap-2">
                <span className="text-cyan-500">01.</span> ABOUT
              </h3>
            </div>
            <div className="md:col-span-2 space-y-6 text-slate-400 leading-relaxed">
              <p>
                I am a software engineer with a strong focus on backend architecture.
                I enjoy digging into system design and solving algorithmic challenges that require efficiency and optimization.
              </p>
              <p>
                My experience covers building RESTful APIs, designing database schemas, and implementing secure authentication systems.
                Currently, I am preparing for mid-level backend roles where I can contribute to scalable infrastructure.
              </p>
            </div>
          </section>

          {/* 3. SKILLS / TECH STACK */}
          <section id="skills" className="grid md:grid-cols-3 gap-12 border-t border-slate-800 pt-16">
            <div className="md:col-span-1">
              <h3 className="text-2xl font-bold text-white flex items-center gap-2">
                <span className="text-cyan-500">02.</span> TECH STACK
              </h3>
            </div>
            <div className="md:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-8">
              {Object.entries(skills).map(([category, items]) => (
                <div key={category}>
                  <h4 className="text-sm font-bold text-cyan-400 uppercase tracking-wider mb-3">{category}</h4>
                  <div className="flex flex-wrap gap-2">
                    {items.map(skill => (
                      <span key={skill} className="px-3 py-1 bg-slate-900 border border-slate-700 rounded text-sm hover:border-cyan-500/50 transition-colors cursor-default">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* 4. PROJECTS */}
          <section id="projects" className="grid md:grid-cols-3 gap-12 border-t border-slate-800 pt-16">
            <div className="md:col-span-1">
              <h3 className="text-2xl font-bold text-white flex items-center gap-2">
                <span className="text-cyan-500">03.</span> PROJECTS
              </h3>
            </div>
            <div className="md:col-span-2 space-y-12">
              {projects.map((project, idx) => (
                <div key={idx} className="group relative bg-slate-900/40 p-6 rounded-lg border border-slate-800 hover:border-cyan-500/30 transition-all">
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="text-xl font-bold text-white group-hover:text-cyan-400 transition-colors">
                      {project.title}
                    </h4>
                    <div className="flex gap-3">
                      <a href={project.links.repo} className="text-slate-500 hover:text-cyan-400"><Github size={20} /></a>
                      {project.links.demo && <a href={project.links.demo} className="text-slate-500 hover:text-cyan-400"><ExternalLink size={20} /></a>}
                    </div>
                  </div>
                  <p className="text-xs text-cyan-600 font-mono mb-4">{project.role}</p>

                  <p className="text-slate-400 mb-4">{project.description}</p>

                  <div className="bg-slate-950/50 p-3 rounded border-l-2 border-purple-500 mb-4">
                    <p className="text-sm text-slate-300 italic">"{project.impact}"</p>
                  </div>

                  <div className="flex flex-wrap gap-2 mt-4">
                    {project.tech.map(t => (
                      <span key={t} className="text-xs text-slate-500 font-mono">#{t}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* 5. EXPERIENCE */}
          <section id="exp" className="grid md:grid-cols-3 gap-12 border-t border-slate-800 pt-16">
            <div className="md:col-span-1">
              <h3 className="text-2xl font-bold text-white flex items-center gap-2">
                <span className="text-cyan-500">04.</span> EXPERIENCE
              </h3>
            </div>
            <div className="md:col-span-2 space-y-8">
              {experience.map((exp, idx) => (
                <div key={idx} className="relative pl-6 border-l border-slate-800">
                  <div className="absolute -left-[5px] top-2 w-2.5 h-2.5 rounded-full bg-cyan-900 border border-cyan-500"></div>
                  <h4 className="text-lg font-bold text-white">{exp.role}</h4>
                  <div className="flex justify-between items-center text-sm text-cyan-600 mb-2">
                    <span>@ {exp.company}</span>
                    <span className="font-mono">{exp.duration}</span>
                  </div>
                  <ul className="list-disc list-inside space-y-1 text-slate-400">
                    {exp.points.map((point, i) => (
                      <li key={i}>{point}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* 6. PROBLEM SOLVING / ALGORITHMS */}
          <section className="grid md:grid-cols-3 gap-12 border-t border-slate-800 pt-16">
            <div className="md:col-span-1">
              <h3 className="text-2xl font-bold text-white flex items-center gap-2">
                <span className="text-cyan-500">05.</span> PROBLEM SOLVING
              </h3>
            </div>
            <div className="md:col-span-2">
              <div className="bg-slate-900 border border-slate-800 p-6 rounded-lg flex flex-col md:flex-row justify-between items-center gap-6">
                <div className="space-y-2">
                  <h4 className="text-lg font-bold text-white">Algorithm Stats</h4>
                  <p className="text-slate-400 text-sm">Consistent practice on LeetCode focusing on backend efficiency.</p>
                  <div className="flex gap-2 pt-2">
                    <span className="px-2 py-1 bg-green-900/30 text-green-400 text-xs rounded border border-green-800">Easy: 50+</span>
                    <span className="px-2 py-1 bg-yellow-900/30 text-yellow-400 text-xs rounded border border-yellow-800">Med: 30+</span>
                  </div>
                </div>
                <div className="w-full md:w-auto">
                  <h5 className="text-xs text-slate-500 uppercase mb-2">Favorite Patterns</h5>
                  <div className="grid grid-cols-2 gap-2">
                    {["Sliding Window", "DFS / BFS", "Two Pointers", "HashMap"].map(p => (
                      <div key={p} className="flex items-center gap-2 text-sm text-cyan-300">
                        <ChevronRight size={12} /> {p}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 7. BLOG / NOTES */}
          <section className="grid md:grid-cols-3 gap-12 border-t border-slate-800 pt-16">
            <div className="md:col-span-1">
              <h3 className="text-2xl font-bold text-white flex items-center gap-2">
                <span className="text-cyan-500">06.</span> NOTES
              </h3>
            </div>
            <div className="md:col-span-2 grid gap-4">
              {blogPosts.map((post, idx) => (
                <a key={idx} href="#" className="flex justify-between items-center p-4 bg-slate-900/30 border border-slate-800 hover:border-cyan-500/50 hover:bg-slate-800/50 transition-all rounded group">
                  <div>
                    <h4 className="font-bold text-slate-200 group-hover:text-cyan-400 transition-colors">{post.title}</h4>
                    <span className="text-xs text-slate-500">{post.category}</span>
                  </div>
                  <div className="text-right">
                    <div className="text-xs text-slate-500 mb-1">{post.date}</div>
                    <div className="text-xs text-slate-600 font-mono">{post.readTime}</div>
                  </div>
                </a>
              ))}
            </div>
          </section>

          {/* 8. CONTACT */}
          <section id="contact" className="border-t border-slate-800 pt-16 pb-32 text-center">
            <h3 className="text-3xl font-bold text-white mb-6">Ready to Connect?</h3>
            <p className="text-slate-400 mb-8 max-w-xl mx-auto">
              I am currently looking for new opportunities in backend development.
              Whether you have a question or just want to say hi, my inbox is always open.
            </p>

            <div className="flex justify-center gap-6">
              <a href="mailto:your.email@example.com" className="flex items-center gap-2 text-slate-300 hover:text-cyan-400 transition-colors">
                <Mail size={20} /> Email
              </a>
              <a href="#" className="flex items-center gap-2 text-slate-300 hover:text-cyan-400 transition-colors">
                <Linkedin size={20} /> LinkedIn
              </a>
              <a href="#" className="flex items-center gap-2 text-slate-300 hover:text-cyan-400 transition-colors">
                <Github size={20} /> GitHub
              </a>
              <a href="#" className="flex items-center gap-2 text-slate-300 hover:text-cyan-400 transition-colors">
                <FileText size={20} /> Resume
              </a>
            </div>

            <footer className="mt-20 text-xs text-slate-700">
              <p>DESIGNED & BUILT BY ALBERT (ODINDOG)</p>
            </footer>
          </section>

        </main>
      </div>
    </div>
  );
};

export default App;