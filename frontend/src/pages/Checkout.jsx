
import { useMemo, useState } from 'react';
import { useSelector } from 'react-redux';
import { Link, useLocation, useNavigate } from 'react-router-dom';

const money = (amount) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 2,
  }).format(amount);

function Checkout() {
  const location = useLocation();
  const navigate = useNavigate();

  const cartItems = useSelector((state) => state.cart.cartItems);
  console.log(cartItems);
  const hasCart = cartItems.length > 0;

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    address: '',
    apartment: '',
    city: '',
    state: '',
    postalCode: '',
  });

  const [paymentMethod, setPaymentMethod] = useState('cod');
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');

  const subtotal = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [cartItems]
  );

  const discount = location.state?.discount ?? 0;
  const shipping =
    location.state?.shipping ?? (subtotal === 0 || subtotal >= 2999 ? 0 : 49);
  const total = subtotal - discount + shipping;

  const handleChange = (e) => {
    setFormData((current) => ({
      ...current,
      [e.target.name]: e.target.value,
    }));
    setError('');
    setNotice('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!hasCart) {
      setError('Your cart is empty. Add products before checking out.');
      return;
    }

    // TODO: Send address, cart items and payment method to your backend.
    // The server must recalculate prices and verify inventory.
    setNotice(
      'Checkout UI is ready. Connect your backend to validate the order and complete payment.'
    );
  };

  if (!hasCart) {
    return (
      <main className="min-h-screen bg-slate-50 px-4 py-16 text-slate-900 dark:bg-gray-950 dark:text-white">
        <section className="mx-auto max-w-xl rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-sm dark:border-gray-800 dark:bg-gray-900 sm:p-12">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-50 text-blue-600 dark:bg-blue-950/50 dark:text-cyan-400">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className="h-8 w-8">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 3h2l2.4 12.2a2 2 0 002 1.6h8.8a2 2 0 002-1.6L22 7H6" />
            </svg>
          </div>
          <h1 className="mt-5 text-2xl font-extrabold">Nothing to checkout</h1>
          <p className="mt-2 text-sm leading-6 text-slate-500 dark:text-gray-400">
            Add some products to your cart before proceeding to checkout.
          </p>
          <Link
            to="/cart"
            className="mt-6 inline-flex rounded-xl bg-linear-to-r from-indigo-600 to-blue-600 px-6 py-3 font-bold text-white transition hover:from-indigo-700 hover:to-cyan-600"
          >
            Return to Cart
          </Link>
        </section>
      </main>
    );
  }

  const inputClass =
    'w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 dark:border-gray-700 dark:bg-gray-950 dark:placeholder:text-gray-500 dark:focus:border-cyan-500 dark:focus:ring-cyan-500/10';

  const labelClass = 'mb-2 block text-sm font-semibold';

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-8 text-slate-900 transition-colors duration-300 dark:bg-gray-950 dark:text-white sm:px-6 sm:py-10 lg:px-10">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <section className="relative isolate overflow-hidden rounded-3xl bg-linear-to-br from-indigo-700 via-blue-700 to-cyan-600 px-6 py-10 text-white shadow-xl sm:px-10 sm:py-14">
          <div className="pointer-events-none absolute -right-16 -top-20 -z-10 h-64 w-64 rounded-full bg-white/10 blur-3xl" />

          <p className="text-sm font-bold uppercase tracking-[0.2em] text-cyan-200">
            One Last Step
          </p>
          <h1 className="mt-3 text-4xl font-extrabold tracking-tight sm:text-5xl">
            Checkout<span className="text-cyan-200">.</span>
          </h1>
          <p className="mt-4 max-w-xl text-sm leading-7 text-blue-50 sm:text-base">
            Almost yours. Confirm your delivery details and review your order.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3 text-xs font-semibold sm:text-sm">
            <span className="rounded-full bg-white/15 px-4 py-2">1. Cart ✓</span>
            <span className="rounded-full border border-white/40 bg-white/10 px-4 py-2">2. Checkout</span>
            <span className="rounded-full border border-white/20 px-4 py-2 text-blue-100">3. Confirmation</span>
          </div>
        </section>

        <div className="mb-8 mt-8">
          <Link
            to="/cart"
            className="text-sm font-semibold text-blue-600 transition hover:text-cyan-600 dark:text-cyan-400"
          >
            ← Back to Cart
          </Link>
        </div>

        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 items-start gap-8 lg:grid-cols-3"
        >
          {/* Delivery and payment */}
          <div className="space-y-6 lg:col-span-2">
            {/* Delivery details */}
            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-gray-800 dark:bg-gray-900 sm:p-8">
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-700 dark:bg-blue-950/50 dark:text-cyan-400">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className="h-6 w-6">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1116 0z" />
                    <circle cx="12" cy="10" r="2.5" />
                  </svg>
                </div>
                <div>
                  <h2 className="text-xl font-extrabold">Delivery Address</h2>
                  <p className="mt-1 text-sm text-slate-500 dark:text-gray-400">
                    Where should we deliver your order?
                  </p>
                </div>
              </div>

              <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="fullName" className={labelClass}>Full Name *</label>
                  <input id="fullName" name="fullName" value={formData.fullName} onChange={handleChange} autoComplete="name" placeholder="Enter your full name" required maxLength={100} className={inputClass} />
                </div>

                <div>
                  <label htmlFor="email" className={labelClass}>Email Address *</label>
                  <input id="email" name="email" type="email" value={formData.email} onChange={handleChange} autoComplete="email" placeholder="you@example.com" required maxLength={254} className={inputClass} />
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="phone" className={labelClass}>Phone Number *</label>
                  <input id="phone" name="phone" type="tel" value={formData.phone} onChange={handleChange} autoComplete="tel" placeholder="Enter your contact number" required pattern="[0-9+() -]{10,20}" maxLength={20} className={inputClass} />
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="address" className={labelClass}>Street Address *</label>
                  <input id="address" name="address" value={formData.address} onChange={handleChange} autoComplete="street-address" placeholder="House number and street name" required maxLength={200} className={inputClass} />
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="apartment" className={labelClass}>Apartment, Landmark (Optional)</label>
                  <input id="apartment" name="apartment" value={formData.apartment} onChange={handleChange} placeholder="Apartment, floor, landmark..." maxLength={200} className={inputClass} />
                </div>

                <div>
                  <label htmlFor="city" className={labelClass}>City *</label>
                  <input id="city" name="city" value={formData.city} onChange={handleChange} autoComplete="address-level2" placeholder="Your city" required maxLength={100} className={inputClass} />
                </div>

                <div>
                  <label htmlFor="state" className={labelClass}>State *</label>
                  <input id="state" name="state" value={formData.state} onChange={handleChange} autoComplete="address-level1" placeholder="Your state" required maxLength={100} className={inputClass} />
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="postalCode" className={labelClass}>PIN Code *</label>
                  <input id="postalCode" name="postalCode" value={formData.postalCode} onChange={handleChange} autoComplete="postal-code" placeholder="6-digit PIN code" required pattern="[0-9]{6}" maxLength={6} inputMode="numeric" className={inputClass} />
                </div>
              </div>
            </section>

            {/* Payment */}
            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-gray-800 dark:bg-gray-900 sm:p-8">
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-700 dark:bg-blue-950/50 dark:text-cyan-400">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className="h-6 w-6">
                    <rect x="3" y="5" width="18" height="14" rx="2" />
                    <path strokeLinecap="round" d="M3 10h18M7 15h3" />
                  </svg>
                </div>
                <div>
                  <h2 className="text-xl font-extrabold">Payment Method</h2>
                  <p className="mt-1 text-sm text-slate-500 dark:text-gray-400">
                    Choose how you would like to pay.
                  </p>
                </div>
              </div>

              <div className="mt-6 space-y-3">
                {[
                  {
                    id: 'cod',
                    title: 'Cash on Delivery',
                    description: 'Pay when your order arrives.',
                    icon: '₹',
                  },
                  {
                    id: 'upi',
                    title: 'UPI Payment',
                    description: 'Pay using your preferred UPI app.',
                    icon: '↗',
                  },
                  {
                    id: 'online',
                    title: 'Online Payment',
                    description: 'Pay securely through the payment gateway.',
                    icon: '▤',
                  },
                ].map((method) => (
                  <label
                    key={method.id}
                    className={`flex cursor-pointer items-center gap-4 rounded-xl border p-4 transition ${
                      paymentMethod === method.id
                        ? 'border-blue-500 bg-blue-50/70 ring-2 ring-blue-500/10 dark:border-cyan-500 dark:bg-cyan-950/20'
                        : 'border-slate-200 hover:border-blue-200 dark:border-gray-700 dark:hover:border-gray-600'
                    }`}
                  >
                    <input
                      type="radio"
                      name="paymentMethod"
                      value={method.id}
                      checked={paymentMethod === method.id}
                      onChange={(e) => {
                        setPaymentMethod(e.target.value);
                        setNotice('');
                      }}
                      className="h-4 w-4 accent-blue-600"
                    />
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-lg font-bold text-blue-700 shadow-sm dark:bg-gray-800 dark:text-cyan-400">
                      {method.icon}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-sm font-bold">{method.title}</span>
                      <span className="mt-1 block text-xs leading-5 text-slate-500 dark:text-gray-400">
                        {method.description}
                      </span>
                    </span>
                    {paymentMethod === method.id && (
                      <span className="font-bold text-blue-600 dark:text-cyan-400">✓</span>
                    )}
                  </label>
                ))}
              </div>

              <p className="mt-4 text-xs leading-5 text-slate-500 dark:text-gray-400">
                Payment options are UI choices only. Connect and configure your payment provider before accepting real payments.
              </p>
            </section>

            {error && (
              <p role="alert" className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700 dark:border-red-900/60 dark:bg-red-950/30 dark:text-red-300">
                {error}
              </p>
            )}

            {notice && (
              <p role="status" className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm leading-6 text-amber-800 dark:border-amber-900/60 dark:bg-amber-950/30 dark:text-amber-300">
                {notice}
              </p>
            )}
          </div>

          {/* Order summary */}
          <aside className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-gray-800 dark:bg-gray-900 sm:p-6 lg:sticky lg:top-6">
            <h2 className="text-xl font-extrabold">Your Order</h2>
            <p className="mt-1 text-sm text-slate-500 dark:text-gray-400">
              {cartItems.reduce((sum, item) => sum + item.quantity, 0)} items
            </p>

            <div className="mt-6 max-h-72 space-y-4 overflow-y-auto">
              {cartItems.map((item) => (
                <div key={item._id} className="flex items-center gap-3">
                  <div className="relative h-16 w-16 shrink-0">
                    <img
                      src={item.imageUrl}
                      alt={item.name}
                      className="h-full w-full rounded-xl bg-slate-100 object-cover dark:bg-gray-800"
                    />
                    <span className="absolute -right-2 -top-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-slate-900 px-1 text-xs font-bold text-white dark:bg-cyan-500 dark:text-gray-950">
                      {item.quantity}
                    </span>
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-bold">{item.name}</p>
                    <p className="mt-1 text-xs text-slate-500 dark:text-gray-400">
                      {money(item.price)} each
                    </p>
                  </div>
                  <p className="text-sm font-bold">
                    {money(item.price * item.quantity)}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-6 space-y-4 border-t border-slate-200 pt-5 text-sm dark:border-gray-800">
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

            <div className="mt-5 flex items-center justify-between gap-3 border-t border-slate-200 pt-5 dark:border-gray-800">
              <span className="font-bold">Total</span>
              <span className="text-2xl font-extrabold">{money(total)}</span>
            </div>

            <p className="mt-2 text-xs text-slate-500 dark:text-gray-400">
              Final charges will be verified by the server.
            </p>

            <button
              type="submit"
              className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-linear-to-r from-indigo-600 to-blue-600 px-5 py-4 text-sm font-bold text-white shadow-lg shadow-blue-600/20 transition hover:-translate-y-0.5 hover:from-indigo-700 hover:to-cyan-600 focus:outline-none focus:ring-4 focus:ring-blue-500/30"
            >
              {paymentMethod === 'cod' ? 'Place Order' : 'Continue to Payment'}
              <span aria-hidden="true">→</span>
            </button>

            <p className="mt-4 text-center text-xs leading-5 text-slate-500 dark:text-gray-400">
              By continuing, you agree to the store's terms and conditions.
            </p>
          </aside>
        </form>
      </div>
    </main>
  );
}

export default Checkout;