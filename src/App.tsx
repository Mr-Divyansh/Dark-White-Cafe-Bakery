import { MessageCircle } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { GallerySection } from './components/GallerySection';
import { HeroSection } from './components/HeroSection';
import { MenuSection } from './components/MenuSection';
import { Navbar } from './components/Navbar';
import { ReviewsSection } from './components/ReviewsSection';
import { WhatsAppOrderDrawer } from './components/WhatsAppOrderDrawer';
import type { MenuItemConfig } from './config/menu';

const ORDER_STORAGE_KEY = 'dw_aligarh_whatsapp_order_v1';

function loadQuantities(): Record<string, number> {
  try {
    const raw = window.localStorage.getItem(ORDER_STORAGE_KEY);
    return raw ? (JSON.parse(raw) as Record<string, number>) : {};
  } catch {
    return {};
  }
}

export function App() {
  const [quantities, setQuantities] = useState<Record<string, number>>(loadQuantities);
  const [orderOpen, setOrderOpen] = useState(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(ORDER_STORAGE_KEY, JSON.stringify(quantities));
    } catch {
      // Ignore storage quota errors
    }
  }, [quantities]);

  const orderCount = useMemo(
    () => Object.values(quantities).reduce((sum, count) => sum + count, 0),
    [quantities],
  );

  const handleAdd = (item: MenuItemConfig) => {
    setQuantities((prev) => ({
      ...prev,
      [item.id]: Math.min(20, (prev[item.id] ?? 0) + 1),
    }));
  };

  const handleIncrement = (itemId: string) => {
    setQuantities((prev) => ({
      ...prev,
      [itemId]: Math.min(20, (prev[itemId] ?? 0) + 1),
    }));
  };

  const handleDecrement = (itemId: string) => {
    setQuantities((prev) => {
      const next = (prev[itemId] ?? 0) - 1;
      if (next <= 0) {
        const copy = { ...prev };
        delete copy[itemId];
        return copy;
      }
      return { ...prev, [itemId]: next };
    });
  };

  const handleRemove = (itemId: string) => {
    setQuantities((prev) => {
      const copy = { ...prev };
      delete copy[itemId];
      return copy;
    });
  };

  const handleClear = () => setQuantities({});

  return (
    <div className="min-h-screen flex flex-col bg-[#F5EFE6] text-[#14110F]">
      <Navbar orderCount={orderCount} onOpenOrder={() => setOrderOpen(true)} />

      <main className="flex-1">
        <HeroSection
          onOrderNow={() => setOrderOpen(true)}
          onAddItem={(item) => {
            handleAdd(item);
            setOrderOpen(true);
          }}
        />

        <AboutSection />

        <MenuSection
          quantities={quantities}
          onAdd={handleAdd}
          onDecrement={handleDecrement}
          onOpenOrder={() => setOrderOpen(true)}
        />

        <ReviewsSection />

        <GallerySection />

        <ContactSection onOpenOrder={() => setOrderOpen(true)} />
      </main>

      <Footer />

      {/* Compact floating WhatsApp order button */}
      <button
        type="button"
        onClick={() => setOrderOpen(true)}
        aria-label={`Open WhatsApp order${orderCount > 0 ? `, ${orderCount} items` : ''}`}
        className="fixed bottom-5 right-5 z-30 inline-flex items-center gap-2 h-12 px-4 bg-[#1E6B45] text-white shadow-lg hover:bg-[#195A3A] transition-transform duration-150 hover:scale-[1.03] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14110F] focus-visible:ring-offset-2"
      >
        <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
        <span className="text-sm font-medium whitespace-nowrap">
          WhatsApp{orderCount > 0 ? ` (${orderCount})` : ''}
        </span>
      </button>

      <WhatsAppOrderDrawer
        open={orderOpen}
        quantities={quantities}
        onClose={() => setOrderOpen(false)}
        onIncrement={handleIncrement}
        onDecrement={handleDecrement}
        onRemove={handleRemove}
        onClear={handleClear}
      />
    </div>
  );
}

export default App;
