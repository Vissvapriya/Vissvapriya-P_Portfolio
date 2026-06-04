import { GraduationCap, Sparkles } from "lucide-react";
import { data } from "../data";

export function SectionTitle({ title, subtitle }) {
  return (
    <div className="text-center mb-14">
      <p className="text-indigo-500 text-xs font-bold uppercase tracking-widest mb-2">{subtitle || "—"}</p>
      <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900">{title}</h2>
      <div className="w-14 h-1 bg-gradient-to-r from-indigo-500 to-cyan-500 mx-auto rounded-full mt-4" />
    </div>
  );
}

export default function About() {
  return (
    <section id="about" className="py-24 section-white px-6">
      <div className="max-w-6xl mx-auto">
        <SectionTitle title="About Me" subtitle="Who I Am" />

        <div className="grid md:grid-cols-5 gap-10 items-start">
          {/* Bio — 3 cols */}
          <div className="md:col-span-3">
            {data.about.split("\n\n").map((para, i) => (
              <p key={i} className="text-slate-600 text-base leading-relaxed mb-4">{para}</p>
            ))}

            {/* Interests */}
            <div className="mt-6 bg-gradient-to-br from-indigo-50 to-violet-50 border border-indigo-100 rounded-2xl p-6">
              <div className="flex items-center gap-2 mb-4">
                <Sparkles size={17} className="text-indigo-500" />
                <h3 className="text-slate-800 font-bold text-sm uppercase tracking-wide">Areas of Interest</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {data.interests.map((item) => (
                  <span key={item} className="bg-white border border-indigo-100 text-indigo-700 text-xs font-medium px-3 py-1.5 rounded-full shadow-sm">
                    {item}
                  </span>
                ))}
              </div>
            </div>

            {/* Career objective */}
            <div className="mt-5 bg-slate-50 border-l-4 border-indigo-400 rounded-r-2xl p-5">
              <p className="text-slate-500 text-sm italic leading-relaxed">"{data.objective}"</p>
            </div>
          </div>

          {/* Education — 2 cols */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-5">
              <GraduationCap size={19} className="text-indigo-500" />
              <h3 className="text-slate-800 font-bold text-base">Education</h3>
            </div>
            <div className="relative pl-5 border-l-2 border-indigo-100 space-y-6">
              {data.education.map((edu, i) => (
                <div key={i} className="relative">
                  <div className="timeline-dot absolute -left-[22px] top-1" />
                  <div className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm card-hover">
                    <div className="flex justify-between items-start gap-2 flex-wrap mb-1">
                      <h4 className="text-slate-900 font-bold text-sm leading-snug">{edu.school}</h4>
                      <span className="text-cyan-600 font-black text-sm flex-shrink-0">{edu.score}</span>
                    </div>
                    <p className="text-indigo-500 text-xs font-semibold mb-1">{edu.degree}</p>
                    <p className="text-slate-400 text-xs mb-2">{edu.period}</p>
                    <p className="text-slate-500 text-xs leading-relaxed">{edu.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
