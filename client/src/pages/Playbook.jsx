import { useState } from 'react';

const tabs = [
  'Target Clients',
  'What to Offer',
  'Before You Start',
  'Pricing Guide',
  'Cold Calling Guide',
  'Call Scripts',
  'Tools & Stack',
  'Legal & Payments',
];

const Card = ({ title, children, className = '' }) => (
  <div className={`panel p-5 transition duration-200 hover:shadow-brand ${className}`}>
    {title && <h3 className="mb-3 font-display text-base font-semibold text-accent">{title}</h3>}
    {children}
  </div>
);

const ScriptBox = ({ children }) => (
  <blockquote className="rounded-xl border-l-4 border-accent bg-[color:color-mix(in_srgb,var(--accent-soft)_18%,transparent)] p-4 text-sm italic leading-relaxed text-ink">
    {children}
  </blockquote>
);

export default function Playbook() {
  const [activeTab, setActiveTab] = useState(0);

  const renderTab = () => {
    switch (activeTab) {
      case 0:
        return (
          <div className="grid gap-6 lg:grid-cols-2">
            <Card title="🇮🇳 Indian Clients — Best Niches">
              <ul className="list-inside list-disc space-y-1 text-sm text-ink-muted">
                {['Plumbers & electricians', 'Salons & spas', 'Restaurants & cafes', 'Dental & medical clinics', 'Gyms & fitness studios', 'Real estate agents', 'Coaching institutes', 'Boutiques & retail shops'].map((n) => (
                  <li key={n}>{n}</li>
                ))}
              </ul>
            </Card>
            <Card title="🇺🇸 US Clients — Best Niches">
              <ul className="list-inside list-disc space-y-1 text-sm text-ink-muted">
                {['Auto repair & mechanics', 'HVAC & plumbing', 'Landscaping & lawn care', 'Restaurants & food trucks', 'Dental & chiropractic', 'Salons & barbershops', 'Contractors & handymen', 'Local retail stores'].map((n) => (
                  <li key={n}>{n}</li>
                ))}
              </ul>
            </Card>
            <Card title="💡 Best Targets Tip" className="lg:col-span-2">
              <p className="text-sm text-ink-muted">
                Target businesses with <strong>no website</strong> or an <strong>outdated site</strong> (not mobile-friendly, old design, slow). 
                Local service businesses with high customer lifetime value are ideal — one website sale can fund weeks of outreach.
                Start with 2–3 niches you understand well and build sample sites for those industries.
              </p>
            </Card>
          </div>
        );
      case 1:
        return (
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              { title: 'Starter Website', desc: '5-page WordPress site with contact form, services, about, and mobile-responsive design.', inr: '₹15,000 – ₹35,000', usd: '$400 – $800' },
              { title: 'SEO Landing Page', desc: 'Single high-converting page optimized for Google Ads or local search campaigns.', inr: '₹8,000 – ₹18,000', usd: '$250 – $500' },
              { title: 'Monthly Maintenance', desc: 'Updates, backups, security patches, minor content changes — recurring revenue.', inr: '₹2,000 – ₹5,000/mo', usd: '$50 – $150/mo' },
              { title: 'Google Business Profile', desc: 'Setup and optimization of GBP listing, photos, categories, and review strategy.', inr: '₹3,000 – ₹8,000', usd: '$100 – $250' },
            ].map((s) => (
              <Card key={s.title} title={s.title}>
                <p className="mb-3 text-sm text-ink-muted">{s.desc}</p>
                <p className="text-sm"><span className="font-medium text-accent">{s.inr}</span> · <span className="font-medium text-[#4A6570]">{s.usd}</span></p>
              </Card>
            ))}
          </div>
        );
      case 2:
        return (
          <Card title="Pre-Call Preparation Checklist">
            <ul className="space-y-3">
              {[
                'Build 2–3 sample sites in different niches (plumber, salon, restaurant)',
                'Set up a portfolio page showcasing your best work',
                'Get a professional email (yourname@yourdomain.com via Zoho/Google)',
                'Set up WhatsApp Business with catalog and quick replies',
                'Open payment accounts: Wise, Razorpay, Stripe, or Payoneer',
                'Prepare a simple one-page PDF proposal template',
                'Record a 2-min Loom walkthrough of a sample site',
                'Set your cold-call hours (US: 8–11 PM IST for East Coast businesses)',
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3 text-sm">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-olive/20 text-xs text-accent">{i + 1}</span>
                  {item}
                </li>
              ))}
            </ul>
          </Card>
        );
      case 3:
        return (
          <div className="space-y-8">
            <div>
              <h3 className="mb-4 text-lg font-semibold">🇺🇸 US Pricing</h3>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {[
                  { tier: 'Starter', price: '$400 – $600', pages: '3–5 pages' },
                  { tier: 'Standard', price: '$700 – $1,000', pages: '5–8 pages + blog' },
                  { tier: 'Premium', price: '$1,200 – $2,000', pages: 'E-commerce / booking' },
                  { tier: 'Retainer', price: '$75 – $150/mo', pages: 'Maintenance' },
                ].map((p) => (
                  <Card key={p.tier} title={p.tier}>
                    <p className="font-display text-xl font-semibold text-[#4A6570]">{p.price}</p>
                    <p className="text-sm text-ink-faint">{p.pages}</p>
                  </Card>
                ))}
              </div>
            </div>
            <div>
              <h3 className="mb-4 text-lg font-semibold">🇮🇳 Indian Pricing</h3>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {[
                  { tier: 'Starter', price: '₹12,000 – ₹20,000', pages: '3–5 pages' },
                  { tier: 'Standard', price: '₹25,000 – ₹40,000', pages: '5–8 pages' },
                  { tier: 'Premium', price: '₹50,000 – ₹80,000', pages: 'E-commerce' },
                  { tier: 'Retainer', price: '₹2,000 – ₹5,000/mo', pages: 'Maintenance' },
                ].map((p) => (
                  <Card key={p.tier} title={p.tier}>
                    <p className="font-display text-xl font-semibold text-accent">{p.price}</p>
                    <p className="text-sm text-ink-faint">{p.pages}</p>
                  </Card>
                ))}
              </div>
            </div>
            <Card title="Payment Structure">
              <p className="text-sm text-ink-muted">
                Always use <strong>50% upfront, 50% before handover</strong>. Never deliver the final site files, domain access, or go live without the balance paid. 
                For Indian clients, UPI/Razorpay works great. For US clients, use Wise or Stripe. Send a simple invoice before starting work.
              </p>
            </Card>
          </div>
        );
      case 4:
        return (
          <div className="space-y-6">
            <Card title="Where to Find US Prospects">
              <ul className="list-inside list-disc space-y-1 text-sm text-ink-muted">
                <li>Google Maps — search &quot;plumber near [city]&quot; and call businesses with no website link</li>
                <li>Yelp — filter by category, check for missing or poor websites</li>
                <li>Yellow Pages — still used by older business owners</li>
                <li>Facebook Business Pages — many have only a FB page, no real site</li>
              </ul>
            </Card>
            <Card title="Calling from India — US Timing">
              <p className="text-sm text-ink-muted">
                Use <strong>Google Voice</strong> or a VoIP service for US calls. Best times (IST): East Coast 8:30–11:00 PM, Central 9:30 PM–12:00 AM, West Coast 11:00 PM–1:30 AM.
                Avoid Mondays before 10 AM local and Fridays after 3 PM local.
              </p>
            </Card>
            <Card title="Indian Outreach Tips">
              <ul className="list-inside list-disc space-y-1 text-sm text-ink-muted">
                <li>Walk-in visits work well for local shops — bring a tablet with sample sites</li>
                <li>WhatsApp first: send portfolio link, then follow up with a call</li>
                <li>Ask happy clients for referrals — offer ₹2,000 discount for each referral</li>
                <li>Join local business WhatsApp groups and Facebook community pages</li>
              </ul>
            </Card>
          </div>
        );
      case 5:
        return (
          <div className="space-y-6">
            <Card title="US Cold Call Opening Script">
              <ScriptBox>
                &quot;Hi, is this [Business Name]? Great — my name is [Your Name], I&apos;m a web designer who helps local businesses like yours get more customers online. 
                I was looking at your Google listing and noticed you don&apos;t have a website yet — or your current site might not be showing up well on phones. 
                I actually build websites specifically for [niche] businesses in [city]. Do you have 60 seconds? I&apos;d love to show you what I could do for you — no obligation.&quot;
              </ScriptBox>
            </Card>
            <Card title="Objection Handling">
              <div className="space-y-4">
                {[
                  { q: '"We already have a website"', a: 'That\'s great! When was it last updated? A lot of sites from a few years ago don\'t work well on phones — I specialize in modern mobile-friendly sites that actually bring in calls.' },
                  { q: '"It\'s too expensive"', a: 'I totally understand. My starter package is actually designed for small businesses — and most clients see it pay for itself with just 2–3 new customers. Can I send you a quick example?' },
                  { q: '"I\'m too busy right now"', a: 'No problem at all. Would it be okay if I sent you a link to a sample site? You can look whenever you have a minute — no pressure.' },
                  { q: '"Send me an email"', a: 'Absolutely — what\'s the best email? I\'ll send a 2-minute video showing a site I built for a similar business. Would Thursday work for a quick follow-up call?' },
                ].map((o) => (
                  <div key={o.q}>
                    <p className="font-medium text-amber-400">{o.q}</p>
                    <p className="mt-1 text-sm text-ink-muted">{o.a}</p>
                  </div>
                ))}
              </div>
            </Card>
            <Card title="WhatsApp Template — Indian Businesses">
              <ScriptBox>
                Namaste! 👋 Main [Your Name], ek freelance web designer hoon. Maine aapke business [Business Name] ke liye ek sample website banayi hai jo mobile par bahut acchi dikhti hai. 
                Kya main aapko link bhej sakta hoon? Agar pasand aaye toh hum baat kar sakte hain — koi pressure nahi. Dhanyavaad! 🙏
              </ScriptBox>
            </Card>
          </div>
        );
      case 6:
        return (
          <div className="space-y-6">
            <div>
              <h3 className="mb-4 font-semibold">Tech Stack</h3>
              <div className="grid gap-4 sm:grid-cols-2">
                {[
                  { name: 'WordPress + Elementor', desc: 'Best for most local business sites. Fast to build, easy for clients to update.' },
                  { name: 'Webflow', desc: 'Premium look for design-focused clients. Higher price point.' },
                  { name: 'Figma', desc: 'Design mockups before building. Shows professionalism in sales calls.' },
                  { name: 'Hostinger', desc: 'Affordable hosting with free SSL. Easy WordPress install.' },
                ].map((t) => (
                  <Card key={t.name} title={t.name}>
                    <p className="text-sm text-ink-muted">{t.desc}</p>
                  </Card>
                ))}
              </div>
            </div>
            <div>
              <h3 className="mb-4 font-semibold">Other Tools</h3>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {[
                  { name: 'Zoho Mail', desc: 'Professional email on your domain' },
                  { name: 'Calendly', desc: 'Let prospects book discovery calls' },
                  { name: 'Loom', desc: 'Record site walkthrough videos for sales' },
                  { name: 'Invoice Ninja', desc: 'Free invoicing for deposits & final bills' },
                  { name: 'Google Analytics', desc: 'Show clients their traffic data' },
                ].map((t) => (
                  <Card key={t.name} title={t.name}>
                    <p className="text-sm text-ink-muted">{t.desc}</p>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        );
      case 7:
        return (
          <div className="space-y-6">
            <div className="grid gap-4 sm:grid-cols-3">
              {[
                { name: 'Wise', desc: 'Best for receiving USD from US clients. Low fees, fast transfers to Indian bank.' },
                { name: 'Payoneer', desc: 'Alternative to Wise. Good for marketplace-style payments.' },
                { name: 'Stripe', desc: 'Accept card payments on invoices. Useful for US clients who prefer cards.' },
              ].map((p) => (
                <Card key={p.name} title={p.name}>
                  <p className="text-sm text-ink-muted">{p.desc}</p>
                </Card>
              ))}
            </div>
            <Card title="Contract Tips">
              <ul className="list-inside list-disc space-y-1 text-sm text-ink-muted">
                <li>Always get 50% deposit before starting work</li>
                <li>Define scope clearly: number of pages, revisions (max 2 rounds), timeline</li>
                <li>State that additional pages/features are billed separately</li>
                <li>Include a clause that you retain site access until final payment</li>
                <li>Client provides all text and images — or charge extra for copywriting</li>
              </ul>
            </Card>
            <Card title="India Tax Basics">
              <ul className="list-inside list-disc space-y-1 text-sm text-ink-muted">
                <li><strong>GST:</strong> Export of services (USD clients) may be zero-rated — consult a CA</li>
                <li><strong>Income Tax:</strong> Freelance income taxed under applicable slab; maintain books</li>
                <li><strong>Sole Proprietorship:</strong> Simplest structure to start; upgrade to Pvt Ltd if scaling</li>
                <li>Keep all invoices and payment receipts for 6+ years</li>
                <li>File ITR even if income is below taxable limit (good practice)</li>
              </ul>
            </Card>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-semibold tracking-tight text-ink dark:text-on-accent">Playbook</h1>
        <p className="text-sm text-ink-muted">Your freelance reference guide</p>
      </div>

      <div className="flex flex-wrap gap-2 border-b border-[color:var(--border)] pb-3 ">
        {tabs.map((tab, i) => (
          <button
            key={tab}
            type="button"
            onClick={() => setActiveTab(i)}
            className={`rounded-xl px-3 py-1.5 text-sm transition ${
              activeTab === i
                ? 'bg-accent text-on-accent shadow-sm'
                : 'text-ink-muted hover:bg-[color:color-mix(in_srgb,var(--accent-soft)_14%,transparent)]'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      <div>{renderTab()}</div>
    </div>
  );
}
