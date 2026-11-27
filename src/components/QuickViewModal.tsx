import { useEffect, useState } from 'react';
import { ShoppingBag, X } from 'lucide-react';
import { GarmentSize, Product } from '../data/catalog';

interface QuickViewModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (productId: number, size: GarmentSize) => void;
}

const SIZES: GarmentSize[] = ['S', 'M', 'L', 'XL'];

export function QuickViewModal({ product, onClose, onAddToCart }: QuickViewModalProps) {
  const [selectedSize, setSelectedSize] = useState<GarmentSize>('M');

  useEffect(() => {
    setSelectedSize('M');
  }, [product?.id]);

  useEffect(() => {
    if (!product) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [product, onClose]);

  if (!product) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="quickview-title"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-obsidian/75 backdrop-blur-sm"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-alabaster text-obsidian rounded-2xl max-w-3xl w-full overflow-hidden shadow-2xl border border-obsidian/10 grid grid-cols-1 md:grid-cols-2 relative"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close product preview"
          className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-alabaster/90 backdrop-blur border border-obsidian/15 flex items-center justify-center hover:bg-obsidian hover:text-alabaster transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="aspect-[4/5] md:aspect-auto bg-stone">
          <img
            src={product.imgPrimary}
            alt={product.name}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
        </div>

        <div className="p-6 sm:p-8 flex flex-col justify-between space-y-6">
          <div className="space-y-3">
            <p className="font-mono text-xs text-cobalt font-bold">
              {product.categoryLabel} · {product.tag}
            </p>
            <h3 id="quickview-title" className="font-display font-extrabold text-2xl sm:text-3xl leading-tight">
              {product.name}
            </h3>
            <p className="font-mono tabular-nums text-xl font-bold">${product.price}</p>
            <p className="text-sm text-obsidian/75 leading-relaxed pt-1">{product.desc}</p>

            <div className="pt-3">
              <p className="font-mono text-xs text-obsidian/60 mb-2">Select Size</p>
              <div className="flex gap-2">
                {SIZES.map((size) => {
                  const isActive = selectedSize === size;
                  return (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setSelectedSize(size)}
                      className={`w-11 h-11 rounded-lg font-mono text-xs font-bold transition-colors ${
                        isActive
                          ? 'bg-obsidian text-alabaster'
                          : 'border border-obsidian/20 text-obsidian hover:border-obsidian'
                      }`}
                    >
                      {size}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="bg-stone/70 p-3.5 rounded-lg space-y-1">
              <p className="font-mono text-[11px] text-obsidian/55">Smart Textile Spec</p>
              <p className="text-xs font-medium text-obsidian">{product.spec}</p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              onAddToCart(product.id, selectedSize);
              onClose();
            }}
            className="w-full py-3.5 rounded-lg bg-obsidian text-alabaster font-semibold text-sm hover:bg-cobalt transition-colors inline-flex items-center justify-center gap-2"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>Add to Shopping Bag</span>
          </button>
        </div>
      </div>
    </div>
  );
}
