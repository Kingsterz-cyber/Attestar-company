import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { ShoppingBag, Plus, Minus, Trash2, Cog, ArrowUpRight, Check } from "lucide-react";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "./ui/dialog";
import { products, type Product } from "../lib/catalog";
import {
  addProduct,
  linePrice,
  orderMessage,
  orderTotals,
  quantityValue,
  restoreOrder,
  rwf,
  type OrderLine,
  type CustomPart,
} from "../lib/order";
import { submitContact } from "../lib/contact.functions";
import { contactSchema } from "../lib/contact-schema";
import { productWhatsAppUrl, whatsappUrl } from "../lib/whatsapp";
const OrderContext = createContext<{
  lines: OrderLine[];
  custom: CustomPart[];
  add: (id: string, q: number) => void;
  update: (id: string, q: number) => void;
  remove: (id: string) => void;
  addCustom: (c: CustomPart) => void;
  updateCustom: (id: string, q: number) => void;
  removeCustom: (id: string) => void;
  open: () => void;
} | null>(null);
export function useOrder() {
  const c = useContext(OrderContext);
  if (!c) throw new Error("Order provider missing");
  return c;
}
export function OrderProvider({ children }: { children: ReactNode }) {
  const [draft, setDraft] = useState<{ lines: OrderLine[]; custom: CustomPart[] }>({
    lines: [],
    custom: [],
  });
  const [ready, setReady] = useState(false),
    [open, setOpen] = useState(false);
  useEffect(() => {
    try {
      setDraft(restoreOrder(localStorage.getItem("attestar-order-v1")));
    } catch {}
    setReady(true);
  }, []);
  useEffect(() => {
    if (ready)
      try {
        localStorage.setItem("attestar-order-v1", JSON.stringify(draft));
      } catch {}
  }, [draft, ready]);
  return (
    <OrderContext.Provider
      value={{
        ...draft,
        add: (id, q) => setDraft((d) => ({ ...d, lines: addProduct(d.lines, id, q) })),
        update: (id, q) =>
          setDraft((d) => ({
            ...d,
            lines: d.lines.map((l) =>
              l.productId === id ? { ...l, quantity: quantityValue(q) } : l,
            ),
          })),
        remove: (id) =>
          setDraft((d) => ({ ...d, lines: d.lines.filter((l) => l.productId !== id) })),
        addCustom: (c) => {
          setDraft((d) => ({ ...d, custom: [...d.custom, c] }));
          setOpen(true);
        },
        updateCustom: (id, q) =>
          setDraft((d) => ({
            ...d,
            custom: d.custom.map((c) => (c.id === id ? { ...c, quantity: quantityValue(q) } : c)),
          })),
        removeCustom: (id) =>
          setDraft((d) => ({ ...d, custom: d.custom.filter((c) => c.id !== id) })),
        open: () => setOpen(true),
      }}
    >
      {children}
      <OrderDrawer open={open} onOpenChange={setOpen} />
    </OrderContext.Provider>
  );
}
export function OrderButton() {
  const order = useOrder();
  const count =
    order.lines.reduce((n, l) => n + l.quantity, 0) +
    order.custom.reduce((n, c) => n + c.quantity, 0);
  return (
    <button className="order-nav" aria-label={`Open order, ${count} units`} onClick={order.open}>
      <ShoppingBag size={19} />
      <span className="order-badge">{count}</span>
    </button>
  );
}
export function QuantityControl({
  value,
  onChange,
  label,
}: {
  value: number;
  onChange: (q: number) => void;
  label: string;
}) {
  return (
    <div className="order-quantity" role="group" aria-label={`Quantity for ${label}`}>
      <button
        type="button"
        aria-label={`Decrease ${label} quantity`}
        disabled={value <= 1}
        onClick={() => onChange(value - 1)}
      >
        <Minus size={14} />
      </button>
      <input
        type="number"
        min={1}
        max={1000000}
        step={1}
        aria-label={`${label} quantity`}
        value={value}
        onChange={(e) => onChange(quantityValue(Number(e.target.value)))}
      />
      <button
        type="button"
        aria-label={`Increase ${label} quantity`}
        disabled={value >= 1000000}
        onClick={() => onChange(value + 1)}
      >
        <Plus size={14} />
      </button>
    </div>
  );
}
export function ProductOrderControls({ product: p }: { product: Product }) {
  const order = useOrder();
  const [q, setQ] = useState(1),
    [added, setAdded] = useState(false);
  const price = linePrice(p, q, import.meta.env.DEV);
  return (
    <div className="product-order-controls">
      <div className="order-control-row">
        <QuantityControl
          value={q}
          onChange={(v) => {
            setQ(v);
            setAdded(false);
          }}
          label={p.name}
        />
        <span className="order-line-subtotal" aria-live="polite" key={q}>
          {price
            ? `${rwf(price.subtotal)}${price.status === "reference" ? " · reference" : price.status !== "confirmed" ? " · example" : ""}`
            : "Quotation required"}
        </span>
      </div>
      <button
        type="button"
        className="button primary add-to-order"
        onClick={() => {
          order.add(p.id, q);
          setAdded(true);
        }}
      >
        <span key={String(added)}>{added ? <Check size={15} /> : <Plus size={15} />}</span>
        {added ? "Added · Add again" : "Add to Order"}
      </button>
      <a
        className="order-single-whatsapp"
        href={productWhatsAppUrl(p, q)}
        target="_blank"
        rel="noreferrer"
      >
        Enquire on WhatsApp <ArrowUpRight size={13} />
      </a>
      <span role="status" className="sr-only">
        {added ? `${q} ${p.name} added to your order` : ""}
      </span>
    </div>
  );
}
export function ProductPrice({ product: p }: { product: Product }) {
  const price = linePrice(p, 1, import.meta.env.DEV);
  return (
    <div className="product-price">
      <strong className="numeric">
        {price
          ? `${p.pricing?.tiers?.length ? "From " : ""}${rwf(price.unitPrice)}`
          : "Quotation required"}
      </strong>
      <span>
        {p.pricing
          ? `Per ${p.pricing.unit} · ${price?.status === "confirmed" ? "Confirmed price" : price?.status === "reference" ? "External reference · not Attestar’s price" : price ? "Sample price · not confirmed" : "Price to confirm"}`
          : "Selling unit and price to confirm"}
      </span>
      {p.pricing?.reference && (
        <span className="reference-details">
          Excludes freight, taxes and import costs.{" "}
          <a href={p.pricing.reference.sourceUrl} target="_blank" rel="noreferrer">
            Price source
          </a>{" "}
          ·{" "}
          <a href={p.pricing.reference.rateUrl} target="_blank" rel="noreferrer">
            FX {p.pricing.reference.usdToRWF}
          </a>{" "}
          · {p.pricing.reference.checkedOn}
        </span>
      )}
      {p.pricing?.tiers?.length ? <span>Bulk pricing available</span> : null}
    </div>
  );
}
export function CustomPartsCard() {
  const [open, setOpen] = useState(false);
  const order = useOrder();
  return (
    <>
      <article className="product-card custom-parts-card">
        <Cog size={42} strokeWidth={1} />
        <span className="eyebrow">CUSTOM PARTS REQUEST</span>
        <h3>Can't Find Your Generator Part?</h3>
        <p>
          Looking for a generator spare part that is not listed in our catalogue? Send us the part
          number, generator model or a photo, and our team will help you find the right component.
        </p>
        <button className="button primary" onClick={() => setOpen(true)}>
          Request a Custom Part <ArrowUpRight size={16} />
        </button>
        <small>Special orders and bulk enquiries welcome.</small>
      </article>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="order-modal">
          <DialogTitle>Request a Custom Part</DialogTitle>
          <DialogDescription>
            Add your requirement to the combined enquiry. Brand and part number are optional.
          </DialogDescription>
          <form
            className="order-form"
            onSubmit={(e) => {
              e.preventDefault();
              const f = new FormData(e.currentTarget);
              const text = (k: string) => String(f.get(k) ?? "").trim();
              order.addCustom({
                id: crypto.randomUUID(),
                brand: text("brand"),
                model: text("model"),
                part: text("part"),
                description: text("description"),
                quantity: quantityValue(Number(f.get("quantity"))),
                notes: text("notes"),
              });
              setOpen(false);
            }}
          >
            <label>
              Generator brand
              <input name="brand" placeholder="Perkins, Cummins, Caterpillar" maxLength={100} />
            </label>
            <label>
              Generator model
              <input name="model" placeholder="If known" maxLength={100} />
            </label>
            <label>
              Part number
              <input name="part" placeholder="Enter part number if known" maxLength={100} />
            </label>
            <label>
              Required part description
              <textarea
                name="description"
                required
                maxLength={500}
                placeholder="Describe the generator part you need"
              />
            </label>
            <label>
              Required quantity
              <input
                name="quantity"
                type="number"
                min={1}
                max={1000000}
                step={1}
                defaultValue={1}
                required
              />
            </label>
            <label>
              Additional notes
              <textarea name="notes" maxLength={300} />
            </label>
            <p className="order-help">
              Photos and documents cannot be uploaded here. Attach them manually to your WhatsApp
              enquiry. Your name and phone are collected at the final step.
            </p>
            <button className="button primary">Add Custom Part to Enquiry</button>
          </form>
        </DialogContent>
      </Dialog>
    </>
  );
}
function OrderDrawer({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (v: boolean) => void;
}) {
  const order = useOrder();
  const totals = orderTotals(order.lines, import.meta.env.DEV);
  const submit = useServerFn(submitContact);
  const mutation = useMutation({ mutationFn: submit });
  const [name, setName] = useState(""),
    [phone, setPhone] = useState(""),
    [email, setEmail] = useState(""),
    [notes, setNotes] = useState(""),
    [error, setError] = useState("");
  const message = orderMessage(order.lines, order.custom, name, phone, notes);
  const hasItems = order.lines.length + order.custom.length > 0;
  useEffect(() => {
    mutation.reset();
    setError("");
  }, [order.lines, order.custom]);
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="order-drawer">
        <DialogTitle>Your Order Enquiry</DialogTitle>
        <DialogDescription>
          Review your selections. Availability, selling units and final prices must be confirmed by
          Attestar.
        </DialogDescription>
        {!hasItems ? (
          <div className="order-empty">
            <ShoppingBag size={38} />
            <h3>Your order is empty</h3>
            <p>Add generator parts or a custom requirement as you browse.</p>
            <button className="button primary" onClick={() => onOpenChange(false)}>
              Continue browsing
            </button>
          </div>
        ) : (
          <>
            <div className="order-items">
              {order.lines.map((l) => {
                const p = products.find((p) => p.id === l.productId)!;
                const price = linePrice(p, l.quantity, import.meta.env.DEV);
                return (
                  <article className="order-item" key={l.productId}>
                    <img src={p.image} alt={p.name} width={72} height={72} />
                    <div>
                      <h3>{p.name}</h3>
                      <small>
                        {p.part || p.id} · {p.pricing?.unit ?? "Selling unit to confirm"}
                      </small>
                      <ProductPrice product={p} />
                      <QuantityControl
                        label={`Order ${p.name}`}
                        value={l.quantity}
                        onChange={(q) => order.update(p.id, q)}
                      />
                      <p>
                        {price
                          ? `${rwf(price.subtotal)}${price.status !== "confirmed" ? " · unconfirmed estimate, quotation required" : ""}`
                          : "Quotation required"}
                      </p>
                    </div>
                    <button
                      className="order-remove"
                      aria-label={`Remove ${p.name}`}
                      onClick={() => order.remove(p.id)}
                    >
                      <Trash2 size={17} />
                    </button>
                  </article>
                );
              })}
              {order.custom.map((c) => (
                <article className="order-item custom-order-item" key={c.id}>
                  <Cog size={26} />
                  <div>
                    <h3>{c.description}</h3>
                    <small>
                      {[c.brand, c.model, c.part].filter(Boolean).join(" · ") || "Custom part"}
                    </small>
                    <p>Quotation required</p>
                    <QuantityControl
                      label={`Custom ${c.description}`}
                      value={c.quantity}
                      onChange={(q) => order.updateCustom(c.id, q)}
                    />
                  </div>
                  <button
                    className="order-remove"
                    aria-label={`Remove custom ${c.description}`}
                    onClick={() => order.removeCustom(c.id)}
                  >
                    <Trash2 size={17} />
                  </button>
                </article>
              ))}
            </div>
            <div className="order-total">
              <strong>Confirmed-price subtotal: {rwf(totals.confirmed)}</strong>
              {totals.demonstration > 0 && (
                <span>
                  Reference/sample subtotal: {rwf(totals.demonstration)} · not a selling price
                </span>
              )}
              <span>
                {totals.quotationCount + order.custom.length} items require quotation. This is not a
                final order total.
              </span>
            </div>
            {mutation.data?.ok ? (
              <div role="status" className="order-confirmation">
                <Check size={22} />
                <strong>Enquiry saved.</strong>
                <p>This does not confirm stock or complete a purchase.</p>
                <button className="button light-outline" onClick={() => mutation.reset()}>
                  Send another enquiry
                </button>
              </div>
            ) : (
              <form
                className="order-form"
                onSubmit={(e) => {
                  e.preventDefault();
                  if (mutation.isPending) return;
                  const result = contactSchema.safeParse({
                    name,
                    phone,
                    email,
                    subject: "Combined product order enquiry",
                    message,
                    trap: "",
                  });
                  if (!result.success) {
                    setError(result.error.issues.map((i) => i.message).join(" "));
                    return;
                  }
                  setError("");
                  mutation.mutate({ data: result.data });
                }}
              >
                <label>
                  Customer name
                  <input
                    required
                    value={name}
                    maxLength={100}
                    onChange={(e) => setName(e.target.value)}
                  />
                </label>
                <label>
                  Phone number
                  <input
                    required
                    type="tel"
                    value={phone}
                    maxLength={40}
                    onChange={(e) => setPhone(e.target.value)}
                  />
                </label>
                <label>
                  Email <small>(required for website submission)</small>
                  <input
                    type="email"
                    required
                    value={email}
                    maxLength={255}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </label>
                <label>
                  Additional notes
                  <textarea
                    value={notes}
                    maxLength={500}
                    onChange={(e) => setNotes(e.target.value)}
                  />
                </label>
                {(error || mutation.isError || mutation.data?.ok === false) && (
                  <p role="alert">
                    {error ||
                      mutation.data?.message ||
                      "Your enquiry could not be submitted. Please try again."}
                  </p>
                )}
                <button
                  className="button primary"
                  disabled={mutation.isPending || message.length > 3000}
                >
                  {mutation.isPending ? "Sending enquiry…" : "Send Combined Enquiry"}
                </button>
                {message.length > 3000 && (
                  <p role="alert">
                    This enquiry exceeds the website's 3,000-character limit. Remove items or send
                    it on WhatsApp.
                  </p>
                )}
                <a
                  className="button light-outline"
                  href={whatsappUrl(message)}
                  target="_blank"
                  rel="noreferrer"
                >
                  Open WhatsApp Enquiry <ArrowUpRight size={16} />
                </a>
                <p className="order-help">
                  WhatsApp opens a draft; you must send it manually. Attach any photos there. An
                  enquiry is not a confirmed purchase.
                </p>
              </form>
            )}
            <button className="order-continue" onClick={() => onOpenChange(false)}>
              Continue browsing
            </button>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
