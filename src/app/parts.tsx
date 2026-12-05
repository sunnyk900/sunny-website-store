"use client";

import {
  WA,
  TG,
  IG,
  categories,
  ring,
  footHead,
  footLink,
  inr,
  type Site,
} from "./data";
import { Icon, Logo } from "./icons";

export function Footer({
  onCat,
  onCart,
  onSoon,
}: {
  onCat: (c: string) => void;
  onCart: () => void;
  onSoon: () => void;
}) {
  return (
      <footer
        id="contact"
        className="border-t border-yellow-700/20 bg-black/50 px-5 py-14"
      >
        <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-4">
          <div>
            <Logo />
            <p className="mt-5 max-w-xs text-lg leading-relaxed text-zinc-400">
              Premium black and gold websites with live demos and a one-time
              price.
            </p>
            <div className="mt-6 flex gap-3">
              <a
                href={`https://wa.me/${WA}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className={ring}
              >
                <Icon name="wa" className="h-6 w-6" />
              </a>
              <a
                href={TG}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Telegram"
                className={ring}
              >
                <Icon name="tg" className="h-6 w-6" />
              </a>
              <a
                href={IG}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className={ring}
              >
                <Icon name="ig" className="h-6 w-6" />
              </a>
            </div>
          </div>

          <div>
            <h4 className={footHead}>Store</h4>
            <ul className="mt-5 flex flex-col gap-4">
              <li>
                <a href="#store" onClick={() => onCat("All")} className={footLink}>
                  All Websites
                </a>
              </li>
              <li>
                <a href="#store" className={footLink}>
                  Categories
                </a>
              </li>
              <li>
                <button onClick={() => onCart()} className={footLink}>
                  Shopping Cart
                </button>
              </li>
              <li>
                <a href="#contact" className={footLink}>
                  Contact Us
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className={footHead}>Categories</h4>
            <ul className="mt-5 flex flex-col gap-4">
              {categories.map((c) => (
                <li key={c}>
                  <a href="#store" onClick={() => onCat(c)} className={footLink}>
                    {c}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className={footHead}>Account</h4>
            <ul className="mt-5 flex flex-col gap-4">
              {["Customer Login", "Create Account", "Track My Orders", "Admin Login"].map(
                (t) => (
                  <li key={t}>
                    <button onClick={onSoon} className={footLink}>
                      {t}
                    </button>
                  </li>
                )
              )}
            </ul>
            <p className="mt-8 text-lg text-yellow-200">WhatsApp: +91 {WA.slice(2)}</p>
            <p className="mt-3 text-lg text-yellow-200">Instagram: @sunnyk900._</p>
          </div>
        </div>
        <p className="mx-auto mt-12 max-w-6xl text-sm text-zinc-500">
          © {new Date().getFullYear()} Sunny Website Store. All rights reserved.
        </p>
      </footer>
  );
}

export function Floating() {
  return (
      <div className="fixed bottom-5 right-5 z-40 flex flex-col items-center gap-3">
        <a
          href={IG}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Instagram"
          className="flex h-14 w-14 items-center justify-center rounded-full border border-yellow-700/50 bg-zinc-950 text-yellow-300"
        >
          <Icon name="ig" className="h-6 w-6" />
        </a>
        <a
          href={`https://wa.me/${WA}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="WhatsApp"
          className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-yellow-300 to-yellow-600 text-black shadow-[0_0_30px_rgba(212,175,55,0.4)]"
        >
          <Icon name="wa" className="h-8 w-8" />
        </a>
      </div>
  );
}

export function CartDrawer({
  open,
  items,
  total,
  onClose,
  onRemove,
  onOrder,
}: {
  open: boolean;
  items: Site[];
  total: number;
  onClose: () => void;
  onRemove: (id: number) => void;
  onOrder: () => void;
}) {
  return (
    <>
      {open && (
        <div className="fixed inset-0 z-[60] flex justify-end bg-black/70">
          <div className="flex h-full w-full max-w-md flex-col border-l border-yellow-700/30 bg-zinc-950 p-5">
            <div className="flex items-center justify-between">
              <h2 className="font-display sc text-3xl font-bold text-yellow-400">
                Your Cart
              </h2>
              <button
                onClick={() => onClose()}
                aria-label="Close cart"
                className={ring}
              >
                <Icon name="x" className="h-6 w-6" />
              </button>
            </div>

            <div className="mt-6 flex-1 overflow-y-auto">
              {items.length === 0 ? (
                <p className="text-zinc-500">
                  Your cart is empty. Add a website to get started.
                </p>
              ) : (
                <ul className="flex flex-col gap-3">
                  {items.map((s) => (
                    <li
                      key={s.id}
                      className="flex items-center justify-between gap-3 rounded-2xl border border-yellow-700/30 bg-black/40 p-4"
                    >
                      <div>
                        <p className="font-semibold text-yellow-50">{s.name}</p>
                        <p className="text-yellow-500">{inr(s.price)}</p>
                      </div>
                      <button
                        onClick={() => onRemove(s.id)}
                        aria-label={`Remove ${s.name}`}
                        className="text-zinc-400 hover:text-red-400"
                      >
                        <Icon name="x" />
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {items.length > 0 && (
              <div className="border-t border-yellow-700/20 pt-4">
                <div className="mb-4 flex items-center justify-between text-lg">
                  <span className="text-zinc-400">Total</span>
                  <span className="font-display text-3xl font-bold text-yellow-500">
                    {inr(total)}
                  </span>
                </div>
                <button
                  onClick={onOrder}
                  className="flex h-14 w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-yellow-600 via-yellow-300 to-yellow-200 font-semibold text-black transition hover:brightness-110"
                >
                  <Icon name="wa" /> Order on WhatsApp
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
