import { Award } from "lucide-react";
import { SectionTitle } from "./About";
import { data } from "../data";

const colorMap = {
  indigo:  "bg-indigo-50 border-indigo-200 text-indigo-600",
  cyan:    "bg-cyan-50 border-cyan-200 text-cyan-600",
  violet:  "bg-violet-50 border-violet-200 text-violet-600",
  emerald: "bg-emerald-50 border-emerald-200 text-emerald-600",
  amber:   "bg-amber-50 border-amber-200 text-amber-600",
};

export default function Certifications() {
  return (
    <section id="certifications" className="py-24 section-alt px-6">
      <div className="max-w-4xl mx-auto">
        <SectionTitle title="Certifications" subtitle="Credentials" />
        <div className="space-y-4">
          {data.certifications.map((c, i) => (
            <div key={i} className="bg-white border border-slate-100 rounded-2xl p-5 flex items-center gap-5 shadow-sm card-hover">
              <div className={`w-12 h-12 rounded-xl border flex items-center justify-center flex-shrink-0 ${colorMap[c.color]}`}>
                <Award size={20} />
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="text-slate-900 font-bold text-sm">{c.title}</h4>
                <p className="text-slate-400 text-xs mt-0.5">{c.issuer}</p>
              </div>
              <span className={`text-xs font-bold px-3 py-1 rounded-full border flex-shrink-0 ${colorMap[c.color]}`}>
                {c.year}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
