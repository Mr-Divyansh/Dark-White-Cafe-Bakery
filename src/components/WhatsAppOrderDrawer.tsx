import { Check, Copy, MessageCircle, Minus, Plus, Trash2, X } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { BUSINESS } from '../config/business';
import { MENU_ITEMS, formatMenuPrice } from '../config/menu';

interface WhatsAppOrderDrawerProps {
  open: boolean;
  quantities: Record<string, number>;
  onClose: () => void;
  onIncrement: (itemId: string) => void;
  onDecrement: (itemId: string) => void;
  onRemove: (itemId: string) => void;
  onClear: () => void;
}

type OrderType = 'Dine-in' | 'Takeaway' | 'Delivery';

export function WhatsAppOrderDrawer({
  open,
  quantities,
  onClose,
  onIncrement,
  onDecrement,
  onRemove,
  onClear,
}: WhatsAppOrderDrawerProps) {
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [orderType, setOrderType] = useState<OrderType>('Takeaway');
  const [addressOrNote, setAddressOrNote] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  const selectedItems = useMemo(
    () =>
      MENU_ITEMS.filter((item) => (quantities[item.id] ?? 0) > 0).map((item) => ({
        item,
        qty: quantities[item.id],
      })),
    [quantities],
  );

  const hasAllVerifiedPrices =
    selectedItems.length > 0 && selectedItems.every(({ item }) => item.price !== null);
  const estimatedTotal = hasAllVerifiedPrices
    ? selectedItems.reduce((sum, { item, qty }) => sum + (item.price ?? 0) * qty, 0)
    : null;

  const whatsappMessage = useMemo(() => {
    const lines: string[] = [
      `Hello ${BUSINESS.name}, I would like to place an order:`,
      '',
    ];

    if (selectedItems.length > 0) {
      lines.push('Selected Items:');
      selectedItems.forEach(({ item, qty }) => {
        const priceLabel =
          item.price !== null ? ` (${formatMenuPrice(item.price)} each)` : ' (Price on Request)';
        lines.push(`- ${qty} x ${item.name}${priceLabel}`);
      });
      if (estimatedTotal !== null) {
        lines.push('', `Estimated Total: ${formatMenuPrice(estimatedTotal)}`);
      } else {
        lines.push('', 'Please confirm item prices and total amount.');
      }
    } else {
      lines.push('I would like to inquire about today’s menu and availability.');
    }

    lines.push('', `Order Type: ${orderType}`);
    if (customerName.trim()) lines.push(`Name: ${customerName.trim()}`);
    if (customerPhone.trim()) lines.push(`Phone: ${customerPhone.trim()}`);
    if (addressOrNote.trim()) {
      const label = orderType === 'Delivery' ? 'Delivery Address' : 'Notes / Preferred Time';
      lines.push(`${label}: ${addressOrNote.trim()}`);
    }

    return lines.join('\n');
  }, [selectedItems, estimatedTotal, orderType, customerName, customerPhone, addressOrNote]);

  const whatsappHref = `https://wa.me/${BUSINESS.whatsappNumber}?text=${encodeURIComponent(
    whatsappMessage,
  )}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(whatsappMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard API may be unavailable in restricted contexts
    }
  };

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#1B1410]/65 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="WhatsApp Order Drawer"
      onClick={onClose}
    >
      <aside
        className="animate-drawer-in w-full max-w-md bg-[#FAF7F1] h-[100dvh] flex flex-col border-l border-[#B5935B]/25 shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="px-5 sm:px-6 h-16 bg-[#1B1410] text-[#FAF7F1] flex items-center justify-between shrink-0">
          <h2 className="font-display text-xl font-semibold text-white">WhatsApp Order</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close order drawer"
            className="w-10 h-10 -mr-2 inline-flex items-center justify-center text-[#D7CBB8] hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto overscroll-contain px-5 sm:px-6 py-5 space-y-6">
          <div>
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-xs font-semibold text-[#6E6053] tracking-wide">
                Your Selection ({selectedItems.reduce((sum, entry) => sum + entry.qty, 0)})
              </h3>
              {selectedItems.length > 0 && (
                <button
                  type="button"
                  onClick={onClear}
                  className="text-xs font-medium text-[#2F3E32] hover:underline cursor-pointer"
                >
                  Clear all
                </button>
              )}
            </div>

            {selectedItems.length === 0 ? (
              <div className="p-5 bg-white border border-[#1B1410]/10 text-sm text-[#54463C] leading-relaxed">
                No items selected yet. Add dishes from the menu, or send a quick WhatsApp message
                to check today’s availability.
              </div>
            ) : (
              <ul className="divide-y divide-[#1B1410]/10 bg-white border border-[#1B1410]/10">
                {selectedItems.map(({ item, qty }) => (
                  <li key={item.id} className="p-3.5 flex items-center gap-3">
                    <img
                      src={item.image}
                      alt={item.name}
                      referrerPolicy="no-referrer"
                      className="w-12 h-12 object-cover shrink-0 bg-[#E7DCCB]"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-[#1B1410] truncate">{item.name}</p>
                      <p className="text-xs text-[#6E6053]">{formatMenuPrice(item.price)}</p>
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <div className="inline-flex items-center border border-[#1B1410]/20 bg-[#FAF7F1]">
                        <button
                          type="button"
                          onClick={() => onDecrement(item.id)}
                          aria-label={`Decrease quantity of ${item.name}`}
                          className="w-8 h-9 inline-flex items-center justify-center hover:bg-[#1B1410]/5 cursor-pointer"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="w-6 text-center text-xs font-semibold tabular-nums">
                          {qty}
                        </span>
                        <button
                          type="button"
                          onClick={() => onIncrement(item.id)}
                          aria-label={`Increase quantity of ${item.name}`}
                          className="w-8 h-9 inline-flex items-center justify-center hover:bg-[#1B1410]/5 cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemove(item.id)}
                        aria-label={`Remove ${item.name}`}
                        className="p-1.5 text-[#7E7062] hover:text-[#1B1410] cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="space-y-4">
            <div>
              <p className="text-xs font-medium text-[#1B1410] mb-2">Order Type</p>
              <div className="grid grid-cols-3 border border-[#1B1410]/15 bg-white p-1">
                {(['Dine-in', 'Takeaway', 'Delivery'] as OrderType[]).map((type) => (
                  <button
                    key={type}
                    type="button"
                    onClick={() => setOrderType(type)}
                    className={`min-h-[40px] text-xs font-medium transition-colors cursor-pointer ${
                      orderType === type
                        ? 'bg-[#2F3E32] text-[#FAF7F1]'
                        : 'text-[#54463C] hover:text-[#1B1410]'
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label htmlFor="wa-name" className="block text-xs font-medium text-[#1B1410] mb-1">
                Your name
              </label>
              <input
                id="wa-name"
                type="text"
                value={customerName}
                onChange={(event) => setCustomerName(event.target.value)}
                placeholder="e.g., Rohan"
                className="w-full min-h-[44px] px-3.5 text-sm bg-white border border-[#1B1410]/18 text-[#1B1410] focus:outline-none focus:border-[#2F3E32]"
              />
            </div>

            <div>
              <label htmlFor="wa-phone" className="block text-xs font-medium text-[#1B1410] mb-1">
                Your phone number
              </label>
              <input
                id="wa-phone"
                type="tel"
                value={customerPhone}
                onChange={(event) => setCustomerPhone(event.target.value)}
                placeholder="+91 98XXX XXXXX"
                className="w-full min-h-[44px] px-3.5 text-sm bg-white border border-[#1B1410]/18 text-[#1B1410] focus:outline-none focus:border-[#2F3E32]"
              />
            </div>

            <div>
              <label htmlFor="wa-note" className="block text-xs font-medium text-[#1B1410] mb-1">
                {orderType === 'Delivery'
                  ? 'Delivery address'
                  : 'Preferred time or special note'}
              </label>
              <textarea
                id="wa-note"
                rows={2}
                value={addressOrNote}
                onChange={(event) => setAddressOrNote(event.target.value)}
                placeholder={
                  orderType === 'Delivery'
                    ? 'Nearby landmark, street, area'
                    : 'e.g., Ready by 6:30 PM, extra chutney'
                }
                className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#1B1410]/18 text-[#1B1410] focus:outline-none focus:border-[#2F3E32] resize-none"
              />
            </div>
          </div>

          <p className="text-xs text-[#6E6053] leading-relaxed">
            Sent directly via WhatsApp to{' '}
            <span className="font-semibold text-[#1B1410] tabular-nums">
              {BUSINESS.phoneDisplay}
            </span>{' '}
            (subject to owner verification). No fake online payment is processed here.
          </p>
        </div>

        <div className="p-4 sm:p-5 bg-white border-t border-[#1B1410]/12 space-y-2.5 shrink-0">
          <div className="flex items-center justify-between text-sm pb-1">
            <span className="text-[#54463C]">Total</span>
            <span className="font-semibold text-[#1B1410] tabular-nums">
              {estimatedTotal !== null ? formatMenuPrice(estimatedTotal) : 'Confirmed on WhatsApp'}
            </span>
          </div>

          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full min-h-[46px] inline-flex items-center justify-center gap-2 px-4 text-sm font-semibold bg-[#2F3E32] text-white hover:bg-[#253228] transition-colors active:scale-[0.99]"
          >
            <MessageCircle className="w-4 h-4" aria-hidden="true" />
            <span>Open WhatsApp to Order</span>
          </a>

          <button
            type="button"
            onClick={handleCopy}
            className="w-full min-h-[42px] inline-flex items-center justify-center gap-2 px-4 text-xs font-medium border border-[#1B1410]/20 text-[#1B1410] hover:bg-[#FAF7F1] transition-colors cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-[#2F3E32]" aria-hidden="true" />
                <span>Order Message Copied</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Copy Order Message</span>
              </>
            )}
          </button>
        </div>
      </aside>
    </div>
  );
}
