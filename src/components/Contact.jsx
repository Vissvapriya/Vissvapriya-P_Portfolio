import { Mail, Phone, Code2, Download, MapPin } from "lucide-react";
import { SectionTitle } from "./About";
import { GithubIcon, LinkedinIcon } from "./Hero";
import { data } from "../data";

export default function Contact() {
  return (
    <section id="contact" className="py-24 section-white px-6">
      <div className="max-w-3xl mx-auto">
        <SectionTitle title="Get In Touch" subtitle="Contact" />

        {/* CTA banner */}
        <div className="bg-gradient-to-r from-indigo-600 via-violet-600 to-cyan-600 rounded-3xl p-8 text-center mb-10 relative overflow-hidden">
          <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_30%_50%,white,transparent_60%)]" />
          <div className="relative z-10">
            <p className="text-white/80 text-sm font-medium mb-1">Ready to collaborate?</p>
            <h3 className="text-white text-2xl font-black mb-4">Let's build something amazing together</h3>
            <div className="flex flex-wrap gap-3 justify-center">
              <a href={`mailto:${data.email}`}
                className="flex items-center gap-2 bg-white text-indigo-700 font-bold text-sm px-6 py-3 rounded-full hover:shadow-xl transition-all duration-300">
                <Mail size={15} /> Say Hello
              </a>
              <a href={data.resumeFile} download
                className="flex items-center gap-2 border-2 border-white/40 text-white font-bold text-sm px-6 py-3 rounded-full hover:bg-white/10 transition-all duration-300">
                <Download size={15} /> Download CV
              </a>
            </div>
          </div>
        </div>

        {/* Contact cards */}
        <div className="grid sm:grid-cols-3 gap-4 mb-10">
          <a href={`mailto:${data.email}`}
            className="flex flex-col items-center gap-2 bg-slate-50 border border-slate-100 rounded-2xl p-5 hover:border-indigo-300 hover:bg-indigo-50 transition-colors card-hover text-center">
            <div className="w-10 h-10 rounded-xl bg-indigo-100 flex items-center justify-center">
              <Mail size={17} className="text-indigo-600" />
            </div>
            <p className="text-slate-400 text-xs">Email</p>
            <p className="text-slate-800 text-xs font-semibold break-all">{data.email}</p>
          </a>
          <a href={`tel:${data.phone}`}
            className="flex flex-col items-center gap-2 bg-slate-50 border border-slate-100 rounded-2xl p-5 hover:border-cyan-300 hover:bg-cyan-50 transition-colors card-hover text-center">
            <div className="w-10 h-10 rounded-xl bg-cyan-100 flex items-center justify-center">
              <Phone size={17} className="text-cyan-600" />
            </div>
            <p className="text-slate-400 text-xs">Phone</p>
            <p className="text-slate-800 text-xs font-semibold">{data.phone}</p>
          </a>
          <div className="flex flex-col items-center gap-2 bg-slate-50 border border-slate-100 rounded-2xl p-5 text-center">
            <div className="w-10 h-10 rounded-xl bg-violet-100 flex items-center justify-center">
              <MapPin size={17} className="text-violet-600" />
            </div>
            <p className="text-slate-400 text-xs">Location</p>
            <p className="text-slate-800 text-xs font-semibold">{data.location}</p>
          </div>
        </div>

        {/* Social row */}
        <div className="flex justify-center gap-4">
          {[
            { icon: GithubIcon,  href: data.github,   label: "GitHub",   cls: "hover:border-slate-400 hover:bg-slate-50 hover:text-slate-800" },
            { icon: LinkedinIcon,href: data.linkedin, label: "LinkedIn",  cls: "hover:border-blue-400 hover:bg-blue-50 hover:text-blue-700"   },
            { icon: Code2,       href: data.leetcode, label: "LeetCode",  cls: "hover:border-orange-400 hover:bg-orange-50 hover:text-orange-600" },
          ].map(({ icon: Icon, href, label, cls }) => (
            <a key={label} href={href} target="_blank" rel="noreferrer"
              className={`flex flex-col items-center gap-1.5 border border-slate-200 rounded-2xl px-5 py-3 text-slate-400 transition-all duration-300 ${cls}`}>
              <Icon size={20} />
              <span className="text-xs font-semibold">{label}</span>
            </a>
          ))}
        </div>

        <p className="text-center text-slate-300 text-sm mt-14">
          © {new Date().getFullYear()} Vissvapriya P. All rights reserved.
        </p>
      </div>
    </section>
  );
}
