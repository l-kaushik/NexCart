
import { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { removeFromCart, updateCartQuantity } from '../redux/cartSlice';

const money = (amount) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 2,
  }).format(amount);

function Cart() {
  const items = useSelector((state) => state.cart.cartItems);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [coupon, setCoupon] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState(false);
  const [couponMessage, setCouponMessage] = useState('');

  const subtotal = useMemo(
    () => items.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [items]
  );

  const discount = appliedCoupon ? subtotal * 0.1 : 0;
  const shipping = subtotal === 0 || subtotal >= 2999 ? 0 : 49;
  const total = subtotal - discount + shipping;

  const updateQuantity = (id, change) => {
    dispatch(updateCartQuantity({id, change}));
  };

  const applyCoupon = (event) => {
    event.preventDefault();

    if (coupon.trim().toUpperCase() === 'NEX10') {
      setAppliedCoupon(true);
      setCouponMessage('NEX10 applied! You saved 10%.');
    } else {
      setAppliedCoupon(false);
      setCouponMessage('Invalid coupon. Try NEX10 for this demo.');
    }
  };

  const proceedToCheckout = () => {
    navigate('/checkout', {
      state: {
        items,
        subtotal,
        discount,
        shipping,
        total,
      },
    });
  };

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-8 text-slate-900 transition-colors duration-300 dark:bg-gray-950 dark:text-white sm:px-6 sm:py-10 lg:px-10">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <section className="relative isolate overflow-hidden rounded-3xl bg-linear-to-br from-indigo-700 via-blue-700 to-cyan-600 px-6 py-10 text-white shadow-xl sm:px-10 sm:py-14">
          <div className="pointer-events-none absolute -right-16 -top-20 -z-10 h-64 w-64 rounded-full bg-white/10 blur-3xl" />
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-cyan-200">
            Your NexCart Collection
          </p>
          <h1 className="mt-3 text-4xl font-extrabold tracking-tight sm:text-5xl">
            Shopping Cart<span className="text-cyan-200">.</span>
          </h1>
          <p className="mt-4 max-w-xl text-sm leading-7 text-blue-50 sm:text-base">
            Your favorites are just a few steps away from being yours.
          </p>
        </section>

        <div className="mb-8 mt-8 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-2xl font-extrabold">Your Items</h2>
            <p className="mt-1 text-sm text-slate-500 dark:text-gray-400">
              {items.reduce((sum, item) => sum + item.quantity, 0)} items in your cart
            </p>
          </div>
          <Link
            to="/products"
            className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold transition hover:border-blue-300 hover:text-blue-600 dark:border-gray-800 dark:bg-gray-900 dark:hover:text-cyan-400"
          >
            ← Continue Shopping
          </Link>
        </div>

        {items.length === 0 ? (
          <section className="rounded-3xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center dark:border-gray-700 dark:bg-gray-900">
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-blue-50 text-blue-600 dark:bg-blue-950/50 dark:text-cyan-400">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="h-10 w-10">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 3h2l2.4 12.2a2 2 0 002 1.6h8.8a2 2 0 002-1.6L22 7H6M10 21h.01M18 21h.01" />
              </svg>
            </div>
            <h2 className="mt-6 text-2xl font-extrabold">Your cart is empty</h2>
            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-500 dark:text-gray-400">
              Looks like you haven't discovered your next favorite find yet.
            </p>
            <Link
              to="/products"
              className="mt-7 inline-flex rounded-xl bg-linear-to-r from-indigo-600 to-blue-600 px-6 py-3.5 font-bold text-white shadow-lg transition hover:-translate-y-0.5 hover:from-indigo-700 hover:to-cyan-600"
            >
              Explore Products →
            </Link>
          </section>
        ) : (
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-3">
            {/* Cart items */}
            <section className="space-y-4 lg:col-span-2">
              {items.map((item) => (
                <article
                  key={item._id}
                  className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition hover:shadow-md dark:border-gray-800 dark:bg-gray-900 sm:p-6"
                >
                  <div className="flex flex-col gap-4 sm:flex-row">
                    <img
                      src={item.imageUrl}
                      alt={item.name}
                      className="h-36 w-full rounded-xl bg-slate-100 object-cover dark:bg-gray-800 sm:h-36 sm:w-36"
                    />

                    <div className="flex min-w-0 flex-1 flex-col">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <p className="text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-cyan-400">
                            {item.category}
                          </p>
                          <h3 className="mt-1 text-lg font-bold">{item.name}</h3>
                          <p className="mt-1 text-sm text-slate-500 dark:text-gray-400">
                            Color: {item.color}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => dispatch(removeFromCart(item))}
                          aria-label={`Remove ${item.name}`}
                          className="rounded-lg p-2 text-slate-400 transition hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-950/40"
                        >
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className="h-5 w-5">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M3 6h18M8 6V4h8v2m3 0l-1 14H6L5 6m4 4v6m6-6v6" />
                          </svg>
                        </button>
                      </div>

                      <div className="mt-auto flex flex-wrap items-end justify-between gap-4 pt-5">
                        <div>
                          <p className="text-xs text-slate-500 dark:text-gray-400">
                            Unit price
                          </p>
                          <p className="mt-1 font-semibold">{money(item.price)}</p>
                        </div>

                        <div className="flex items-center rounded-xl border border-slate-200 dark:border-gray-700">
                          <button
                            type="button"
                            onClick={() => dispatch(updateCartQuantity({id: item._id, change: -1}))}
                            disabled={item.quantity <= 1}
                            aria-label="Decrease quantity"
                            className="rounded-l-xl px-3 py-2.5 text-lg transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40 dark:hover:bg-gray-800"
                          >
                            −
                          </button>
                          <span className="min-w-10 text-center text-sm font-bold">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => dispatch(updateCartQuantity({id: item._id, change: 1}))}
                            aria-label="Increase quantity"
                            className="rounded-r-xl px-3 py-2.5 text-lg transition hover:bg-slate-100 dark:hover:bg-gray-800"
                          >
                            +
                          </button>
                        </div>

                        <div className="text-right">
                          <p className="text-xs text-slate-500 dark:text-gray-400">
                            Item total
                          </p>
                          <p className="mt-1 text-lg font-extrabold">
                            {money(item.price * item.quantity)}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </article>
              ))}

              <div className="flex items-center gap-3 rounded-2xl border border-blue-100 bg-blue-50/70 p-4 dark:border-blue-900/50 dark:bg-blue-950/20">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-blue-600 dark:bg-gray-900 dark:text-cyan-400">
                  ✓
                </span>
                <div>
                  <p className="text-sm font-bold">Free shipping on ₹2,999+</p>
                  <p className="mt-1 text-xs text-slate-600 dark:text-gray-400">
                    {subtotal >= 2999
                      ? 'Your order qualifies for free shipping!'
                      : `Add ${money(2999 - subtotal)} more to qualify.`}
                  </p>
                </div>
              </div>
            </section>

            {/* Order summary */}
            <aside className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-gray-800 dark:bg-gray-900 sm:p-6 lg:sticky lg:top-6">
              <h2 className="text-xl font-extrabold">Order Summary</h2>
              <p className="mt-1 text-sm text-slate-500 dark:text-gray-400">
                Review your purchase
              </p>

              <form onSubmit={applyCoupon} className="mt-6">
                <label htmlFor="coupon" className="mb-2 block text-sm font-semibold">
                  Promo Code
                </label>
                <div className="flex gap-2">
                  <input
                    id="coupon"
                    value={coupon}
                    onChange={(e) => setCoupon(e.target.value)}
                    placeholder="Enter code"
                    className="min-w-0 flex-1 rounded-xl border border-slate-200 bg-slate-50 px-3 py-3 text-sm outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 dark:border-gray-700 dark:bg-gray-950 dark:focus:border-cyan-500"
                  />
                  <button
                    type="submit"
                    className="rounded-xl bg-slate-900 px-4 py-3 text-sm font-bold text-white transition hover:bg-blue-700 dark:bg-white dark:text-gray-900 dark:hover:bg-cyan-200"
                  >
                    Apply
                  </button>
                </div>
                {couponMessage && (
                  <p className={`mt-2 text-xs ${appliedCoupon ? 'text-emerald-600 dark:text-emerald-400' : 'text-red-600 dark:text-red-400'}`} role="status">
                    {couponMessage}
                  </p>
                )}
              </form>

              <div className="mt-6 space-y-4 border-b border-slate-200 pb-5 text-sm dark:border-gray-800">
                <div className="flex justify-between gap-3">
                  <span className="text-slate-500 dark:text-gray-400">Subtotal</span>
                  <span className="font-semibold">{money(subtotal)}</span>
                </div>
                <div className="flex justify-between gap-3">
                  <span className="text-slate-500 dark:text-gray-400">Shipping</span>
                  <span className="font-semibold">
                    {shipping === 0 ? 'FREE' : money(shipping)}
                  </span>
                </div>
                <div className="flex justify-between gap-3">
                  <span className="text-slate-500 dark:text-gray-400">Discount</span>
                  <span className="font-semibold text-emerald-600 dark:text-emerald-400">
                    −{money(discount)}
                  </span>
                </div>
              </div>

              <div className="flex items-end justify-between gap-3 py-5">
                <div>
                  <p className="font-bold">Total</p>
                  <p className="mt-1 text-xs text-slate-500 dark:text-gray-400">
                    Shipping included
                  </p>
                </div>
                <p className="text-2xl font-extrabold tracking-tight">{money(total)}</p>
              </div>

              <button
                type="button"
                onClick={proceedToCheckout}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-linear-to-r from-indigo-600 to-blue-600 px-5 py-4 text-sm font-bold text-white shadow-lg shadow-blue-600/20 transition hover:-translate-y-0.5 hover:from-indigo-700 hover:to-cyan-600 focus:outline-none focus:ring-4 focus:ring-blue-500/30"
              >
                Proceed to Checkout →
              </button>

              <div className="mt-4 flex items-center justify-center gap-2 text-xs text-slate-500 dark:text-gray-400">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className="h-4 w-4">
                  <rect x="4" y="10" width="16" height="11" rx="2" />
                  <path strokeLinecap="round" d="M8 10V7a4 4 0 018 0v3" />
                </svg>
                Secure checkout experience
              </div>
            </aside>
          </div>
        )}
      </div>
    </main>
  );
}

export default Cart;