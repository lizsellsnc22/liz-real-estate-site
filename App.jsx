import React, { useMemo, useState } from "react";

export default function App() {
  return (
    <div className="min-h-screen bg-neutral-50 text-neutral-900">
      <TopBar />
      <Hero />
      <QuickSearch />
      <FeaturedListings />
      <ValueProps />
      <Services />
      <LeadForm />
      <MortgageCalculator />
      <AboutMe />
      <FAQ />
      <Footer />
      <SchemaMarkup />
    </div>
  );
}

function Container({ children }) {
  return <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">{children}</div>;
}

function TopBar() {
  return (
    <header className="sticky top-0 z-50 border-b border-neutral-200 bg-white/70 backdrop-blur">
      <Container>
        <div className="flex items-center justify-between py-4">
          <a href="#home" className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-500 shadow-md" />
            <div>
              <p className="text-lg font-semibold leading-none">Liz Stuart Real Estate</p>
              <p className="text-sm text-neutral-500 leading-tight">Fayetteville NC and nearby areas</p>
            </div>
          </a>
          <nav className="hidden md:flex items-center gap-6 text-sm">
            <a href="#search" className="hover:text-indigo-600">Search</a>
            <a href="#listings" className="hover:text-indigo-600">Listings</a>
            <a href="#services" className="hover:text-indigo-600">Services</a>
            <a href="#reviews" className="hover:text-indigo-600">Reviews</a>
            <a href="#contact" className="hover:text-indigo-600">Contact</a>
          </nav>
          <div className="flex items-center gap-2">
            <a href="tel:+19103643943" className="rounded-xl border border-neutral-200 px-4 py-2 text-sm hover:bg-neutral-100">Call</a>
            <a href="sms:+19103643943" className="rounded-xl bg-indigo-600 px-4 py-2 text-sm font-medium text-white shadow hover:bg-indigo-700">Text</a>
          </div>
        </div>
      </Container>
    </header>
  );
}

function Hero() {
  return (
    <section id="home" className="relative overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-[url('https://images.unsplash.com/photo-1502005229762-cf1b2da7c52f?q=80&w=1960&auto=format&fit=crop')] bg-cover bg-center" />
      <div className="absolute inset-0 -z-10 bg-black/40" />
      <Container>
        <div className="flex min-h-[60vh] flex-col items-start justify-center py-20">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white drop-shadow">
            Buy. Sell. Invest. With a proven Fayetteville agent.
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-white/90">
            Local expertise with military precision. I help buyers and sellers move with confidence across Fayetteville, Fort Liberty, and nearby towns.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a href="#search" className="rounded-2xl bg-white px-5 py-3 text-sm font-semibold text-neutral-900 shadow hover:shadow-md">Search homes</a>
            <a href="#contact" className="rounded-2xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow hover:bg-indigo-700">Free consult</a>
            <a href="#calculator" className="rounded-2xl bg-white/10 px-5 py-3 text-sm font-semibold text-white ring-1 ring-white/40 hover:bg-white/20">Payment estimate</a>
          </div>
          <p className="mt-3 text-sm text-white/80">Spanish friendly</p>
        </div>
      </Container>
    </section>
  );
}

function QuickSearch() {
  return (
    <section id="search" className="bg-white">
      <Container>
        <div className="-mt-12 rounded-3xl border border-neutral-200 bg-white p-6 shadow-xl">
          <p className="text-lg font-semibold">Quick home search</p>
          <p className="text-sm text-neutral-500">Connect this to your IDX later. For now this is a simple lead capture.</p>
          <form
            className="mt-4 grid gap-3 md:grid-cols-6"
            onSubmit={(e) => {
              e.preventDefault();
              const data = new FormData(e.currentTarget);
              const params = new URLSearchParams();
              for (const [key, val] of data.entries()) params.append(key, String(val));
              window.location.href = `mailto:lstuart@homescba.com?subject=Home%20search%20request&body=${encodeURIComponent(params.toString())}`;
            }}
          >
            <input name="city" placeholder="City or zip" className="rounded-xl border border-neutral-300 px-3 py-2" />
            <input name="min" placeholder="Min price" className="rounded-xl border border-neutral-300 px-3 py-2" />
            <input name="max" placeholder="Max price" className="rounded-xl border border-neutral-300 px-3 py-2" />
            <select name="beds" className="rounded-xl border border-neutral-300 px-3 py-2">
              <option value="">Beds</option>
              {[1,2,3,4,5].map(n => <option key={n} value={n}>{n}+</option>)}
            </select>
            <select name="baths" className="rounded-xl border border-neutral-300 px-3 py-2">
              <option value="">Baths</option>
              {[1,2,3,4].map(n => <option key={n} value={n}>{n}+</option>)}
            </select>
            <button type="submit" className="rounded-xl bg-indigo-600 px-4 py-2 font-medium text-white hover:bg-indigo-700">Send search</button>
          </form>
        </div>
      </Container>
    </section>
  );
}

function FeaturedListings() {
  const sample = [
    {
      address: "123 Oak Knoll Dr",
      city: "Fayetteville NC",
      price: 324900,
      beds: 4,
      baths: 3,
      sqft: 2160,
      img: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?q=80&w=1887&auto=format&fit=crop",
    },
    {
      address: "45 Magnolia Way",
      city: "Raeford NC",
      price: 289500,
      beds: 3,
      baths: 2,
      sqft: 1850,
      img: "https://images.unsplash.com/photo-1599423300746-b62533397364?q=80&w=1974&auto=format&fit=crop",
    },
    {
      address: "980 Birchwood Ln",
      city: "Spring Lake NC",
      price: 259000,
      beds: 3,
      baths: 2,
      sqft: 1650,
      img: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?q=80&w=1887&auto=format&fit=crop",
    },
  ];

  return (
    <section id="listings" className="py-16">
      <Container>
        <div className="flex items-end justify-between">
          <div>
            <h2 className="text-2xl font-bold">Featured homes</h2>
            <p className="text-sm text-neutral-500">Swap these for your real listings or connect your IDX.</p>
          </div>
          <a href="#contact" className="hidden sm:inline-block rounded-xl border border-neutral-200 px-4 py-2 text-sm hover:bg-neutral-100">List your home</a>
        </div>
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {sample.map((h, i) => (
            <article key={i} className="overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-sm hover:shadow-md transition">
              <div className="aspect-[4/3] w-full bg-neutral-100">
                <img src={h.img} alt="home" className="h-full w-full object-cover" />
              </div>
              <div className="p-4">
                <p className="text-lg font-semibold">{formatMoney(h.price)}</p>
                <p className="text-sm text-neutral-600">{h.address}, {h.city}</p>
                <p className="mt-2 text-sm text-neutral-700">{h.beds} beds · {h.baths} baths · {h.sqft.toLocaleString()} sqft</p>
                <div className="mt-4 flex gap-2">
                  <a href="#contact" className="rounded-lg bg-indigo-600 px-3 py-2 text-sm font-medium text-white hover:bg-indigo-700">Tour</a>
                  <a href="#contact" className="rounded-lg border border-neutral-200 px-3 py-2 text-sm hover:bg-neutral-100">Details</a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}

function ValueProps() {
  const items = [
    {
      title: "Military move expert",
      text: "PCS timing, BAH budget, VA loan guidance. Fort Liberty ready.",
      icon: "🎖️",
    },
    { title: "Local market insight", text: "Pricing strategy that protects equity and pushes for top dollar.", icon: "📈" },
    { title: "New construction", text: "Site walkthroughs and punch list support from start to finish.", icon: "🏗️" },
    { title: "Fast communication", text: "Clear updates and tight follow through so you always know the plan.", icon: "⚡" },
  ];
  return (
    <section className="bg-neutral-50 py-16">
      <Container>
        <h2 className="text-2xl font-bold">Why work with Liz</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((it, i) => (
            <div key={i} className="rounded-2xl border border-neutral-200 bg-white p-5 shadow-sm">
              <div className="text-3xl">{it.icon}</div>
              <p className="mt-3 text-base font-semibold">{it.title}</p>
              <p className="mt-1 text-sm text-neutral-600">{it.text}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

function Services() {
  const services = [
    { title: "Buy a home", text: "Smart search, off market reach out, strong offers." },
    { title: "Sell a home", text: "Prep plan, pricing, pro photos, heavy marketing." },
    { title: "Military", text: "PCS checklists and guidance built from real experience." },
    { title: "New construction", text: "From lot choice to punch list and close." },
    { title: "Investment", text: "Rent ready analysis and local vendor network." },
  ];
  return (
    <section id="services" className="py-16">
      <Container>
        <h2 className="text-2xl font-bold">Services</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {services.map((s, i) => (
            <div key={i} className="rounded-2xl border border-neutral-200 bg-white p-5 shadow-sm">
              <p className="text-base font-semibold">{s.title}</p>
              <p className="mt-1 text-sm text-neutral-600">{s.text}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

function LeadForm() {
  return (
    <section id="contact" className="bg-neutral-50 py-16">
      <Container>
        <div className="grid gap-6 lg:grid-cols-2">
          <div>
            <h2 className="text-2xl font-bold">Let’s talk about your move</h2>
            <p className="mt-2 text-sm text-neutral-600">Tell me a little about your plans and I will reach out fast.</p>
            <ul className="mt-4 space-y-2 text-sm text-neutral-700">
              <li>Call or text 910 364 3943</li>
              <li>Email lstuart@homescba.com</li>
              <li>Hours Mon to Sat 8 to 7</li>
            </ul>
          </div>
          <form
            className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm"
            onSubmit={(e) => {
              e.preventDefault();
              const d = new FormData(e.currentTarget);
              const entries = Array.from(d.entries())
                .map(([k, v]) => `${k}: ${v}`)
                .join("\\n");
              window.location.href = `mailto:lstuart@homescba.com?subject=New%20client%20inquiry&body=${encodeURIComponent(entries)}`;
            }}
          >
            <div className="grid gap-3 sm:grid-cols-2">
              <input name="name" placeholder="Full name" className="rounded-xl border border-neutral-300 px-3 py-2" required />
              <input name="phone" placeholder="Phone" className="rounded-xl border border-neutral-300 px-3 py-2" />
              <input name="email" type="email" placeholder="Email" className="rounded-xl border border-neutral-300 px-3 py-2" required />
              <select name="timeline" className="rounded-xl border border-neutral-300 px-3 py-2">
                <option>Timeline</option>
                <option>Now</option>
                <option>1 to 3 months</option>
                <option>3 to 6 months</option>
                <option>6 plus months</option>
              </select>
              <select name="preapproved" className="rounded-xl border border-neutral-300 px-3 py-2">
                <option>Pre approval</option>
                <option>Yes</option>
                <option>No</option>
              </select>
              <input name="price" placeholder="Target price" className="rounded-xl border border-neutral-300 px-3 py-2" />
              <textarea name="notes" placeholder="Tell me about your move" className="rounded-xl border border-neutral-300 px-3 py-2 sm:col-span-2" rows={4} />
            </div>
            <button type="submit" className="mt-4 w-full rounded-xl bg-indigo-600 px-4 py-3 font-semibold text-white hover:bg-indigo-700">Send</button>
            <p className="mt-2 text-xs text-neutral-500">Submitting opens your email app with the info prefilled. Replace this with your CRM or Formspree later.</p>
          </form>
        </div>
      </Container>
    </section>
  );
}

function MortgageCalculator() {
  const [price, setPrice] = useState(350000);
  const [downPct, setDownPct] = useState(5);
  const [rate, setRate] = useState(6.5);
  const [term, setTerm] = useState(30);
  const [taxes, setTaxes] = useState(2200);
  const [ins, setIns] = useState(1200);
  const [hoa, setHoa] = useState(0);

  const pmt = useMemo(() => {
    const loanAmt = price * (1 - downPct / 100);
    const monthly = rate / 100 / 12;
    const n = term * 12;
    const pAndI = monthly === 0 ? loanAmt / n : (loanAmt * monthly) / (1 - Math.pow(1 + monthly, -n));
    const esc = taxes / 12 + ins / 12 + hoa;
    return {
      loanAmt,
      pAndI,
      total: pAndI + esc,
    };
  }, [price, downPct, rate, term, taxes, ins, hoa]);

  return (
    <section id="calculator" className="py-16">
      <Container>
        <h2 className="text-2xl font-bold">Monthly payment estimate</h2>
        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm">
            <div className="grid gap-3 sm:grid-cols-2">
              <NumberInput label="Price" value={price} setValue={setPrice} prefix="$" />
              <NumberInput label="Down percent" value={downPct} setValue={setDownPct} suffix="%" />
              <NumberInput label="Rate" value={rate} setValue={setRate} suffix="%" />
              <NumberInput label="Term years" value={term} setValue={setTerm} />
              <NumberInput label="Yearly taxes" value={taxes} setValue={setTaxes} prefix="$" />
              <NumberInput label="Yearly insurance" value={ins} setValue={setIns} prefix="$" />
              <NumberInput label="Monthly HOA" value={hoa} setValue={setHoa} prefix="$" />
            </div>
          </div>
          <div className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm">
            <p className="text-sm text-neutral-600">Estimate</p>
            <p className="mt-1 text-4xl font-bold">{formatMoney(pmt.total)}<span className="text-base font-medium text-neutral-500"> per month</span></p>
            <div className="mt-4 space-y-2 text-sm">
              <Row label="Loan amount" value={formatMoney(pmt.loanAmt)} />
              <Row label="Principal and interest" value={formatMoney(pmt.pAndI)} />
              <Row label="Taxes + insurance + HOA" value={formatMoney(taxes / 12 + ins / 12 + hoa)} />
            </div>
            <p className="mt-4 text-xs text-neutral-500">This is an estimate. Rates can change. VA funding fee and PMI are not included. I can connect you with a lender for a full quote.</p>
          </div>
        </div>
      </Container>
    </section>
  );
}

function NumberInput({ label, value, setValue, prefix, suffix }) {
  return (
    <label className="text-sm">
      <span className="mb-1 block text-neutral-600">{label}</span>
      <div className="flex items-center rounded-xl border border-neutral-300 px-3 py-2">
        {prefix && <span className="mr-1 text-neutral-500">{prefix}</span>}
        <input
          type="number"
          className="w-full outline-none"
          value={value}
          onChange={(e) => setValue(Number(e.target.value))}
        />
        {suffix && <span className="ml-1 text-neutral-500">{suffix}</span>}
      </div>
    </label>
  );
}

function Row({ label, value }) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-neutral-600">{label}</span>
      <span className="font-medium">{value}</span>
    </div>
  );
}

function AboutMe() {
  return (
    <section className="bg-white py-16">
      <Container>
        <div className="grid gap-8 lg:grid-cols-3 lg:items-center">
          <div className="lg:col-span-2">
            <h2 className="text-2xl font-bold">About Liz</h2>
            <p className="mt-3 text-neutral-700">
              I am a full time Realtor serving Fayetteville, Fort Liberty, Raeford, Spring Lake, and nearby towns. I bring years of military leadership and clear communication to every deal. Whether you are buying your first home or selling to start a new chapter, my goal is a smooth close with strong terms.
            </p>
            <ul className="mt-4 grid gap-2 sm:grid-cols-2 text-sm text-neutral-700">
              <li>VA and military friendly</li>
              <li>New construction guidance</li>
              <li>Strong negotiation and updates</li>
              <li>Trusted vendor list for repairs and prep</li>
            </ul>
          </div>
          <div className="mx-auto h-48 w-48 overflow-hidden rounded-2xl bg-neutral-200 shadow">
            <img src="https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=1640&auto=format&fit=crop" alt="Liz headshot placeholder" className="h-full w-full object-cover" />
          </div>
        </div>
      </Container>
    </section>
  );
}

function FAQ() {
  const items = [
    { q: "How do we start?", a: "Book a free consult. We will talk goals, budget, and next steps so you feel clear." },
    { q: "Do you work with VA loans?", a: "Yes. I help with timing, closing costs, and strong offers that line up with VA rules." },
    { q: "Do you handle new construction?", a: "Yes. I support lot choice, design, walkthroughs, and punch lists." },
  ];
  return (
    <section id="reviews" className="bg-neutral-50 py-16">
      <Container>
        <h2 className="text-2xl font-bold">FAQ</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {items.map((it, i) => (
            <details key={i} className="group rounded-2xl border border-neutral-200 bg-white p-5 shadow-sm">
              <summary className="cursor-pointer list-none text-base font-semibold">
                <span className="mr-2">❓</span>{it.q}
              </summary>
              <p className="mt-2 text-sm text-neutral-700">{it.a}</p>
            </details>
          ))}
        </div>
      </Container>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-neutral-200 bg-white">
      <Container>
        <div className="grid gap-6 py-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="text-lg font-semibold">Contact</p>
            <p className="mt-2 text-sm text-neutral-700">Phone 910 364 3943</p>
            <p className="text-sm text-neutral-700">Email lstuart@homescba.com</p>
            <p className="text-sm text-neutral-700">Office Fayetteville NC</p>
          </div>
          <div>
            <p className="text-lg font-semibold">Areas</p>
            <ul className="mt-2 space-y-1 text-sm text-neutral-700">
              <li>Fayetteville</li>
              <li>Fort Liberty</li>
              <li>Raeford</li>
              <li>Spring Lake</li>
            </ul>
          </div>
          <div>
            <p className="text-lg font-semibold">Helpful links</p>
            <ul className="mt-2 space-y-1 text-sm text-neutral-700">
              <li><a className="hover:underline" href="#search">Search homes</a></li>
              <li><a className="hover:underline" href="#calculator">Payment estimate</a></li>
              <li><a className="hover:underline" href="#contact">Free consult</a></li>
            </ul>
          </div>
          <div>
            <p className="text-lg font-semibold">Brokerage</p>
            <p className="mt-2 text-sm text-neutral-700">Replace with your current brokerage and license info.</p>
            <p className="text-xs text-neutral-500 mt-2">Equal Housing Opportunity</p>
          </div>
        </div>
        <div className="flex flex-col sm:flex-row items-center justify-between border-t border-neutral-200 py-6 text-xs text-neutral-500">
          <p>© {new Date().getFullYear()} Liz Stuart. All rights reserved.</p>
          <p>This site does not store client data. Contact Liz directly for secure forms.</p>
        </div>
      </Container>
    </footer>
  );
}

function SchemaMarkup() {
  const json = {
    "@context": "https://schema.org",
    "@type": "RealEstateAgent",
    name: "Liz Stuart Real Estate",
    areaServed: ["Fayetteville", "Fort Liberty", "Raeford", "Spring Lake"],
    telephone: "+1-910-364-3943",
    email: "lstuart@homescba.com",
    url: "https://your-domain.com",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Fayetteville",
      addressRegion: "NC",
      addressCountry: "US",
    },
    openingHours: "Mo-Sa 08:00-19:00",
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(json) }} />;
}

function formatMoney(n) {
  return n.toLocaleString(undefined, { style: "currency", currency: "USD", maximumFractionDigits: 0 });
}
