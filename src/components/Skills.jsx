import { SectionTitle } from "./About";
import { data } from "../data";

const palette = {
  indigo:  { card: "from-indigo-50 to-indigo-100/40 border-indigo-200",  badge: "bg-indigo-100 text-indigo-700 border-indigo-200",  dot: "bg-indigo-500"  },
  cyan:    { card: "from-cyan-50 to-cyan-100/40 border-cyan-200",        badge: "bg-cyan-100 text-cyan-700 border-cyan-200",          dot: "bg-cyan-500"    },
  violet:  { card: "from-violet-50 to-violet-100/40 border-violet-200",  badge: "bg-violet-100 text-violet-700 border-violet-200",    dot: "bg-violet-500"  },
  emerald: { card: "from-emerald-50 to-emerald-100/40 border-emerald-200",badge:"bg-emerald-100 text-emerald-700 border-emerald-200", dot: "bg-emerald-500" },
  amber:   { card: "from-amber-50 to-amber-100/40 border-amber-200",     badge: "bg-amber-100 text-amber-700 border-amber-200",       dot: "bg-amber-500"   },
  rose:    { card: "from-rose-50 to-rose-100/40 border-rose-200",        badge: "bg-rose-100 text-rose-700 border-rose-200",          dot: "bg-rose-500"    },
};

const icons = {
  "Languages":       "⌨️",
  "Frontend":        "🎨",
  "Backend":         "⚙️",
  "Databases":       "🗄️",
  "Tools":           "🛠️",
  "CS Fundamentals": "📐",
};

export default function Skills() {
  return (
    <section id="skills" className="py-24 section-alt px-6">
      <div className="max-w-6xl mx-auto">
        <SectionTitle title="Technical Skills" subtitle="What I Know" />
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {Object.entries(data.skills).map(([cat, { items, color }]) => {
            const p = palette[color];
            return (
              <div key={cat} className={`bg-gradient-to-br ${p.card} border rounded-2xl p-6 card-hover`}>
                <div className="flex items-center gap-2 mb-4">
                  <span className="text-xl">{icons[cat]}</span>
                  <h3 className="text-slate-800 font-bold text-sm uppercase tracking-wider">{cat}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {items.map((skill) => (
                    <span key={skill} className={`${p.badge} border text-xs font-semibold px-3 py-1 rounded-full`}>
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
