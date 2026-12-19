import React from 'react';
import { createRoot } from 'react-dom/client';
import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  ChevronRight,
  ClipboardCheck,
  Layers3,
  Workflow,
  UsersRound,
  CalendarDays,
  ListChecks,
  Compass,
  MessageCircle,
  Mail,
  MapPin,
  Menu,
  Phone,
  ShieldCheck,
  Target,
  X,
} from 'lucide-react';
import './styles.css';
import { siteContent } from './content/siteContent';

const serviceIcons = {
  layers: Layers3,
  clipboard: ClipboardCheck,
  chart: BarChart3,
  shield: ShieldCheck,
  workflow: Workflow,
  compass: Compass,
  users: UsersRound,
};

const COOKIE_CONSENT_KEY = 'optimax-cookie-consent';

function useScrollReveal(trigger) {
  React.useEffect(() => {
    const elements = Array.from(document.querySelectorAll('.reveal'));
    if (!elements.length) {
      return undefined;
    }

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      elements.forEach((element) => element.classList.add('is-visible'));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -10% 0px', threshold: 0.12 },
    );

    elements.forEach((element, index) => {
      element.style.setProperty('--reveal-delay', `${Math.min(index % 4, 3) * 90}ms`);
      observer.observe(element);
    });

    return () => observer.disconnect();
  }, [trigger]);
}

function useHashRoute() {
  const getHash = () => window.location.hash || '#pocetna';
  const [hash, setHash] = React.useState(getHash);

  React.useEffect(() => {
    const handleHashChange = () => setHash(getHash());

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  return hash;
}

function Logo() {
  return (
    <a href="#pocetna" className="group flex h-11 shrink-0 items-center whitespace-nowrap" aria-label={siteContent.logo.ariaLabel}>
      <span className="relative flex min-w-0 flex-col items-start justify-center border-l border-champagne-400/40 pl-3 leading-none">
        <span className="font-display text-[1.32rem] font-semibold tracking-tight text-[#f5f5f2] transition duration-300 group-hover:text-white sm:text-[1.46rem]">
          Opti<span className="text-champagne-400">MAX</span>
        </span>
        <span className="mt-1.5 text-[0.6rem] font-semibold uppercase tracking-[0.2em] text-[#f5f5f2]/80 transition duration-300 group-hover:text-champagne-200 sm:text-[0.64rem] sm:tracking-[0.22em]">
          Consulting
        </span>
      </span>
    </a>
  );
}

function LegalPageShell({ children }) {
  return (
    <section className="legal-page min-h-screen bg-graphite-950 px-5 pb-20 pt-32 text-graphite-100 lg:px-8 lg:pt-36">
      <div className="mx-auto max-w-5xl">
        <a href="#pocetna" className="inline-flex items-center gap-2 border-b border-champagne-400/30 pb-2 text-sm font-semibold text-champagne-300 transition hover:border-champagne-300 hover:text-champagne-100">
          <ChevronRight className="rotate-180" size={16} />
          Natrag na početnu
        </a>
        {children}
      </div>
    </section>
  );
}

function PrivacyPolicy({ content }) {
  return (
    <LegalPageShell>
      <article className="legal-card mt-10">
        <p className="eyebrow text-champagne-400">{content.eyebrow}</p>
        <h1 className="mt-5 font-display text-[2rem] font-semibold leading-tight tracking-tight text-[#f5f5f2] sm:text-[2.6rem]">
          {content.title}
        </h1>
        <p className="mt-3 text-sm text-graphite-100/50">{content.updated}</p>
        <p className="mt-8 max-w-3xl text-base leading-8 text-graphite-100/70">{content.intro}</p>
        <div className="mt-10 grid gap-5">
          {content.sections.map((section, index) => (
            <section key={section.title} className="legal-section">
              <span className="legal-index">{String(index + 1).padStart(2, '0')}</span>
              <div>
                <h2>{section.title}</h2>
                <p>{section.text}</p>
              </div>
            </section>
          ))}
        </div>
        <p className="mt-10 border-l border-champagne-400/40 bg-graphite-950/40 p-5 text-sm leading-7 text-graphite-100/70">
          {content.note}
        </p>
      </article>
    </LegalPageShell>
  );
}

function CookiePolicy({ content }) {
  return (
    <LegalPageShell>
      <article className="legal-card mt-10">
        <p className="eyebrow text-champagne-400">{content.eyebrow}</p>
        <h1 className="mt-5 font-display text-[2rem] font-semibold leading-tight tracking-tight text-[#f5f5f2] sm:text-[2.6rem]">
          {content.title}
        </h1>
        <p className="mt-3 text-sm text-graphite-100/50">{content.updated}</p>
        <p className="mt-8 max-w-3xl text-base leading-8 text-graphite-100/70">{content.intro}</p>
        <div className="mt-10 grid gap-5">
          {content.sections.map((section, index) => (
            <section key={section.title} className="legal-section">
              <span className="legal-index">{String(index + 1).padStart(2, '0')}</span>
              <div>
                <h2>{section.title}</h2>
                <p>{section.text}</p>
              </div>
            </section>
          ))}
        </div>
        <div className="mt-10 overflow-hidden border border-white/10">
          <div className="grid bg-champagne-400/10 text-xs font-semibold uppercase tracking-[0.16em] text-champagne-300 sm:grid-cols-[0.8fr_1.5fr_0.9fr]">
            <span className="p-4">Kategorija</span>
            <span className="p-4">Svrha</span>
            <span className="p-4">Status</span>
          </div>
          {content.table.map((row) => (
            <div key={row.category} className="grid border-t border-white/10 text-sm leading-7 text-graphite-100/70 sm:grid-cols-[0.8fr_1.5fr_0.9fr]">
              <strong className="p-4 font-semibold text-[#f5f5f2]">{row.category}</strong>
              <span className="p-4">{row.purpose}</span>
              <span className="p-4 text-champagne-300/90">{row.status}</span>
            </div>
          ))}
        </div>
        <p className="mt-10 border-l border-champagne-400/40 bg-graphite-950/40 p-5 text-sm leading-7 text-graphite-100/70">
          {content.note}
        </p>
      </article>
    </LegalPageShell>
  );
}

function FooterLogo() {
  return (
    <a href="#pocetna" className="footer-wordmark group inline-flex flex-col items-start" aria-label={siteContent.logo.ariaLabel}>
      <span className="font-display text-[1.5rem] font-semibold leading-none tracking-tight text-[#f5f5f2]">
        Opti<span>MAX</span>
      </span>
      <span className="mt-1 text-[0.58rem] font-semibold uppercase leading-none tracking-[0.28em] text-graphite-100/72 transition duration-300 group-hover:text-graphite-100/88">
        Consulting
      </span>
    </a>
  );
}

function Header() {
  const [open, setOpen] = React.useState(false);

  React.useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === 'Escape') {
        setOpen(false);
      }
    };

    window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-champagne-400/10 bg-graphite-950/80 shadow-[0_12px_42px_rgba(0,0,0,0.12)] backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl flex-nowrap items-center justify-between gap-4 px-5 py-2.5 lg:gap-5 lg:px-8 xl:gap-8">
        <Logo />
        <nav className="hidden flex-nowrap items-center justify-center gap-4 whitespace-nowrap lg:flex xl:gap-7">
          {siteContent.navigation.map(({ label, href }) => (
            <a key={href} href={href} className="nav-link">
              {label}
            </a>
          ))}
        </nav>
        <a href="#kontakt" className="header-cta hidden min-h-11 shrink-0 flex-nowrap items-center gap-2 whitespace-nowrap px-4 py-2.5 text-[0.82rem] xl:px-5 font-semibold text-champagne-100 transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-champagne-400 lg:flex">
          {siteContent.ctas.primary}
          <ArrowRight className="shrink-0" size={16} />
        </a>
        <button
          className="grid h-11 w-11 shrink-0 place-items-center border border-graphite-100/20 text-graphite-100 transition hover:border-champagne-400/50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-champagne-400 lg:hidden"
          onClick={() => setOpen((value) => !value)}
          aria-label={siteContent.navigationToggleLabel}
          aria-expanded={open}
          aria-controls="mobile-navigation"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>
      {open && (
        <div id="mobile-navigation" className="border-t border-graphite-100/10 bg-graphite-950 px-5 py-5 shadow-2xl lg:hidden">
          <nav className="mx-auto grid max-w-7xl gap-1">
            {siteContent.navigation.map(({ label, href }) => (
              <a
                key={href}
                href={href}
                className="border-b border-graphite-100/10 px-2 py-4 text-sm font-medium text-graphite-100/80 transition hover:text-champagne-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-champagne-400"
                onClick={() => setOpen(false)}
              >
                {label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}

function SectionHeading({ eyebrow, title, text }) {
  return (
    <div className="reveal mx-auto max-w-2xl text-center">
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="mt-4 font-display text-[1.55rem] font-semibold leading-[1.12] tracking-tight text-graphite-950 sm:text-[2rem] lg:text-[2.45rem]">
        {title}
      </h2>
      {text && <p className="mx-auto mt-4 max-w-xl text-[15px] leading-relaxed text-graphite-700 sm:text-base">{text}</p>}
    </div>
  );
}

function HeroGraphic() {
  return (
    <figure className="hero-business-photo relative min-h-[300px] overflow-hidden sm:min-h-[390px] lg:min-h-[430px]">
      <img
        src="/assets/optimax-workshop.webp"
        alt="Ilustrativni prikaz suradnje: poslovni ljudi zajedno razgovaraju i analiziraju bilješke."
        className="absolute inset-0 h-full w-full object-cover"
        fetchPriority="high"
        decoding="async"
      />
    </figure>
  );
}

function HeroCards({ items }) {
  return (
    <section className="relative bg-graphite-950 px-5 pb-20 text-graphite-100 lg:px-8 lg:pb-24">
      <div className="mx-auto grid max-w-7xl gap-5 sm:grid-cols-3">
        {items.map((item) => (
          <a key={item.title} href={item.href} className="hero-service-card service-entry reveal group flex flex-col focus-visible:outline focus-visible:outline-2 focus-visible:outline-champagne-400">
            <h3 className="font-display text-xl font-semibold text-graphite-100">{item.title}</h3>
            <p className="mt-4 flex-1 text-sm leading-7 text-graphite-100/70">{item.text}</p>
            <span className="service-entry-link mt-5 inline-flex items-center gap-2 text-sm font-semibold text-champagne-300">Saznajte više <ArrowRight size={16} aria-hidden="true" /></span>
          </a>
        ))}
      </div>
    </section>
  );
}

function PrincipleSection({ content }) {
  return (
    <section id="nacin-rada" className="section-pad section-ivory scroll-mt-24">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading eyebrow={content.eyebrow} title={content.title} text={content.text} />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {content.items.map((item) => (
            <article key={item.title} className="principle-card reveal">
              <span className="card-index">{String(content.items.indexOf(item) + 1).padStart(2, '0')}</span>
              <h3 className="font-display text-xl font-semibold text-graphite-950">{item.title}</h3>
              <p className="mt-4 text-sm leading-7 text-graphite-700">{item.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function AboutSection({ content }) {
  return (
    <section id="o-nama" className="warm-person dark-section scroll-mt-24">
      <div className="warm-wrap warm-person-grid">
        <figure className="warm-portrait">
          <img src={content.founder.photo.src} alt={content.founder.photo.alt} loading="lazy" decoding="async" width="1254" height="1254" />
          <img src="/assets/jelena-bogovic-gold.webp" alt="" aria-hidden="true" loading="lazy" decoding="async" width="1254" height="1254" className="founder-gold-detail warm-portrait-overlay" />
          <figcaption><strong>{content.founder.name}</strong><span>Osnivačica · Business Architect</span></figcaption>
        </figure>
        <div className="warm-person-copy">
          <p className="warm-eyebrow">O nama</p>
          <h2>Razumijemo ljude iza poslovanja.</h2>
          <p>OptiMAX Consulting nastao je iz stvarnog iskustva, od vođenja timova i bankarskog sektora do razvoja vlastitih poduzetničkih projekata.</p>
          <p>Jelena Bogović je poslovna savjetnica i poduzetnica s više od 20 godina iskustva. Razumije koliko vlasniku znači imati jasne odluke, odgovorne ljude i vrijeme za ono što je važno.</p>
          <div className="warm-stat"><strong>20+</strong><span>godina poslovnog iskustva</span></div>
          <a className="warm-text-link" href="/o-nama">Upoznajte Jelenu i OptiMAX <ArrowRight size={18} aria-hidden="true" /></a>
        </div>
      </div>
    </section>
  );
}

function WarmServices({ content }) {
  return (
    <section id="usluge" className="warm-section warm-paper scroll-mt-24">
      <div className="warm-wrap">
        <div className="warm-heading">
          <p className="warm-eyebrow">Usluge</p>
          <h2>Prava podrška za vaš sljedeći korak.</h2>
          <p>{content.text}</p>
        </div>
        <div className="warm-services">
          {content.items.map(({icon,title,text,benefit,href}) => {
            const Icon = serviceIcons[icon] ?? Layers3;
            return <a key={href} href={href} className="warm-service">
              <span className="warm-service-icon"><Icon size={28} strokeWidth={1.6} aria-hidden="true" /></span>
              <div><h3>{title}</h3><p>{text}</p><small>{benefit}</small></div>
              <ArrowRight className="warm-service-arrow" size={19} aria-hidden="true" />
            </a>;
          })}
        </div>
      </div>
    </section>
  );
}

function WarmProcess({ content }) {
  const icons = [MessageCircle, Workflow, ListChecks, BarChart3];
  return <section id="kako-radimo" className="warm-section dark-section scroll-mt-24">
    <div className="warm-wrap warm-process-grid">
      <div>
        <p className="warm-eyebrow">Kako radimo</p>
        <h2>Od prvog razgovora do jasnog sustava.</h2>
        <p className="warm-intro">Prvo slušamo, zatim zajedno gradimo rješenje koje ima smisla za vaš posao.</p>
        <figure className="warm-editorial-photo"><img src="/assets/optimax-business-strategy.webp" alt="Ilustrativni prikaz poslovnog razgovora o prioritetima i planiranju rasta" width="1400" height="1120" loading="lazy" decoding="async" /></figure>
      </div>
      <ol className="warm-steps">
        {content.items.map((item,index)=>{
          const Icon=icons[index];
          return <li key={item.title}><span className="warm-step-icon"><Icon size={25} strokeWidth={1.5} aria-hidden="true" /></span><div><h3>{index+1}. {item.title}</h3><p>{item.text}</p></div></li>;
        })}
      </ol>
    </div>
  </section>;
}

function WarmTransformation() {
  const pairs=[['Preklapanje odgovornosti','Jasne uloge i odgovornosti'],['Odluke bez pouzdanih podataka','Sigurnije odluke uz KPI pokazatelje'],['Ručni posao i ponavljajuća uska grla','Pregledniji i jednostavniji procesi'],['Vlasnik stalno gasi požare','Bolji pregled i stabilniji ritam rada']];
  return <section id="nacin-rada" className="warm-section warm-cream scroll-mt-24">
    <div className="warm-wrap warm-transform-grid">
      <div className="warm-heading warm-heading-left">
        <p className="warm-eyebrow">Prepoznajete li se?</p><h2>Od svakodnevnog pritiska do mirnijeg poslovanja.</h2>
        <p>Kada isti problemi stalno iskrsavaju, često nije problem u ljudima, nego u načinu rada. Zajedno tražimo gdje promjena donosi najveću vrijednost.</p>
        <a href="#kontakt" className="warm-text-link">Razgovarajmo o vašem poslovanju <ArrowRight size={18} aria-hidden="true" /></a>
      </div>
      <div className="warm-transform" aria-label="Primjer mogućih promjena u poslovanju">
        <div className="warm-transform-head"><span>Danas</span><span aria-hidden="true"></span><span>Naš cilj</span></div>
        {pairs.map(([before,after])=><div className="warm-transform-row" key={before}><p>{before}</p><ArrowRight size={20} aria-hidden="true" /><p><CheckCircle2 size={18} aria-hidden="true" />{after}</p></div>)}
        <p className="warm-transform-note">Ciljevi se dogovaraju prema stvarnim potrebama vaše tvrtke.</p>
      </div>
    </div>
  </section>;
}

function WarmTools({content}) {
  return <section className="warm-section warm-paper">
    <div className="warm-wrap">
      <div className="warm-tools-grid">
        <div className="warm-heading warm-heading-left">
          <p className="warm-eyebrow">Poslovni alati</p><h2>Jasni podaci. Jednostavnije odluke.</h2>
          <p>{content.text}</p>
          <figure className="warm-editorial-photo warm-desk-photo"><img src="/assets/optimax-business-data.webp" alt="Ilustrativni prikaz rada s poslovnim podacima, grafikonima i bilješkama" width="1200" height="800" loading="lazy" decoding="async" /></figure>
        </div>
        <div className="warm-dashboard">
          <div className="warm-dashboard-header"><div><p className="warm-eyebrow">Primjer alata</p><h3>Upravljački pregled</h3></div><BarChart3 size={30} strokeWidth={1.5} aria-hidden="true" /></div>
          <div className="warm-dash-metrics">
            <div><small>Troškovi</small><strong>Plan / stvarno</strong><span>Usporedba</span></div>
            <div><small>Procesi</small><strong>Rokovi</strong><span>Praćenje</span></div>
            <div><small>Odgovornost</small><strong>Vlasnik zadatka</strong><span>Jasna uloga</span></div>
          </div>
          <div className="warm-chart-title">Primjer procesne mape</div>
          <div className="warm-flow"><span>Upit</span><ArrowRight size={18} aria-hidden="true"/><span>Obrada</span><ArrowRight size={18} aria-hidden="true"/><span>Provedba</span><ArrowRight size={18} aria-hidden="true"/><span>Praćenje</span></div>
          <div className="warm-chart-title">Primjer matrice odgovornosti</div>
          <div className="warm-matrix"><div><strong>Odluka</strong><span>Vodstvo</span></div><div><strong>Provedba</strong><span>Odgovorni tim</span></div><div><strong>Praćenje</strong><span>Dogovoreni KPI</span></div></div>
          <p className="warm-dashboard-note">Ilustrativan primjer strukture, bez podataka stvarnog klijenta.</p>
        </div>
      </div>
      <div className="warm-tool-strip">{content.items.map((item,index)=>{const Icon=[BarChart3,MessageCircle,Workflow,UsersRound,CalendarDays][index];return <div key={item.title}><Icon size={23} strokeWidth={1.6} aria-hidden="true" /><h3>{item.title}</h3><p>{item.text}</p></div>})}</div>
    </div>
  </section>;
}

function WarmAudience({content,strategic}) {
  return <section id="za-koga" className="warm-section warm-cream scroll-mt-24">
    <div className="warm-wrap warm-audience-grid">
      <div className="warm-heading warm-heading-left"><p className="warm-eyebrow">Za koga radimo</p><h2>Za vlasnike i timove koji žele više prostora za rast.</h2>
      <p>Svako poslovanje je drugačije. Rješenja prilagođavamo vašoj veličini, načinu rada i prioritetima.</p></div>
      <div className="warm-audience-list">{content.items.map(item=><p key={item}><CheckCircle2 size={22} strokeWidth={1.6} aria-hidden="true"/>{item}</p>)}</div>
      <div id="podrska" className="warm-support scroll-mt-24"><div><h3>{strategic.eyebrow}</h3><p>Podrška vodstvu u postavljanju prioriteta, odgovornosti i praćenju provedbe.</p></div><a href="/usluge/strateska-poslovna-podrska" className="warm-text-link">Saznajte više <ArrowRight size={18} aria-hidden="true"/></a></div>
    </div>
  </section>;
}

function EvidenceSection({ content }) {
  return (
    <section className="evidence-section relative overflow-hidden scroll-mt-24 px-5 py-16 text-graphite-100 sm:py-20 lg:px-8 lg:py-24">
      <div className="absolute inset-0 evidence-grid" />
      <div className="relative mx-auto max-w-7xl">
        <div className="reveal grid gap-8 border-y border-champagne-400/15 py-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
          <div>
            <p className="eyebrow text-champagne-400">{content.eyebrow}</p>
            <h2 className="mt-4 max-w-xl font-display text-[1.55rem] font-semibold leading-tight tracking-tight text-[#f5f5f2] sm:text-[2rem] lg:text-[2.35rem]">
              {content.title}
            </h2>
          </div>
          <p className="max-w-2xl text-[15px] leading-relaxed text-graphite-100/68 lg:justify-self-end">
            {content.text}
          </p>
        </div>

        <div className="mt-10 grid gap-4 lg:grid-cols-5">
          {content.items.map((item, index) => (
            <article key={item.title} className={`evidence-card reveal ${index === 0 ? 'lg:col-span-2' : ''}`}>
              <span className="evidence-index">{String(index + 1).padStart(2, '0')}</span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
              <div className="evidence-mini" aria-hidden="true">
                <span />
                <span />
                <span />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function ExpertiseSection({ content }) {
  return (
    <section className="section-pad section-ivory">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading eyebrow={content.eyebrow} title={content.title} />
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {content.items.map((item) => (
            <article key={item.title} className="service-card reveal">
              <span className="card-index">{String(content.items.indexOf(item) + 1).padStart(2, '0')}</span>
              <Target className="text-olive-700" size={24} />
              <h3 className="mt-7 font-display text-xl font-semibold text-graphite-950">{item.title}</h3>
              <p className="mt-4 text-sm leading-7 text-graphite-700">{item.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function SignalSection({ signals, results }) {
  return (
    <section className="section-pad section-olive">
      <div className="mx-auto grid max-w-7xl gap-8 px-5 lg:grid-cols-2 lg:px-8">
        <div className="signal-panel reveal">
          <p className="eyebrow">{signals.eyebrow}</p>
          <h2 className="mt-4 font-display text-[1.7rem] font-semibold leading-[1.18] text-graphite-950 sm:text-[2.15rem]">
            {signals.title}
          </h2>
          <div className="mt-8 grid gap-3">
            {signals.items.map((item) => (
              <div key={item} className="compact-row">
                <CheckCircle2 size={18} />
                <span>{item}</span>
              </div>
            ))}
          </div>
          <p className="mt-8 border-t border-graphite-950/10 pt-6 font-display text-xl leading-8 text-graphite-950">
            {signals.closing}
          </p>
        </div>
        <div className="signal-panel signal-panel-dark reveal">
          <p className="eyebrow text-champagne-400">{results.eyebrow}</p>
          <h2 className="mt-4 font-display text-[1.7rem] font-semibold leading-[1.18] text-graphite-100 sm:text-[2.15rem]">
            {results.title}
          </h2>
          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            {results.items.map((item) => (
              <div key={item} className="result-pill">
                {item}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function CookieToggle({ checked, disabled = false, label, text, onChange }) {
  return (
    <div className="cookie-toggle-row">
      <div>
        <h3>{label}</h3>
        <p>{text}</p>
      </div>
      <button
        type="button"
        className={`cookie-toggle ${checked ? 'is-on' : ''}`}
        onClick={() => !disabled && onChange(!checked)}
        disabled={disabled}
        aria-pressed={checked}
      >
        <span />
      </button>
    </div>
  );
}

function CookieSettingsModal({ open, content, initialPreferences, onSave, onAcceptAll, onRejectOptional, onClose }) {
  const [preferences, setPreferences] = React.useState(initialPreferences);

  React.useEffect(() => {
    if (open) {
      setPreferences(initialPreferences);
    }
  }, [initialPreferences, open]);

  React.useEffect(() => {
    if (!open) {
      return undefined;
    }

    const handleEscape = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, [onClose, open]);

  if (!open) {
    return null;
  }

  return (
    <div className="cookie-modal-backdrop" role="presentation">
      <div className="cookie-modal" role="dialog" aria-modal="true" aria-labelledby="cookie-settings-title">
        <div className="flex items-start justify-between gap-5">
          <div>
            <p className="eyebrow text-champagne-400">Privatnost</p>
            <h2 id="cookie-settings-title">{content.modalTitle}</h2>
          </div>
          <button type="button" className="cookie-close" onClick={onClose} aria-label="Zatvori postavke kolačića">
            <X size={18} />
          </button>
        </div>
        <p className="mt-5 text-sm leading-7 text-graphite-100/70">{content.modalText}</p>
        <div className="mt-7 grid gap-4">
          <CookieToggle
            checked
            disabled
            label={content.categories.necessary.title}
            text={content.categories.necessary.text}
          />
          <CookieToggle
            checked={preferences.analytics}
            label={content.categories.analytics.title}
            text={content.categories.analytics.text}
            onChange={(value) => setPreferences((current) => ({ ...current, analytics: value }))}
          />
          <CookieToggle
            checked={preferences.marketing}
            label={content.categories.marketing.title}
            text={content.categories.marketing.text}
            onChange={(value) => setPreferences((current) => ({ ...current, marketing: value }))}
          />
        </div>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <button type="button" className="cookie-action cookie-action-primary" onClick={() => onSave(preferences)}>
            {content.buttons.save}
          </button>
          <button type="button" className="cookie-action" onClick={onAcceptAll}>
            {content.buttons.acceptAll}
          </button>
          <button type="button" className="cookie-action cookie-action-quiet" onClick={onRejectOptional}>
            {content.buttons.rejectOptional}
          </button>
        </div>
      </div>
    </div>
  );
}

function CookieConsent({ content, settingsOpen, onSettingsOpen, onSettingsClose }) {
  const defaultPreferences = React.useMemo(() => ({ analytics: false, marketing: false }), []);
  const [visible, setVisible] = React.useState(false);
  const [preferences, setPreferences] = React.useState(defaultPreferences);

  React.useEffect(() => {
    try {
      const stored = window.localStorage.getItem(COOKIE_CONSENT_KEY);
      if (!stored) {
        setVisible(true);
        return;
      }

      const parsed = JSON.parse(stored);
      setPreferences({
        analytics: Boolean(parsed.analytics),
        marketing: Boolean(parsed.marketing),
      });
    } catch {
      setVisible(true);
    }
  }, []);

  React.useEffect(() => {
    // TODO: Ako se kasnije uvodi analytics alat, učitati ga uvjetno tek kada je preferences.analytics === true.
    // Trenutno se ne učitavaju Google Analytics, Meta Pixel ni druge ne-nužne skripte.
  }, [preferences.analytics, preferences.marketing]);

  const storeConsent = (nextPreferences) => {
    const nextConsent = {
      necessary: true,
      analytics: Boolean(nextPreferences.analytics),
      marketing: Boolean(nextPreferences.marketing),
      savedAt: new Date().toISOString(),
    };

    window.localStorage.setItem(COOKIE_CONSENT_KEY, JSON.stringify(nextConsent));
    setPreferences({ analytics: nextConsent.analytics, marketing: nextConsent.marketing });
    setVisible(false);
    onSettingsClose();
  };

  const acceptAll = () => storeConsent({ analytics: true, marketing: true });
  const rejectOptional = () => storeConsent(defaultPreferences);

  return (
    <>
      {visible && (
        <div className="cookie-banner" role="region" aria-label="Obavijest o kolačićima">
          <div>
            <p>{content.bannerText}</p>
            <a href="#politika-kolacica">Saznajte više u Politici kolačića.</a>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <button type="button" className="cookie-action cookie-action-primary" onClick={acceptAll}>
              {content.buttons.acceptAll}
            </button>
            <button type="button" className="cookie-action cookie-action-quiet" onClick={rejectOptional}>
              {content.buttons.rejectOptional}
            </button>
            <button type="button" className="cookie-action" onClick={onSettingsOpen}>
              {content.buttons.settings}
            </button>
          </div>
        </div>
      )}
      <CookieSettingsModal
        open={settingsOpen}
        content={content}
        initialPreferences={preferences}
        onSave={storeConsent}
        onAcceptAll={acceptAll}
        onRejectOptional={rejectOptional}
        onClose={onSettingsClose}
      />
    </>
  );
}

function TrustSignalSection() {
  const trustSignals = [
    {
      title: 'Poslovna arhitektura',
      text: 'Jasna struktura procesa, odgovornosti i upravljačkog ritma.',
    },
    {
      title: 'Operativna dijagnostika',
      text: 'Prepoznavanje uskih grla, preklapanja i točaka gdje sustav gubi jasnoću.',
    },
    {
      title: 'Mjerljivi pokazatelji',
      text: 'KPI-jevi, pregledi i ritam praćenja koji pomažu donositi sigurnije odluke.',
    },
    {
      title: 'Provedba u praksi',
      text: 'Fokus na promjeni koja se stvarno koristi, a ne na dokumentima koji ostaju u ladici.',
    },
  ];

  return (
    <section className="relative overflow-hidden bg-graphite-950 px-5 py-[4.5rem] text-graphite-100 sm:py-20 lg:px-8 lg:py-24">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_0%,rgba(203,185,135,0.1),transparent_32%),radial-gradient(circle_at_88%_92%,rgba(108,123,74,0.18),transparent_34%)]" />
      <div className="relative mx-auto max-w-7xl">
        <div className="reveal grid gap-8 border-y border-champagne-400/15 py-10 lg:grid-cols-[0.78fr_1.22fr] lg:items-end">
          <div>
            <p className="eyebrow text-champagne-400">Struktura i povjerenje</p>
            <h2 className="mt-4 max-w-xl font-display text-[1.7rem] font-semibold leading-tight tracking-tight text-[#f5f5f2] sm:text-[2.15rem] lg:text-[2.55rem]">
              Za poslovanje koje traži jasniji sustav.
            </h2>
          </div>
          <p className="max-w-2xl text-[15px] leading-relaxed text-graphite-100/68 sm:text-base lg:justify-self-end">
            OptiMAX Consulting pomaže uvesti strukturu tamo gdje svakodnevni rad, odgovornosti i odluke više ne mogu ovisiti o improvizaciji.
          </p>
        </div>
        <div className="mt-10 grid gap-px bg-champagne-400/15 sm:grid-cols-2 lg:grid-cols-4">
          {trustSignals.map((item, index) => (
            <article key={item.title} className="reveal group bg-graphite-950 px-5 py-6 transition duration-500 hover:bg-graphite-900/70 sm:px-6 sm:py-7">
              <span className="font-display text-[0.68rem] font-semibold tracking-[0.2em] text-champagne-400/70">
                {String(index + 1).padStart(2, '0')}
              </span>
              <h3 className="mt-5 font-display text-lg font-semibold leading-6 text-[#f5f5f2] transition group-hover:text-champagne-100">
                {item.title}
              </h3>
              <p className="mt-4 text-sm leading-7 text-graphite-100/62">{item.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Footer({ footer, onCookieSettingsOpen }) {
  return (
    <footer className="border-t border-champagne-400/20 bg-[radial-gradient(circle_at_10%_0%,rgba(203,185,135,0.08),transparent_28rem),#11110f] px-5 py-12 text-graphite-100 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-10 lg:grid-cols-[1.35fr_0.78fr_0.88fr_1.05fr] lg:gap-14">
          <div>
            <FooterLogo />
            <p className="mt-7 text-xs font-semibold uppercase tracking-[0.22em] text-champagne-400/78">{footer.positioning}</p>
            <p className="mt-5 max-w-sm text-sm leading-7 text-graphite-100/62">
              {footer.text}
            </p>
          </div>

          <nav aria-label="Navigacija u podnožju">
            <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-graphite-100/78">Navigacija</h2>
            <div className="mt-5 grid gap-3 text-sm text-graphite-100/58">
              {siteContent.navigation.map(({ label, href }) => (
                <a key={href} href={href} className="footer-legal-link">
                  {label}
                </a>
              ))}
            </div>
          </nav>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-graphite-100/78">Kontakt</h2>
            <div className="mt-5 grid gap-3 text-sm leading-6 text-graphite-100/58">
              <a href={`mailto:${siteContent.contact.email}`} className="footer-legal-link">{siteContent.contact.email}</a>
              <a href={siteContent.contact.phoneHref} className="footer-legal-link">{siteContent.contact.phone}</a>
              <p>{siteContent.contact.location}</p>
            </div>
          </div>

          <div className="barteni-group-footnote text-xs leading-relaxed text-graphite-100/52">
            <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-graphite-100/72">Barteni Group</h2>
            <p className="mt-5 max-w-xs text-graphite-100/52">{footer.group.relation}</p>
            <div className="mt-5 space-y-1.5">
              <p className="font-medium text-graphite-100/68">{footer.group.company}</p>
              {footer.group.details.map((item) => (
                <p key={item}>{item}</p>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-4 border-t border-champagne-400/15 pt-6 text-xs leading-relaxed text-graphite-100/50 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
          <p>© 2026 {footer.companyName}. {footer.rights}</p>
          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-5">
            <a href="#politika-privatnosti" className="footer-legal-link">{footer.links.privacy}</a>
            <a href="#politika-kolacica" className="footer-legal-link">{footer.links.cookies}</a>
            <button type="button" className="footer-legal-link text-left" onClick={onCookieSettingsOpen}>
              {footer.links.cookieSettings}
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}

function App() {
  const {
    about,
    audiences,
    contact,
    ctas,
    evidence,
    expertise,
    footer,
    hero,
    heroCards,
    principles,
    process,
    results,
    services,
    signals,
    strategicSupport,
    legal,
    cookies,
  } = siteContent;
  const hash = useHashRoute();
  const [cookieSettingsOpen, setCookieSettingsOpen] = React.useState(false);

  useScrollReveal(hash);

  const [deliveryReady, setDeliveryReady] = React.useState(null);
  const [contactStatus, setContactStatus] = React.useState({ type: 'idle', text: '' });
  const sendingRef = React.useRef(false);

  React.useEffect(() => {
    const controller = new AbortController();
    fetch('/api/contact', { signal: controller.signal, cache: 'no-store' })
      .then(async (response) => response.ok && (await response.json()).ready === true)
      .then((ready) => setDeliveryReady(Boolean(ready)))
      .catch(() => { if (!controller.signal.aborted) setDeliveryReady(false); });
    return () => controller.abort();
  }, []);

  const handleContactSubmit = async (event) => {
    event.preventDefault();
    if (sendingRef.current || deliveryReady === null) return;
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    const data = Object.fromEntries(new FormData(form));
    const { name, company, email, message } = Object.fromEntries(
      Object.entries(data).map(([key, value]) => [key, String(value).trim()])
    );
    if (!name || !email || !message) {
      setContactStatus({ type: 'error', text: 'Molimo unesite ime, adresu e-pošte i poruku.' });
      return;
    }

    if (!deliveryReady) {
      const subject = encodeURIComponent(contact.form.subject);
      const body = encodeURIComponent('Ime: ' + name + '\nTvrtka: ' + (company || '-') + '\nEmail: ' + email + '\n\nPoruka:\n' + message);
      window.location.href = 'mailto:' + contact.email + '?subject=' + subject + '&body=' + body;
      return;
    }

    sendingRef.current = true;
    setContactStatus({ type: 'sending', text: 'Šaljemo vaš upit…' });
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, company, email, message, website: String(data.website || '') }),
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok || result.ok !== true) {
        throw new Error(response.status === 429
          ? 'Previše pokušaja slanja. Pričekajte nekoliko minuta ili nam se javite e-poštom.'
          : response.status === 400
            ? 'Provjerite unesene podatke i pokušajte ponovno.'
            : 'Slanje zasad nije potvrđeno. Pokušajte kasnije ili nam pišite izravno e-poštom.');
      }
      form.reset();
      setContactStatus({ type: 'success', text: 'Hvala vam! Vaš je upit poslan. Veselimo se razgovoru s vama.' });
    } catch (error) {
      setContactStatus({ type: 'error', text: error.message === 'Failed to fetch'
        ? 'Veza je prekinuta. Poruka nije potvrđena; provjerite vezu ili nam se javite e-poštom.'
        : (error.message || 'Slanje nije potvrđeno. Pokušajte ponovno ili nam pišite e-poštom.') });
    } finally {
      sendingRef.current = false;
    }
  };

  const isPrivacyPage = hash === '#politika-privatnosti';
  const isCookiePage = hash === '#politika-kolacica';

  return (
    <main className="min-h-screen overflow-x-hidden bg-[#efeee7] text-graphite-950">
      <Header />
      {isPrivacyPage ? (
        <PrivacyPolicy content={legal.privacy} />
      ) : isCookiePage ? (
        <CookiePolicy content={legal.cookies} />
      ) : (
        <>
          <section id="pocetna" className="hero-stage warm-hero relative scroll-mt-24 overflow-hidden bg-graphite-950 pt-[6.5rem] text-graphite-100 lg:pt-[7.5rem]">
            <div className="absolute inset-0 hero-cinematic" />
            <div className="absolute inset-0 hero-lines opacity-15" />
            <div className="relative mx-auto grid max-w-7xl gap-10 px-5 pb-14 sm:gap-12 sm:pb-[4.5rem] lg:grid-cols-[1fr_0.84fr] lg:px-8 lg:pb-20">
              <div className="reveal flex flex-col justify-center">
                <p className="eyebrow text-champagne-400">POSLOVNO SAVJETOVANJE I POSLOVNA ARHITEKTURA</p>
                <h1 className="mt-7 max-w-3xl font-display text-[1.9rem] font-semibold leading-[1.09] tracking-tight text-[#f5f5f2] sm:text-[2.38rem] lg:text-[3.1rem]">
                  {hero.title}
                </h1>
                <p className="mt-7 max-w-xl text-[15px] leading-relaxed text-[#d9d3c6] sm:text-base">
                  {hero.text}
                </p>
                <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                  <a href="#kontakt" className="premium-button inline-flex min-h-11 items-center justify-center gap-3 bg-champagne-400 px-7 py-3.5 text-center font-semibold text-graphite-950 transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-champagne-400">
                    {ctas.primary}
                    <ArrowRight className="shrink-0" size={18} />
                  </a>
                  <a href="#kako-radimo" className="premium-button-secondary inline-flex min-h-11 items-center justify-center gap-3 border border-white/10 px-7 py-3.5 text-center font-semibold text-graphite-100/75 transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-champagne-400">
                    {ctas.secondary}
                    <ChevronRight className="shrink-0" size={18} />
                  </a>
                </div>
                <a href="/o-nama" className="hero-experience mt-6 inline-flex self-start items-center gap-2 text-sm text-graphite-100/75 hover:text-champagne-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-champagne-400"><CheckCircle2 size={17} className="shrink-0 text-champagne-400" aria-hidden="true" /> Više od 20 godina poslovnog iskustva</a>
              </div>
              <HeroGraphic />
            </div>
          </section>
          <WarmTransformation />
          <WarmServices content={services} />
          <WarmProcess content={process} />
          <WarmTools content={evidence} />
          <AboutSection content={about} />
          <WarmAudience content={audiences} strategic={strategicSupport} />

      <section id="cesta-pitanja" aria-labelledby="faq-title" className="section-ivory scroll-mt-24 py-16 sm:py-20 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 lg:grid-cols-[0.72fr_1.28fr] lg:px-8">
          <div>
            <p className="eyebrow">Prije prvog razgovora</p>
            <h2 id="faq-title" className="mt-4 font-display text-[1.7rem] font-semibold leading-tight tracking-tight sm:text-[2rem] lg:text-[2.45rem]">Česta pitanja</h2>
            <a href="#kontakt" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-olive-800 hover:underline">Imate drugo pitanje? <ArrowRight size={16} aria-hidden="true" /></a>
          </div>
          <div className="faq-list">
            {siteContent.faq.map(({question, answer}) => (
              <details key={question} className="faq-item">
                <summary>{question}<span className="faq-plus" aria-hidden="true">+</span></summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section id="kontakt" className="warm-contact section-ivory scroll-mt-24 py-20 sm:py-24 lg:py-28">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
          <div className="reveal">
            <p className="eyebrow">{contact.eyebrow}</p>
            <h2 className="mt-4 font-display text-[1.7rem] font-semibold leading-[1.18] sm:text-[2.2rem] lg:text-[2.8rem]">
              {contact.title}
            </h2>
            <p className="mt-6 text-lg leading-8 text-graphite-700">
              {contact.text}
            </p>
            
            <div className="mt-8 grid gap-3 text-graphite-800">
              <a href={`mailto:${contact.email}`} className="contact-link">
                <Mail size={20} />
                {contact.email}
              </a>
              <a href={contact.phoneHref} className="contact-link">
                <Phone size={20} />
                {contact.phone}
              </a>
              <span className="contact-link">
                <MapPin size={20} />
                {contact.location}
              </span>
            </div>
          </div>
          <form className="reveal border border-graphite-950/10 bg-[#fbfaf5] p-6 shadow-[0_24px_76px_rgba(21,21,18,0.1)] sm:p-8" onSubmit={handleContactSubmit}>
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="field">
                {contact.form.fields.name.label}
                <input type="text" name="name" maxLength={120} autoComplete="name" placeholder={contact.form.fields.name.placeholder} required />
              </label>
              <label className="field">
                {contact.form.fields.company.label}
                <input type="text" name="company" maxLength={160} autoComplete="organization" placeholder={contact.form.fields.company.placeholder} />
              </label>
              <label className="field sm:col-span-2">
                {contact.form.fields.email.label}
                <input type="email" name="email" maxLength={254} autoComplete="email" placeholder={contact.form.fields.email.placeholder} required />
              </label>
              <label className="field sm:col-span-2">
                {contact.form.fields.message.label}
                <textarea name="message" rows="5" maxLength={5000} placeholder={contact.form.fields.message.placeholder} required />
              </label>
            </div>
            <div className="contact-honeypot" aria-hidden="true"><label>Web stranica<input name="website" type="text" tabIndex={-1} autoComplete="off" /></label></div>
            <button type="submit" disabled={deliveryReady === null || contactStatus.type === 'sending'} aria-busy={contactStatus.type === 'sending'} className="premium-submit mt-7 inline-flex min-h-11 w-full items-center justify-center gap-3 bg-olive-800 px-7 py-3.5 text-center font-semibold text-white transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-olive-700 sm:w-auto">
              {contactStatus.type === 'sending' ? 'Slanje…' : deliveryReady === false ? 'Otvorite e-mail i pošaljite upit' : 'Pošaljite upit'}
              <ArrowRight className="shrink-0" size={18} />
            </button>
            {contactStatus.text && <p className={`contact-result contact-result--${contactStatus.type}`} role={contactStatus.type === 'error' ? 'alert' : 'status'}>{contactStatus.text}</p>}
            <p className="mt-4 text-sm leading-6 text-graphite-700">{deliveryReady === false ? 'Obrazac trenutačno priprema poruku u vašoj e-mail aplikaciji. ' : 'Vaše podatke koristimo isključivo za odgovor na upit. '}Možete nam pisati i izravno na <a href={`mailto:${contact.email}`} className="font-semibold underline underline-offset-2">{contact.email}</a>.</p>
            <a href="#politika-privatnosti" className="mt-3 inline-block text-xs underline underline-offset-2 text-graphite-700">Politika privatnosti</a>
          </form>
        </div>
      </section>
        </>
      )}
      <Footer footer={footer} onCookieSettingsOpen={() => setCookieSettingsOpen(true)} />
      <CookieConsent
        content={cookies}
        settingsOpen={cookieSettingsOpen}
        onSettingsOpen={() => setCookieSettingsOpen(true)}
        onSettingsClose={() => setCookieSettingsOpen(false)}
      />
    </main>
  );
}

createRoot(document.getElementById('root')).render(<App />);
