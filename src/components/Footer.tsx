import { FormEvent, useState } from 'react';

interface FooterProps {
  onSubscribe: (email: string) => void;
}

export function Footer({ onSubscribe }: FooterProps) {
  const [email, setEmail] = useState('');

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!email.trim()) return;
    onSubscribe(email.trim());
    setEmail('');
  };

  return (
    <footer className="bg-obsidian text-alabaster pt-16 pb-10 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-14 border-b border-white/10">
          <div className="md:col-span-5 space-y-3">
            <span className="font-display font-extrabold text-xl tracking-tight text-alabaster block">
              SMART CLOTHES
            </span>
            <p className="text-alabaster/65 text-sm max-w-sm leading-relaxed">
              Pioneering adaptive textiles and architectural silhouettes. Engineered in Milan &amp; Tokyo for climate-resilient everyday luxury.
            </p>
          </div>

          <div className="md:col-span-3 space-y-3">
            <p className="font-mono text-xs text-alabaster/50">Collections</p>
            <ul className="space-y-2 text-sm text-alabaster/80">
              <li>
                <a href="#collection" className="hover:text-electric transition-colors">
                  Thermoregulating Outerwear
                </a>
              </li>
              <li>
                <a href="#collection" className="hover:text-electric transition-colors">
                  Merino-Carbon Knitwear
                </a>
              </li>
              <li>
                <a href="#collection" className="hover:text-electric transition-colors">
                  Kinetic Tailoring
                </a>
              </li>
              <li>
                <a href="#fabric-tech" className="hover:text-electric transition-colors">
                  Textile Lab Specs
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-3.5">
            <p className="font-mono text-xs text-alabaster/50">Atelier Dispatch</p>
            <p className="text-sm text-alabaster/75">
              Receive early access to limited-run textile drops and private runway films.
            </p>
            <form onSubmit={handleSubmit} className="flex gap-2">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                aria-label="Email address for Atelier Dispatch"
                className="w-full px-3.5 py-2.5 rounded-lg bg-white/10 border border-white/15 text-sm text-alabaster placeholder:text-alabaster/45 focus:outline-none focus:border-electric"
              />
              <button
                type="submit"
                className="px-5 py-2.5 rounded-lg bg-alabaster text-obsidian font-semibold text-sm hover:bg-electric transition-colors shrink-0"
              >
                Join
              </button>
            </form>
          </div>
        </div>

        <div className="pt-7 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-alabaster/45">
          <p>© 2026 Smart Clothes Atelier. All rights reserved.</p>
          <div className="flex flex-wrap gap-6">
            <a href="#fabric-tech" className="hover:text-alabaster transition-colors">
              Textile Patents
            </a>
            <a href="#collection" className="hover:text-alabaster transition-colors">
              Garment Care
            </a>
            <a href="#reviews" className="hover:text-alabaster transition-colors">
              Client Telemetry
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
