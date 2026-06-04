import { SectionTitle } from "./About";
import { data } from "../data";

export default function Achievements() {
  return (
    <section id="achievements" className="py-24 section-white px-6">
      <div className="max-w-4xl mx-auto">
        <SectionTitle title="Achievements" subtitle="Recognition" />
        <div className="grid md:grid-cols-3 gap-6">
          {data.achievements.map((a, i) => (
            <div key={i} className="bg-gradient-to-br from-amber-50 to-orange-50 border border-amber-100 rounded-3xl p-7 text-center card-hover relative overflow-hidden">
              {/* Decorative circle */}
              <div className="absolute -top-8 -right-8 w-24 h-24 bg-amber-100/60 rounded-full" />
              <div className="relative z-10">
                <div className="text-5xl mb-4">{a.badge}</div>
                <span className="bg-amber-100 text-amber-700 text-xs font-bold px-3 py-1 rounded-full border border-amber-200 mb-3 inline-block">
                  {a.level} · {a.year}
                </span>
                <h3 className="text-slate-900 font-black text-base mb-2">{a.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">{a.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
