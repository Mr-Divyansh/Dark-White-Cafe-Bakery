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
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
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
      className="fixed inset-0 z-50 flex justify-end bg-[#14110F]/60 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="WhatsApp Order Drawer"
      onClick={onClose}
    >
      <aside
        className="w-full max-w-md bg-[#F5EFE6] h-full flex flex-col border-l border-[#14110F]/15"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="px-6 h-16 bg-[#14110F] text-[#F5EFE6] flex items-center justify-between shrink-0">
          <div>
            <h2 className="font-display text-xl font-semibold text-white">WhatsApp Order</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close order drawer"
            className="p-2 -mr-2 text-[#D8CFC2] hover:text-white cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-6">
          {/* Selected items */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-xs font-semibold text-[#6A5E52] uppercase tracking-wider">
                Your Selection ({selectedItems.reduce((sum, entry) => sum + entry.qty, 0)})
              </h3>
              {selectedItems.length > 0 && (
                <button
                  type="button"
                  onClick={onClear}
                  className="text-xs text-[#8C5A34] hover:underline cursor-pointer"
                >
                  Clear all
                </button>
              )}
            </div>

            {selectedItems.length === 0 ? (
              <div className="p-5 bg-white border border-[#14110F]/10 text-sm text-[#574C41]">
                No items selected yet. You can add items from the menu, or send a quick WhatsApp
                inquiry directly below.
              </div>
            ) : (
              <ul className="divide-y divide-[#14110F]/10 bg-white border border-[#14110F]/10">
                {selectedItems.map(({ item, qty }) => (
                  <li key={item.id} className="p-3.5 flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-[#14110F] truncate">{item.name}</p>
                      <p className="text-xs text-[#6A5E52]">{formatMenuPrice(item.price)}</p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <div className="inline-flex items-center border border-[#14110F]/20 bg-[#FAF7F2]">
                        <button
                          type="button"
                          onClick={() => onDecrement(item.id)}
                          aria-label={`Decrease quantity of ${item.name}`}
                          className="w-8 h-8 inline-flex items-center justify-center hover:bg-[#14110F]/5 cursor-pointer"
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
                          className="w-8 h-8 inline-flex items-center justify-center hover:bg-[#14110F]/5 cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemove(item.id)}
                        aria-label={`Remove ${item.name}`}
                        className="p-1.5 text-[#7C6F62] hover:text-[#14110F] cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Customer details for pre-filled WhatsApp text */}
          <div className="space-y-4">
            <div>
              <p className="text-xs font-medium text-[#14110F] mb-2">Order Type</p>
              <div className="grid grid-cols-3 border border-[#14110F]/15 bg-white p-1">
                {(['Dine-in', 'Takeaway', 'Delivery'] as OrderType[]).map((type) => (
                  <button
                    key={type}
                    type="button"
                    onClick={() => setOrderType(type)}
                    className={`py-2 text-xs font-medium transition-colors cursor-pointer ${
                      orderType === type
                        ? 'bg-[#14110F] text-[#F5EFE6]'
                        : 'text-[#4F443A] hover:text-[#14110F]'
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label htmlFor="wa-name" className="block text-xs font-medium text-[#14110F] mb-1">
                Your name
              </label>
              <input
                id="wa-name"
                type="text"
                value={customerName}
                onChange={(event) => setCustomerName(event.target.value)}
                placeholder="e.g., Rohan"
                className="w-full px-3.5 py-2 text-sm bg-white border border-[#14110F]/18 text-[#14110F] focus:outline-none focus:border-[#14110F]"
              />
            </div>

            <div>
              <label htmlFor="wa-phone" className="block text-xs font-medium text-[#14110F] mb-1">
                Your phone number
              </label>
              <input
                id="wa-phone"
                type="tel"
                value={customerPhone}
                onChange={(event) => setCustomerPhone(event.target.value)}
                placeholder="+91 98XXX XXXXX"
                className="w-full px-3.5 py-2 text-sm bg-white border border-[#14110F]/18 text-[#14110F] focus:outline-none focus:border-[#14110F]"
              />
            </div>

            <div>
              <label htmlFor="wa-note" className="block text-xs font-medium text-[#14110F] mb-1">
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
                className="w-full px-3.5 py-2 text-sm bg-white border border-[#14110F]/18 text-[#14110F] focus:outline-none focus:border-[#14110F] resize-none"
              />
            </div>
          </div>

          <p className="text-xs text-[#6A5E52] leading-relaxed">
            Orders are sent directly via WhatsApp to{' '}
            <span className="font-medium text-[#14110F] tabular-nums">{BUSINESS.phoneDisplay}</span>{' '}
            (subject to owner verification). No online payment is collected on this site.
          </p>
        </div>

        <div className="p-5 bg-white border-t border-[#14110F]/12 space-y-2.5 shrink-0">
          <div className="flex items-center justify-between text-sm pb-1">
            <span className="text-[#574C41]">Total</span>
            <span className="font-semibold text-[#14110F] tabular-nums">
              {estimatedTotal !== null ? formatMenuPrice(estimatedTotal) : 'Confirmed on WhatsApp'}
            </span>
          </div>

          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 text-sm font-semibold bg-[#1E6B45] text-white hover:bg-[#195A3A] transition-colors"
          >
            <MessageCircle className="w-4 h-4" aria-hidden="true" />
            <span>Open WhatsApp to Order</span>
          </a>

          <button
            type="button"
            onClick={handleCopy}
            className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 text-xs font-medium border border-[#14110F]/20 text-[#14110F] hover:bg-[#F5EFE6] transition-colors cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5" aria-hidden="true" />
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
