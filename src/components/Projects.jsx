import { GitFork, Zap } from "lucide-react";
import { SectionTitle } from "./About";
import { data } from "../data";

export default function Projects() {
  return (
    <section id="projects" className="py-24 section-alt px-6">
      <div className="max-w-6xl mx-auto">
        <SectionTitle title="Featured Projects" subtitle="What I've Built" />
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {data.projects.map((p, i) => (
            <div key={i} className="bg-white border border-slate-100 rounded-3xl p-6 flex flex-col shadow-sm card-hover group">
              {/* Top row */}
              <div className="flex justify-between items-start mb-4">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-indigo-100 to-cyan-100 flex items-center justify-center text-2xl shadow-sm">
                  {p.emoji}
                </div>
                <a href={p.github} target="_blank" rel="noreferrer"
                  className="text-slate-300 hover:text-indigo-500 transition-colors">
                  <GitFork size={17} />
                </a>
              </div>

              <h3 className="text-slate-900 font-black text-base leading-snug mb-2">{p.title}</h3>
              <p className="text-slate-500 text-sm leading-relaxed mb-4 flex-1">{p.desc}</p>

              {/* Features */}
              <ul className="space-y-1.5 mb-4">
                {p.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-slate-500 text-xs">
                    <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 flex-shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>

              {/* Highlight */}
              <div className="flex items-start gap-2 bg-indigo-50 border border-indigo-100 rounded-xl p-3 mb-4">
                <Zap size={13} className="text-indigo-500 mt-0.5 flex-shrink-0" />
                <p className="text-indigo-700 text-xs font-medium leading-relaxed">{p.highlight}</p>
              </div>

              {/* Stack */}
              <div className="flex flex-wrap gap-1.5 mt-auto">
                {p.stack.map((s) => (
                  <span key={s} className="bg-slate-50 text-slate-600 border border-slate-200 text-xs px-2.5 py-0.5 rounded-full font-medium">
                    {s}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
