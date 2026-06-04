import { Briefcase, CheckCircle2 } from "lucide-react";
import { SectionTitle } from "./About";
import { data } from "../data";

export default function Experience() {
  return (
    <section id="experience" className="py-24 section-white px-6">
      <div className="max-w-4xl mx-auto">
        <SectionTitle title="Experience" subtitle="My Journey" />

        {/* Experience timeline */}
        {data.experience.map((exp, i) => (
          <div key={i} className="relative pl-10 border-l-2 border-indigo-100 mb-14">
            <div className="absolute -left-[17px] top-0 w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500 to-cyan-500 flex items-center justify-center shadow-lg shadow-indigo-200">
              <Briefcase size={14} className="text-white" />
            </div>

            <div className="bg-white border border-slate-100 rounded-3xl p-8 shadow-sm card-hover">
              {/* Header */}
              <div className="flex flex-wrap justify-between items-start gap-3 mb-5">
                <div>
                  <h3 className="text-slate-900 text-xl font-black">{exp.role}</h3>
                  <p className="gradient-text font-bold text-base mt-0.5">{exp.company}</p>
                </div>
                <div className="text-right flex-shrink-0">
                  <span className="bg-indigo-50 text-indigo-600 border border-indigo-100 text-xs font-bold px-4 py-1.5 rounded-full">
                    {exp.period}
                  </span>
                  <p className="text-slate-400 text-xs mt-1.5">{exp.type}</p>
                </div>
              </div>

              {/* Bullet points */}
              <ul className="space-y-2.5 mb-6">
                {exp.points.map((pt, j) => (
                  <li key={j} className="flex items-start gap-2.5 text-slate-600 text-sm leading-relaxed">
                    <CheckCircle2 size={15} className="text-indigo-400 mt-0.5 flex-shrink-0" />
                    {pt}
                  </li>
                ))}
              </ul>

              {/* Skill chips */}
              <div className="flex flex-wrap gap-2">
                {exp.skills.map((s) => (
                  <span key={s} className="bg-slate-50 text-slate-600 text-xs font-medium px-3 py-1 rounded-full border border-slate-200">
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}

        {/* Leadership */}
        <h3 className="text-slate-900 font-black text-xl mb-6 flex items-center gap-2">
          <span className="w-1 h-6 bg-gradient-to-b from-indigo-500 to-cyan-500 rounded-full" />
          Leadership & Activities
        </h3>
        <div className="grid md:grid-cols-2 gap-5">
          {data.leadership.map((l, i) => (
            <div key={i} className="bg-gradient-to-br from-slate-50 to-indigo-50 border border-indigo-100 rounded-2xl p-6 card-hover">
              <div className="text-3xl mb-3">{l.icon}</div>
              <h4 className="text-slate-900 font-bold text-sm mb-1">{l.role}</h4>
              <p className="text-indigo-500 text-xs font-semibold mb-3">{l.org}</p>
              <p className="text-slate-500 text-sm leading-relaxed">{l.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
