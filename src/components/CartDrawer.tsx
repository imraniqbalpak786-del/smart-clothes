import { useEffect, useState } from 'react';
import { ArrowRight, CheckCircle2, Minus, Plus, ShoppingBag, X } from 'lucide-react';
import { GarmentSize, PRODUCTS } from '../data/catalog';

export interface CartItem {
  productId: number;
  size: GarmentSize;
  qty: number;
}

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (index: number, delta: number) => void;
  onRemoveItem: (index: number) => void;
  onClearCart: () => void;
  onNotify: (message: string) => void;
}

export function CartDrawer({
  isOpen,
  items,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
  onNotify,
}: CartDrawerProps) {
  const [confirmedOrder, setConfirmedOrder] = useState<{
    orderNumber: string;
    total: number;
    itemCount: number;
  } | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const subtotal = items.reduce((sum, item) => {
    const product = PRODUCTS.find((p) => p.id === item.productId);
    return product ? sum + product.price * item.qty : sum;
  }, 0);

  const totalItems = items.reduce((sum, item) => sum + item.qty, 0);

  const handleCheckout = () => {
    if (items.length === 0) {
      onNotify('Add garments to your bag before checking out.');
      return;
    }
    setConfirmedOrder({
      orderNumber: `SC-${Math.floor(1040 + Math.random() * 900)}`,
      total: subtotal,
      itemCount: totalItems,
    });
    onClearCart();
    onNotify('Order confirmed. Express atelier dispatch initiated.');
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Bag"
      onClick={onClose}
      className="fixed inset-0 z-50 flex justify-end bg-obsidian/60 backdrop-blur-sm"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-alabaster text-obsidian w-full max-w-md h-full flex flex-col justify-between shadow-2xl"
      >
        <div className="p-6 border-b border-obsidian/10 flex items-center justify-between">
          <div>
            <h3 className="font-display font-extrabold text-xl">Your Bag</h3>
            <p className="font-mono text-xs text-obsidian/60">
              Complimentary Express Carbon-Neutral Shipping
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close shopping bag"
            className="p-2 rounded-lg hover:bg-obsidian/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {confirmedOrder ? (
            <div className="bg-stone/60 border border-obsidian/10 rounded-xl p-6 space-y-4 text-center my-8">
              <CheckCircle2 className="w-10 h-10 text-emerald-700 mx-auto" />
              <div className="space-y-1">
                <p className="font-mono text-xs text-emerald-800 font-bold">
                  Order #{confirmedOrder.orderNumber} Confirmed
                </p>
                <h4 className="font-display font-bold text-xl text-obsidian">
                  Preparing Atelier Shipment
                </h4>
              </div>
              <p className="text-sm text-obsidian/70">
                {confirmedOrder.itemCount} garment{confirmedOrder.itemCount === 1 ? '' : 's'} · Total{' '}
                <span className="font-mono tabular-nums font-bold text-obsidian">
                  ${confirmedOrder.total.toLocaleString()}
                </span>
              </p>
              <button
                type="button"
                onClick={() => {
                  setConfirmedOrder(null);
                  onClose();
                }}
                className="w-full py-3 rounded-lg bg-obsidian text-alabaster text-sm font-semibold hover:bg-cobalt transition-colors"
              >
                Continue Exploring
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="text-center py-20 space-y-3">
              <ShoppingBag className="w-10 h-10 mx-auto text-obsidian/30" />
              <p className="font-display font-bold text-lg text-obsidian">
                Your bag is currently empty
              </p>
              <p className="text-xs text-obsidian/60">
                Explore our thermoregulating outerwear and knits.
              </p>
            </div>
          ) : (
            items.map((item, idx) => {
              const product = PRODUCTS.find((p) => p.id === item.productId);
              if (!product) return null;
              return (
                <div
                  key={`${item.productId}-${item.size}`}
                  className="flex gap-4 bg-stone/50 p-3.5 rounded-xl border border-obsidian/10"
                >
                  <img
                    src={product.imgPrimary}
                    alt={product.name}
                    referrerPolicy="no-referrer"
                    className="w-20 h-24 rounded-lg object-cover shrink-0"
                  />
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-start gap-2">
                        <h4 className="font-display font-bold text-sm leading-snug">
                          {product.name}
                        </h4>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(idx)}
                          className="text-obsidian/50 hover:text-obsidian text-xs font-mono shrink-0"
                        >
                          Remove
                        </button>
                      </div>
                      <p className="font-mono text-xs text-obsidian/60 mt-0.5">Size: {item.size}</p>
                    </div>
                    <div className="flex items-center justify-between mt-2">
                      <div className="inline-flex items-center gap-2 bg-alabaster rounded-lg border border-obsidian/15 px-2 py-1">
                        <button
                          type="button"
                          aria-label={`Decrease quantity of ${product.name}`}
                          onClick={() => onUpdateQty(idx, -1)}
                          className="w-5 h-5 flex items-center justify-center text-obsidian/80 hover:text-obsidian"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="font-mono tabular-nums text-xs font-bold px-1">
                          {item.qty}
                        </span>
                        <button
                          type="button"
                          aria-label={`Increase quantity of ${product.name}`}
                          onClick={() => onUpdateQty(idx, 1)}
                          className="w-5 h-5 flex items-center justify-center text-obsidian/80 hover:text-obsidian"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                      <span className="font-mono tabular-nums font-bold text-sm">
                        ${(product.price * item.qty).toLocaleString()}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {!confirmedOrder && (
          <div className="p-6 border-t border-obsidian/10 bg-stone/50 space-y-4">
            <div className="flex items-center justify-between text-sm">
              <span className="font-mono text-obsidian/70">Subtotal</span>
              <span className="font-display font-extrabold tabular-nums text-2xl">
                ${subtotal.toLocaleString()}
              </span>
            </div>
            <button
              type="button"
              onClick={handleCheckout}
              className="w-full py-3.5 rounded-lg bg-obsidian text-alabaster font-semibold text-sm hover:bg-cobalt transition-colors inline-flex items-center justify-center gap-2"
            >
              <span>Proceed to Express Checkout</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
