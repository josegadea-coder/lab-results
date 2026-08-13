import { ArrowRight, Cpu, Brain, Clock3, Sparkles, ShieldCheck, Mail } from 'lucide-react';

const technologyItems = [
  {
    title: 'Universal Detection',
    description: 'Detect viruses, bacteria, fungi, and parasites from a single sample with one unified workflow.',
    icon: Cpu
  },
  {
    title: 'AI-Powered Analysis',
    description: 'Leverage machine learning to interpret complex biomarker signals with confidence and precision.',
    icon: Brain
  },
  {
    title: 'Rapid Results',
    description: 'Deliver actionable diagnostics faster so clinicians can make informed decisions sooner.',
    icon: Clock3
  }
];

const steps = [
  { title: 'Collect Sample', description: 'Gather one sample using a streamlined protocol.', icon: ShieldCheck },
  { title: 'Analyze Biomarkers', description: 'Measure key biological signals that distinguish pathogens.', icon: Sparkles },
  { title: 'Identify Pathogen', description: 'Classify the infectious agent with broad-spectrum accuracy.', icon: Cpu },
  { title: 'Deliver Actionable Insights', description: 'Provide results that support confident next steps in care.', icon: ArrowRight }
];

const tags = ['Genomics', 'Diagnostics', 'AI'];

function App() {
  const handleSubmit = (event) => {
    event.preventDefault();
    const formData = new FormData(event.target);
    const name = formData.get('name') || '';
    const email = formData.get('email') || '';
    const organization = formData.get('organization') || '';
    const role = formData.get('role') || '';
    const message = formData.get('message') || '';
    const body = `Name: ${name}\nEmail: ${email}\nOrganization: ${organization}\nRole: ${role}\n\nMessage:\n${message}`;
    window.location.href = `mailto:info@clearbio.org?subject=${encodeURIComponent(
      'New Clear Website Inquiry'
    )}&body=${encodeURIComponent(body)}`;
  };

  return (
    <div className="min-h-screen bg-white text-slate-950 antialiased">
      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <a href="#home" className="text-2xl font-bold tracking-tight text-brand-dark">
            Clear
          </a>
          <div className="hidden items-center gap-10 md:flex">
            <nav className="flex gap-8 text-base text-slate-600">
              <a href="#home" className="transition hover:text-brand-dark">Home</a>
              <a href="#technology" className="transition hover:text-brand-dark">Technology</a>
              <a href="#vision" className="transition hover:text-brand-dark">Vision</a>
              <a href="#founder" className="transition hover:text-brand-dark">Founder</a>
              <a href="#contact" className="transition hover:text-brand-dark">Contact</a>
            </nav>
            <a
              href="#contact"
              className="rounded-full border border-brand-dark bg-brand-dark px-6 py-3 text-base font-medium text-white transition hover:bg-brand-dark/90"
            >
              Contact Us
            </a>
          </div>
          <a
            href="#contact"
            className="inline-flex items-center rounded-full border border-brand-dark bg-brand-dark px-5 py-3 text-base font-medium text-white transition hover:bg-brand-dark/90 md:hidden"
          >
            Contact Us
          </a>
        </div>
      </header>

      <main id="home" className="mx-auto max-w-7xl px-6 pb-24 pt-14">
        <section className="rounded-3xl border border-slate-200 bg-slate-50 p-12 shadow-sm md:p-20">
          <div className="max-w-3xl">
            <h1 className="text-5xl font-semibold tracking-tight text-slate-950 sm:text-6xl">
              Know What&apos;s Making You Sick.
            </h1>
            <p className="mt-8 mb-9 max-w-2xl text-xl leading-relaxed text-slate-700">
              Universal pathogen detection from a single sample.
            </p>
          </div>

          <div className="flex flex-col gap-4 sm:flex-row">
            <a
              href="#contact"
              className="inline-flex items-center justify-center rounded-full bg-brand-dark px-7 py-4 text-base font-semibold text-white transition hover:bg-brand-dark/90"
            >
              Contact Us
            </a>
            <a
              href="#technology"
              className="inline-flex items-center justify-center rounded-full border border-brand-dark px-7 py-4 text-base font-semibold text-brand-dark transition hover:bg-brand-dark/10 hover:text-brand-dark"
            >
              Learn More
            </a>
          </div>
        </section>

        <section id="technology" className="mt-20">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.35em] text-brand-dark">Technology</p>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
                One platform, complete pathogen insight.
              </h2>
            </div>
            <p className="max-w-2xl text-slate-700">
              Clear combines broad-spectrum detection, advanced analytics, and fast reporting to simplify diagnostics for modern healthcare teams.
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {technologyItems.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-dark/10 text-brand-dark">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-6 text-2xl font-semibold text-slate-950">{item.title}</h3>
                  <p className="mt-4 text-base text-slate-600">{item.description}</p>
                </div>
              );
            })}
          </div>
        </section>

        <section id="vision" className="mt-20 rounded-3xl border border-slate-200 bg-slate-50 px-8 py-12 sm:px-12">
          <div className="max-w-4xl">
            <p className="text-sm uppercase tracking-[0.35em] text-brand-dark">Vision</p>
            <h2 className="mt-5 text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl">
              Diagnostics should not be fragmented by pathogen type.
            </h2>
            <p className="mt-6 text-lg leading-8 text-slate-700">
              Today&apos;s diagnostics are split across flu, COVID, RSV, strep, and specialized pathogen tests. Clear&apos;s vision is a single platform that identifies a broad range of infectious agents from one sample, helping healthcare systems work faster and more effectively.
            </p>
          </div>
        </section>

        <section id="how-it-works" className="mt-20">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.35em] text-brand-dark">How It Works</p>
              <h2 className="mt-4 text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl">
                A clear path from sample to insight.
              </h2>
            </div>
            <p className="max-w-2xl text-slate-700">
              Every step is designed around broad detection, clean analysis, and output clinicians can act on.
            </p>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
            {steps.map((step) => {
              const Icon = step.icon;
              return (
                <div key={step.title} className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-dark/10 text-brand-dark">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-6 text-2xl font-semibold text-slate-950">{step.title}</h3>
                  <p className="mt-4 text-base text-slate-600">{step.description}</p>
                </div>
              );
            })}
          </div>
        </section>

        <section id="founder" className="mt-20">
          <div className="mb-12 text-center">
            <p className="text-sm uppercase tracking-[0.35em] text-brand-dark">Founder</p>
            <h2 className="mt-4 text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl">
              Building the future of universal pathogen detection.
            </h2>
          </div>

          <div className="mx-auto max-w-2xl rounded-3xl border border-slate-200 bg-white p-8 shadow-sm sm:p-12">
            <div>
              <h3 className="text-3xl font-semibold text-slate-950">Jose Gadea</h3>
              <p className="mt-2 text-sm uppercase tracking-[0.25em] text-slate-600">Founder & CEO • UC Berkeley Microbial Biology</p>
              <p className="mt-6 text-base leading-8 text-slate-700">
                Jose Gadea is a UC Berkeley Microbial Biology student focused on genomics, diagnostics, and infectious disease detection. Through Clear, he is building technologies aimed at making pathogen identification faster, more accessible, and more comprehensive for healthcare systems worldwide.
              </p>
              <div className="mt-8 flex flex-wrap gap-2">
                <span className="inline-flex items-center rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-medium text-slate-700">
                  Genomics
                </span>
                <span className="inline-flex items-center rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-medium text-slate-700">
                  Diagnostics
                </span>
                <span className="inline-flex items-center rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-medium text-slate-700">
                  AI
                </span>
              </div>
            </div>
          </div>
        </section>

        <section id="market" className="mt-20">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.35em] text-brand-dark">Market Opportunity</p>
              <h2 className="mt-4 text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl">
                A large and urgent market for better detection.
              </h2>
            </div>
            <p className="max-w-2xl text-slate-700">
              Clear targets diagnostics, clinical decision support, and public health surveillance in a market craving faster, broader pathogen intelligence.
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
              <p className="text-5xl font-semibold text-brand-dark">$80B+</p>
              <p className="mt-4 text-slate-600">Diagnostics market opportunity for comprehensive infectious disease testing.</p>
            </div>
            <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
              <p className="text-5xl font-semibold text-brand-dark">Faster</p>
              <p className="mt-4 text-slate-600">Decisions that move from sample to insight with speed and clarity.</p>
            </div>
            <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
              <p className="text-5xl font-semibold text-brand-dark">Global</p>
              <p className="mt-4 text-slate-600">Demand for infectious disease surveillance across healthcare systems worldwide.</p>
            </div>
          </div>
        </section>

        <section id="contact" className="mt-20 rounded-3xl border border-slate-200 bg-slate-50 px-8 py-14 sm:px-12">
          <div className="mx-auto max-w-3xl">
            <div className="flex items-center gap-3 text-brand-dark">
              <Mail className="h-5 w-5" />
              <span className="text-sm uppercase tracking-[0.35em]">Contact Us</span>
            </div>
            <h2 className="mt-5 text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl">
              Interested in Clear? Send us a message and we&apos;ll get back to you.
            </h2>
            <form className="mt-10 grid gap-6" onSubmit={handleSubmit}>
              <div className="grid gap-6 sm:grid-cols-2">
                <label className="space-y-2 text-sm text-slate-700">
                  <span>Name</span>
                  <input
                    name="name"
                    type="text"
                    required
                    className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-brand-dark focus:ring-2 focus:ring-brand-dark/20"
                  />
                </label>
                <label className="space-y-2 text-sm text-slate-700">
                  <span>Email</span>
                  <input
                    name="email"
                    type="email"
                    required
                    className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-brand-dark focus:ring-2 focus:ring-brand-dark/20"
                  />
                </label>
              </div>
              <div className="grid gap-6 sm:grid-cols-2">
                <label className="space-y-2 text-sm text-slate-700">
                  <span>Organization / Company</span>
                  <input
                    name="organization"
                    type="text"
                    className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-brand-dark focus:ring-2 focus:ring-brand-dark/20"
                  />
                </label>
                <label className="space-y-2 text-sm text-slate-700">
                  <span>Role</span>
                  <select
                    name="role"
                    className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-brand-dark focus:ring-2 focus:ring-brand-dark/20"
                  >
                    <option>Researcher</option>
                    <option>Clinician</option>
                    <option>Student</option>
                    <option>Investor</option>
                    <option>Industry Partner</option>
                    <option>Other</option>
                  </select>
                </label>
              </div>
              <label className="space-y-2 text-sm text-slate-700">
                <span>Message</span>
                <textarea
                  name="message"
                  rows="5"
                  required
                  className="w-full rounded-3xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-brand-dark focus:ring-2 focus:ring-brand-dark/20"
                />
              </label>
              <button
                type="submit"
                className="inline-flex items-center justify-center rounded-full bg-brand-dark px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-dark/90"
              >
                Send Message
              </button>
            </form>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-200 py-8 text-center text-sm text-slate-500">
        © 2026 Clear. All rights reserved.
      </footer>
    </div>
  );
}

export default App;
