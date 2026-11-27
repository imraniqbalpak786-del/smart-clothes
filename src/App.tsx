import { useCallback, useEffect, useRef, useState } from 'react';
import { CheckCircle2, Cpu, Droplets, ShieldCheck, Wind } from 'lucide-react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { CollectionSection } from './components/CollectionSection';
import { MotionFilmSection } from './components/MotionFilmSection';
import { TextileLabSection } from './components/TextileLabSection';
import { ReviewsSection } from './components/ReviewsSection';
import { QuickViewModal } from './components/QuickViewModal';
import { CartDrawer, CartItem } from './components/CartDrawer';
import { Footer } from './components/Footer';
import {
  GarmentCategory,
  GarmentSize,
  INITIAL_REVIEWS,
  PRODUCTS,
  Product,
  Review,
} from './data/catalog';

export default function App() {
  const [cart, setCart] = useState<CartItem[]>([
    { productId: 1, size: 'M', qty: 1 },
    { productId: 3, size: 'L', qty: 1 },
  ]);
  const [activeCategory, setActiveCategory] = useState<GarmentCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [reviews, setReviews] = useState<Review[]>(INITIAL_REVIEWS);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
    }, 3200);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const handleAddToCart = (productId: number, size: GarmentSize) => {
    setCart((prev) => {
      const existingIndex = prev.findIndex(
        (item) => item.productId === productId && item.size === size
      );
      if (existingIndex !== -1) {
        return prev.map((item, idx) =>
          idx === existingIndex ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [...prev, { productId, size, qty: 1 }];
    });
    const product = PRODUCTS.find((p) => p.id === productId);
    if (product) {
      showToast(`Added ${product.name} (${size}) to your bag`);
    }
  };

  const handleUpdateQty = (index: number, delta: number) => {
    setCart((prev) =>
      prev
        .map((item, idx) => (idx === index ? { ...item, qty: item.qty + delta } : item))
        .filter((item) => item.qty > 0)
    );
  };

  const handleRemoveItem = (index: number) => {
    setCart((prev) => prev.filter((_, idx) => idx !== index));
  };

  const handleResetFilters = () => {
    setActiveCategory('all');
    setSearchQuery('');
  };

  const handleAddReview = (newReview: Omit<Review, 'id' | 'date' | 'initials'>) => {
    const parts = newReview.name.split(/\s+/).filter(Boolean);
    const initials =
      parts.length >= 2
        ? `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase()
        : newReview.name.slice(0, 2).toUpperCase();

    setReviews((prev) => [
      {
        ...newReview,
        id: Date.now(),
        initials,
        date: 'Just now',
      },
      ...prev,
    ]);
    showToast('Thank you! Your verified review has been published.');
  };

  const totalBagCount = cart.reduce((sum, item) => sum + item.qty, 0);

  return (
    <div className="min-h-screen flex flex-col bg-alabaster text-obsidian">
      <Header
        cartCount={totalBagCount}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onOpenCart={() => setIsCartOpen(true)}
      />

      <main className="flex-1">
        <Hero />

        <div className="bg-stone border-y border-obsidian/10 py-4">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap justify-between items-center gap-4 text-xs font-mono text-obsidian/75">
            <span className="inline-flex items-center gap-2">
              <Cpu className="w-4 h-4 text-cobalt shrink-0" />
              Graphene Thermal Lining
            </span>
            <span className="inline-flex items-center gap-2">
              <Droplets className="w-4 h-4 text-cobalt shrink-0" />
              Lotus-Leaf Hydrophobic Finish
            </span>
            <span className="inline-flex items-center gap-2">
              <Wind className="w-4 h-4 text-cobalt shrink-0" />
              Laser-Perforated Airflow Zones
            </span>
            <span className="inline-flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-cobalt shrink-0" />
              Lifetime Fiber Guarantee
            </span>
          </div>
        </div>

        <CollectionSection
          activeCategory={activeCategory}
          searchQuery={searchQuery}
          onCategoryChange={setActiveCategory}
          onResetFilters={handleResetFilters}
          onQuickAdd={handleAddToCart}
          onOpenQuickView={setQuickViewProduct}
        />

        <MotionFilmSection />

        <TextileLabSection onOpenQuickView={setQuickViewProduct} />

        <ReviewsSection reviews={reviews} onAddReview={handleAddReview} />
      </main>

      <Footer
        onSubscribe={() => showToast('Welcome to Smart Clothes Atelier Dispatch.')}
      />

      <QuickViewModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
        onAddToCart={handleAddToCart}
      />

      <CartDrawer
        isOpen={isCartOpen}
        items={cart}
        onClose={() => setIsCartOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearCart={() => setCart([])}
        onNotify={showToast}
      />

      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 right-6 z-50 bg-obsidian text-alabaster px-5 py-3.5 rounded-xl shadow-2xl border border-white/15 flex items-center gap-2.5 text-sm"
        >
          <CheckCircle2 className="w-4 h-4 text-electric shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}
