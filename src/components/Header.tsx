import { useState } from 'react';
import { Menu, Search, ShoppingBag, X } from 'lucide-react';

interface HeaderProps {
  cartCount: number;
  searchQuery: string;
  onSearchChange: (value: string) => void;
  onOpenCart: () => void;
}

export function Header({
  cartCount,
  searchQuery,
  onSearchChange,
  onOpenCart,
}: HeaderProps) {
  const [bannerVisible, setBannerVisible] = useState(true);
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <>
      {bannerVisible && (
        <div className="bg-obsidian text-alabaster h-9 px-4 flex items-center justify-center relative border-b border-white/10">
          <p className="text-xs font-mono tracking-wide truncate pr-8">
            AW26 Collection · Thermoregulating &amp; Hydro-Shield Garments · Complimentary Global Delivery
          </p>
          <button
            type="button"
            onClick={() => setBannerVisible(false)}
            aria-label="Dismiss announcement"
            className="absolute right-3 p-1 text-alabaster/60 hover:text-alabaster transition-colors focus-visible:outline-2 focus-visible:outline-electric"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      <header className="sticky top-0 z-40 bg-alabaster/90 backdrop-blur-xl border-b border-obsidian/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-8 h-16 sm:h-18">
            <div className="flex items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                aria-expanded={mobileMenuOpen}
                className="lg:hidden p-2 -ml-2 rounded-lg hover:bg-obsidian/5 transition-colors focus-visible:outline-2 focus-visible:outline-cobalt"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>

              <a
                href="#"
                className="font-display font-extrabold text-lg sm:text-xl tracking-tight text-obsidian whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-cobalt"
              >
                SMART CLOTHES
              </a>
            </div>

            <nav aria-label="Primary" className="hidden lg:flex items-center gap-8 text-sm font-medium text-obsidian/80">
              <a
                href="#collection"
                className="whitespace-nowrap shrink-0 py-1 hover:text-obsidian hover:underline underline-offset-4 transition-colors"
              >
                Collection
              </a>
              <a
                href="#runway-film"
                className="whitespace-nowrap shrink-0 py-1 hover:text-obsidian hover:underline underline-offset-4 transition-colors"
              >
                Motion Film
              </a>
              <a
                href="#fabric-tech"
                className="whitespace-nowrap shrink-0 py-1 hover:text-obsidian hover:underline underline-offset-4 transition-colors"
              >
                Textile Lab
              </a>
              <a
                href="#reviews"
                className="whitespace-nowrap shrink-0 py-1 hover:text-obsidian hover:underline underline-offset-4 transition-colors"
              >
                Reviews
              </a>
            </nav>

            <div className="flex items-center gap-2 sm:gap-3 shrink-0">
              <button
                type="button"
                onClick={() => setSearchOpen((prev) => !prev)}
                aria-label="Toggle catalog search"
                aria-expanded={searchOpen}
                className="p-2.5 rounded-lg text-obsidian/80 hover:text-obsidian hover:bg-obsidian/5 transition-colors focus-visible:outline-2 focus-visible:outline-cobalt"
              >
                <Search className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={onOpenCart}
                aria-label={`Open shopping bag with ${cartCount} items`}
                className="inline-flex items-center gap-2 bg-obsidian text-alabaster px-4 py-2 rounded-lg text-xs font-medium hover:bg-cobalt transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-cobalt"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Bag</span>
                <span className="font-mono tabular-nums font-bold text-alabaster/90">
                  ({cartCount})
                </span>
              </button>
            </div>
          </div>
        </div>

        {searchOpen && (
          <div className="border-t border-obsidian/10 bg-alabaster px-4 py-3.5">
            <div className="max-w-3xl mx-auto flex items-center gap-3">
              <Search className="w-4 h-4 text-obsidian/50 shrink-0" />
              <input
                type="text"
                autoFocus
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Escape') setSearchOpen(false);
                }}
                placeholder="Search thermoregulating coats, merino knits, graphene shells..."
                className="w-full bg-transparent text-sm text-obsidian focus:outline-none placeholder:text-obsidian/45"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => onSearchChange('')}
                  className="px-2 py-1 text-xs font-mono text-obsidian/60 hover:text-obsidian"
                >
                  Clear
                </button>
              )}
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                className="px-2.5 py-1 rounded border border-obsidian/15 text-xs font-mono text-obsidian/70 hover:bg-obsidian/5"
              >
                Close
              </button>
            </div>
          </div>
        )}

        {mobileMenuOpen && (
          <nav
            aria-label="Mobile"
            className="lg:hidden border-t border-obsidian/10 bg-alabaster px-6 py-5 space-y-3"
          >
            <a
              href="#collection"
              onClick={() => setMobileMenuOpen(false)}
              className="block font-display text-lg font-bold py-1.5 text-obsidian hover:text-cobalt"
            >
              Smart Collection
            </a>
            <a
              href="#runway-film"
              onClick={() => setMobileMenuOpen(false)}
              className="block font-display text-lg font-bold py-1.5 text-obsidian hover:text-cobalt"
            >
              Motion Film
            </a>
            <a
              href="#fabric-tech"
              onClick={() => setMobileMenuOpen(false)}
              className="block font-display text-lg font-bold py-1.5 text-obsidian hover:text-cobalt"
            >
              Textile Lab
            </a>
            <a
              href="#reviews"
              onClick={() => setMobileMenuOpen(false)}
              className="block font-display text-lg font-bold py-1.5 text-obsidian hover:text-cobalt"
            >
              Client Reviews
            </a>
          </nav>
        )}
      </header>
    </>
  );
}
