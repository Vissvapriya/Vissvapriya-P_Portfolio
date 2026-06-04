import { Mail, Code2, ChevronDown, Download, MapPin } from "lucide-react";
import { data } from "../data";

function GithubIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
    </svg>
  );
}

function LinkedinIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

export { GithubIcon, LinkedinIcon };

export default function Hero() {
  return (
    <section className="min-h-screen bg-white flex flex-col justify-center relative overflow-hidden pt-20">
      {/* Decorative blobs */}
      <div className="absolute -top-32 -right-32 w-[500px] h-[500px] bg-indigo-100 animate-blob opacity-60 pointer-events-none" />
      <div className="absolute -bottom-32 -left-32 w-[400px] h-[400px] bg-cyan-100 animate-blob opacity-50 pointer-events-none" style={{ animationDelay: "3s" }} />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-violet-50 rounded-full opacity-40 pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 py-16 relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">

          {/* Left — text */}
          <div className="animate-fadeInUp">
            <div className="inline-flex items-center gap-2 bg-indigo-50 border border-indigo-100 text-indigo-600 text-xs font-semibold px-4 py-1.5 rounded-full mb-5">
              <span className="w-2 h-2 bg-indigo-500 rounded-full animate-pulse" />
              Open to Opportunities
            </div>

            <h1 className="text-5xl md:text-6xl font-black text-slate-900 leading-tight mb-3">
              Hi, I'm <br />
              <span className="gradient-text">{data.name}</span>
            </h1>

            <p className="text-slate-500 text-lg leading-relaxed mb-3 max-w-lg">
              Full Stack Developer & AI Enthusiast crafting scalable web apps and intelligent systems.
            </p>

            <div className="flex items-center gap-1.5 text-slate-400 text-sm mb-8">
              <MapPin size={14} className="text-indigo-400" />
              {data.location}
            </div>

            <div className="flex flex-wrap gap-3 mb-10">
              <a href={`mailto:${data.email}`}
                className="shimmer-btn text-white px-7 py-3 rounded-full text-sm font-bold transition-all duration-300 hover:shadow-xl hover:shadow-indigo-200 flex items-center gap-2">
                <Mail size={15} /> Hire Me
              </a>
              <a href={data.resumeFile} download
                className="flex items-center gap-2 border-2 border-indigo-200 hover:border-indigo-500 text-indigo-600 hover:text-indigo-700 px-7 py-3 rounded-full text-sm font-bold transition-all duration-300 hover:bg-indigo-50">
                <Download size={15} /> Download CV
              </a>
            </div>

            {/* Social icons */}
            <div className="flex gap-3">
              {[
                { icon: GithubIcon,  href: data.github,   tip: "GitHub"   },
                { icon: LinkedinIcon,href: data.linkedin, tip: "LinkedIn" },
              ].map(({ icon: Icon, href, tip }) => (
                <a key={tip} href={href} target="_blank" rel="noreferrer"
                  className="w-10 h-10 rounded-full border border-slate-200 hover:border-indigo-400 hover:bg-indigo-50 flex items-center justify-center text-slate-500 hover:text-indigo-600 transition-all duration-300">
                  <Icon size={17} />
                </a>
              ))}
              <a href={data.leetcode} target="_blank" rel="noreferrer"
                className="w-10 h-10 rounded-full border border-slate-200 hover:border-orange-400 hover:bg-orange-50 flex items-center justify-center text-slate-500 hover:text-orange-500 transition-all duration-300">
                <Code2 size={17} />
              </a>
            </div>
          </div>

          {/* Right — avatar + stats */}
          <div className="flex flex-col items-center gap-8 animate-fadeInUp" style={{ animationDelay: "0.2s" }}>
            {/* Avatar */}
            <div className="relative animate-float">
              <div className="w-56 h-56 rounded-3xl bg-gradient-to-br from-indigo-500 via-violet-500 to-cyan-500 flex items-center justify-center text-white text-6xl font-black shadow-2xl shadow-indigo-200 rotate-3">
                VP
              </div>
              <div className="absolute -bottom-4 -right-4 bg-white rounded-2xl shadow-lg px-4 py-2 flex items-center gap-2 border border-slate-100">
                <span className="text-green-500 text-lg">●</span>
                <span className="text-slate-700 text-sm font-semibold">Available</span>
              </div>
            </div>

            {/* Stats grid */}
            <div className="grid grid-cols-2 gap-3 w-full max-w-xs">
              {data.stats.map((s) => (
                <div key={s.label} className="bg-gradient-to-br from-slate-50 to-indigo-50 border border-indigo-100 rounded-2xl p-4 text-center card-hover">
                  <div className="text-2xl mb-1">{s.icon}</div>
                  <div className="text-2xl font-black gradient-text">{s.value}</div>
                  <div className="text-slate-500 text-xs mt-0.5">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Scroll cue */}
      <button onClick={() => document.getElementById("about")?.scrollIntoView({ behavior: "smooth" })}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-slate-300 hover:text-indigo-400 transition-colors animate-bounce">
        <ChevronDown size={28} />
      </button>
    </section>
  );
}
