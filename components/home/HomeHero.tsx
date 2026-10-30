import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Sun, Package, MessageCircle, Wrench, Check } from 'lucide-react';

const features = [
  { icon: Sun, title: 'Energy that works for you', subtitle: 'Solar for homes & businesses' },
  { icon: Package, title: 'Quality equipment', subtitle: 'Explore our solar catalogue' },
  { icon: MessageCircle, title: 'Expert business advice', subtitle: 'A clearer path to growth' },
  { icon: Wrench, title: 'Support beyond installation', subtitle: 'Maintenance & ongoing care' },
];
export default function HomeHero() {
  return <section className="overflow-hidden bg-slate-50">
    <div className="mx-auto max-w-7xl px-5 pb-8 pt-10 sm:px-6 lg:pt-16">
      <div className="grid items-center gap-10 pb-12 lg:grid-cols-2 lg:gap-12 lg:pb-16">
        <div>
          <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-brand-primary/15 bg-brand-primary-light/60 px-3 py-2 text-xs font-semibold text-brand-primary-dark"><span className="h-2 w-2 rounded-full bg-brand-primary"/> A brighter future starts here</span>
          <h1 className="text-[clamp(2.6rem,5vw,4.5rem)] font-bold leading-[1.08] tracking-tight text-brand-dark">Power your home.<br/><span className="text-brand-primary">Empower your<br className="hidden lg:block"/> business.</span></h1>
          <p className="mt-6 max-w-lg text-base leading-7 text-slate-600 sm:text-lg">Make room for what matters. Reliable solar solutions and practical business advice, built around your everyday ambitions.</p>
          <div className="mt-8 flex flex-wrap gap-3"><Link href="/solar-assessment" className="inline-flex items-center gap-4 rounded-xl bg-brand-primary px-6 py-4 text-sm font-semibold text-white transition hover:bg-brand-primary-dark">Find my solar solution <ArrowRight size={18}/></Link><Link href="/services/business-consulting" className="inline-flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-6 py-4 text-sm font-semibold text-brand-dark transition hover:border-brand-primary">Explore consulting <ArrowUpRight size={18}/></Link></div>
          <div className="mt-7 flex flex-wrap gap-x-5 gap-y-2 text-xs text-slate-600">{['Tailored to your needs', 'Serving Nigeria', 'Ongoing support'].map(t => <span key={t} className="flex items-center gap-1.5"><Check size={15} className="text-brand-primary"/>{t}</span>)}</div>
        </div>
        <div className="relative mx-auto w-full max-w-xl pb-7 pl-4 lg:pl-0">
          <div className="absolute -right-5 top-8 h-full w-full rounded-[2rem] border border-brand-primary/15 bg-brand-primary-light/50"/>
          <div className="relative overflow-hidden rounded-[1.75rem] bg-brand-dark">
            <img src="/areas/solarpanel.webp" alt="Solar panels capturing clean energy" fetchPriority="high" className="h-[340px] w-full object-cover sm:h-[470px]"/>
            <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/90 via-transparent to-transparent"/>
            <div className="absolute left-6 top-6 flex items-center gap-2 rounded-full bg-white/95 px-4 py-2 text-xs font-semibold text-brand-primary-dark"><Sun size={16}/> Clean energy. Everyday possibility.</div>
            <div className="absolute bottom-7 left-7 right-7 text-white"><p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-white/75">Your next chapter, powered</p><p className="max-w-xs text-3xl font-semibold leading-tight">Less interruption.<br/>More living.</p><Link href="/solar-solutions" className="mt-4 inline-flex items-center gap-2 text-sm font-medium underline underline-offset-4">Discover solar solutions <ArrowUpRight size={17}/></Link></div>
          </div>
          <div className="absolute -bottom-1 -left-1 flex items-center gap-3 rounded-2xl border border-slate-100 bg-white px-5 py-4 shadow-lg sm:-left-5"><span className="rounded-xl bg-brand-primary-light p-3 text-brand-primary"><Wrench size={22}/></span><div><p className="text-sm font-bold text-brand-dark">From advice to installation</p><p className="mt-1 text-xs text-slate-500">With you every step of the way</p></div></div>
        </div>
      </div>
      <div className="grid grid-cols-1 gap-6 border-t border-slate-200 pt-8 sm:grid-cols-2 lg:grid-cols-4">{features.map(f => <div key={f.title} className="flex items-center gap-3"><span className="rounded-xl border border-brand-primary/10 bg-white p-3 text-brand-primary"><f.icon size={21}/></span><div><p className="text-sm font-semibold text-brand-dark">{f.title}</p><p className="mt-1 text-xs text-slate-500">{f.subtitle}</p></div></div>)}</div>
    </div>
  </section>;
}
