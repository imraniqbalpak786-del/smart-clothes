import { Eye, Plus } from 'lucide-react';
import { GarmentCategory, GarmentSize, PRODUCTS, Product } from '../data/catalog';

interface CollectionSectionProps {
  activeCategory: GarmentCategory;
  searchQuery: string;
  onCategoryChange: (category: GarmentCategory) => void;
  onResetFilters: () => void;
  onQuickAdd: (productId: number, size: GarmentSize) => void;
  onOpenQuickView: (product: Product) => void;
}

const FILTER_OPTIONS: { id: GarmentCategory; label: string }[] = [
  { id: 'all', label: 'All Pieces (8)' },
  { id: 'outerwear', label: 'Outerwear' },
  { id: 'knitwear', label: 'Smart-Tech Knit' },
  { id: 'tailored', label: 'Kinetic Tailored' },
];

export function CollectionSection({
  activeCategory,
  searchQuery,
  onCategoryChange,
  onResetFilters,
  onQuickAdd,
  onOpenQuickView,
}: CollectionSectionProps) {
  const filteredProducts = PRODUCTS.filter((product) => {
    const matchesCategory = activeCategory === 'all' || product.category === activeCategory;
    const query = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !query ||
      product.name.toLowerCase().includes(query) ||
      product.spec.toLowerCase().includes(query) ||
      product.categoryLabel.toLowerCase().includes(query);
    return matchesCategory && matchesSearch;
  });

  return (
    <section id="collection" className="py-20 sm:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <div>
          <p className="font-mono text-xs text-cobalt font-bold tracking-wide">
            01. Curated Wardrobe
          </p>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl tracking-tight mt-2 text-obsidian">
            The Smart Collection
          </h2>
        </div>

        <div
          role="tablist"
          aria-label="Filter garments by category"
          className="inline-flex flex-wrap items-center gap-1 p-1 bg-stone rounded-lg"
        >
          {FILTER_OPTIONS.map((option) => {
            const isActive = activeCategory === option.id;
            return (
              <button
                key={option.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onCategoryChange(option.id)}
                className={`px-3.5 py-2 rounded-md text-xs font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-cobalt ${
                  isActive
                    ? 'bg-obsidian text-alabaster shadow-sm'
                    : 'text-obsidian/70 hover:text-obsidian'
                }`}
              >
                {option.label}
              </button>
            );
          })}
        </div>
      </div>

      {filteredProducts.length === 0 ? (
        <div className="text-center py-16 px-6 bg-stone/50 rounded-xl border border-obsidian/10">
          <p className="font-display font-bold text-xl text-obsidian">
            No garments match your search criteria.
          </p>
          <p className="text-sm text-obsidian/65 mt-2">
            Try clearing your filter or searching for parka, merino, or tailored.
          </p>
          <button
            type="button"
            onClick={onResetFilters}
            className="mt-5 px-5 py-2.5 rounded-lg bg-obsidian text-alabaster text-xs font-medium hover:bg-cobalt transition-colors"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10">
          {filteredProducts.map((product) => (
            <article
              key={product.id}
              className="group flex flex-col justify-between transition-transform duration-200 hover:-translate-y-0.5"
            >
              <div>
                <div className="relative aspect-[3/4] rounded-xl overflow-hidden bg-stone border border-obsidian/10 mb-4">
                  <img
                    src={product.imgPrimary}
                    alt={product.name}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-opacity duration-300 group-hover:opacity-0"
                  />
                  <img
                    src={product.imgHover}
                    alt={`${product.name} alternate view`}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  />

                  <div className="absolute inset-x-3 bottom-3 flex gap-2 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:translate-y-0 group-focus-within:opacity-100 transition-all duration-200">
                    <button
                      type="button"
                      onClick={() => onQuickAdd(product.id, 'M')}
                      className="flex-1 inline-flex items-center justify-center gap-1.5 bg-obsidian text-alabaster hover:bg-cobalt py-2.5 px-3 rounded-lg text-xs font-semibold transition-colors shadow-sm whitespace-nowrap"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Quick Add (M)</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onOpenQuickView(product)}
                      aria-label={`Quick view ${product.name}`}
                      className="p-2.5 rounded-lg bg-alabaster/95 text-obsidian hover:bg-obsidian hover:text-alabaster transition-colors shadow-sm"
                    >
                      <Eye className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div className="space-y-1">
                  <p className="text-xs text-obsidian/55 font-medium">
                    {product.categoryLabel} · {product.tag}
                  </p>
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="font-display font-bold text-base text-obsidian group-hover:text-cobalt transition-colors">
                      <button
                        type="button"
                        onClick={() => onOpenQuickView(product)}
                        className="text-left focus-visible:outline-2 focus-visible:outline-cobalt"
                      >
                        {product.name}
                      </button>
                    </h3>
                    <span className="font-mono tabular-nums font-bold text-sm text-obsidian shrink-0">
                      ${product.price}
                    </span>
                  </div>
                  <p className="text-xs text-obsidian/65 line-clamp-1">{product.spec}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
