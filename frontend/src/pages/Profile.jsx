
import { useState } from 'react';
import { Link } from 'react-router-dom';

const money = (amount) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);

function Profile() {
  // Replace this demo object with your authenticated user from context/store.
  const [user, setUser] = useState({
    name: 'Alex Morgan',
    email: 'alex@example.com',
    phone: '+91 98765 43210',
    role: 'customer', // Change to 'admin' to preview the admin UI.
    joined: 'September 2026',
  });

  const isAdmin = user.role === 'admin';

  const [activeTab, setActiveTab] = useState('overview');
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({
    name: user.name,
    email: user.email,
    phone: user.phone,
  });
  const [notice, setNotice] = useState('');

  // Demo information: replace with API data.
  const customerOrders = [
    { id: 'NX-1042', date: 'Oct 18, 2026', amount: 2499, status: 'Delivered' },
    { id: 'NX-1031', date: 'Oct 12, 2026', amount: 1599, status: 'Shipped' },
    { id: 'NX-1018', date: 'Oct 05, 2026', amount: 899, status: 'Processing' },
  ];

  const adminStats = [
    { label: 'Total Products', value: '128', icon: '▦', color: 'blue' },
    { label: 'Total Orders', value: '1,284', icon: '▤', color: 'cyan' },
    { label: 'Customers', value: '846', icon: '♙', color: 'indigo' },
    { label: 'Revenue', value: '₹2.4L', icon: '↗', color: 'emerald' },
  ];

  const adminLinks = [
    {
      title: 'Manage Products',
      description: 'Add, edit, and organize your product catalog.',
      href: '/admin/products',
      icon: '▦',
    },
    {
      title: 'Manage Orders',
      description: 'Review orders and update fulfillment status.',
      href: '/admin/orders',
      icon: '▤',
    },
    {
      title: 'Manage Customers',
      description: 'View customer accounts and account activity.',
      href: '/admin/customers',
      icon: '♙',
    },
  ];

  const tabs = [
    { id: 'overview', label: 'Overview', icon: '⌂' },
    ...(isAdmin
      ? [{ id: 'management', label: 'Management', icon: '▦' }]
      : [{ id: 'orders', label: 'My Orders', icon: '▤' }]),
    { id: 'settings', label: 'Account Settings', icon: '⚙' },
  ];

  const handleSave = (e) => {
    e.preventDefault();

    // TODO: Update the authenticated user's profile through your backend.
    setUser((current) => ({ ...current, ...form }));
    setEditing(false);
    setNotice('Demo profile updated locally. Connect your API to save changes permanently.');
  };

  const cardClass =
    'rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-gray-800 dark:bg-gray-900';

  const mutedClass = 'text-slate-500 dark:text-gray-400';

  const inputClass =
    'w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 dark:border-gray-700 dark:bg-gray-950 dark:focus:border-cyan-500';

  const labelClass = 'mb-2 block text-sm font-semibold';

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-8 text-slate-900 transition-colors duration-300 dark:bg-gray-950 dark:text-white sm:px-6 sm:py-10 lg:px-10">
      <div className="mx-auto max-w-7xl">

        {/* Profile hero */}
        <section className="relative isolate overflow-hidden rounded-3xl bg-linear-to-br from-indigo-700 via-blue-700 to-cyan-600 px-6 py-9 text-white shadow-xl sm:px-10 sm:py-12">
          <div className="pointer-events-none absolute -right-16 -top-20 -z-10 h-64 w-64 rounded-full bg-white/10 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 left-1/3 -z-10 h-64 w-64 rounded-full bg-cyan-300/20 blur-3xl" />

          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-5">
              <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl border border-white/30 bg-white/15 text-3xl font-extrabold shadow-lg backdrop-blur sm:h-24 sm:w-24 sm:text-4xl">
                {user.name.charAt(0).toUpperCase()}
              </div>

              <div>
                <span className="inline-flex rounded-full border border-white/25 bg-white/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-cyan-100">
                  {isAdmin ? 'Administrator' : 'Customer Account'}
                </span>
                <h1 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
                  {user.name}
                </h1>
                <p className="mt-2 break-all text-sm text-blue-100 sm:text-base">
                  {user.email}
                </p>
                <p className="mt-2 text-xs text-blue-100">
                  Member since {user.joined}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                setForm({
                  name: user.name,
                  email: user.email,
                  phone: user.phone,
                });
                setEditing(true);
                setActiveTab('settings');
                setNotice('');
              }}
              className="inline-flex items-center justify-center gap-2 self-start rounded-xl bg-white px-5 py-3 text-sm font-bold text-blue-700 shadow-lg transition hover:-translate-y-0.5 hover:bg-cyan-50 sm:self-center"
            >
              <span aria-hidden="true">✎</span>
              Edit Profile
            </button>
          </div>
        </section>

        {/* Navigation tabs */}
        <nav
          aria-label="Profile sections"
          className="mt-7 flex gap-2 overflow-x-auto rounded-2xl border border-slate-200 bg-white p-2 shadow-sm dark:border-gray-800 dark:bg-gray-900"
        >
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                setActiveTab(tab.id);
                setNotice('');
              }}
              className={`flex shrink-0 items-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold transition ${
                activeTab === tab.id
                  ? 'bg-linear-to-r from-indigo-600 to-blue-600 text-white shadow-md'
                  : 'text-slate-600 hover:bg-slate-100 dark:text-gray-300 dark:hover:bg-gray-800'
              }`}
            >
              <span aria-hidden="true">{tab.icon}</span>
              {tab.label}
            </button>
          ))}
        </nav>

        {notice && (
          <p
            role="status"
            className="mt-5 rounded-xl border border-blue-200 bg-blue-50 p-4 text-sm leading-6 text-blue-800 dark:border-blue-900/60 dark:bg-blue-950/30 dark:text-blue-200"
          >
            {notice}
          </p>
        )}

        {/* Overview */}
        {activeTab === 'overview' && (
          <div className="mt-7 space-y-8">
            {isAdmin ? (
              <>
                <section>
                  <div className="mb-5">
                    <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-600 dark:text-cyan-400">
                      Store Overview
                    </p>
                    <h2 className="mt-2 text-2xl font-extrabold sm:text-3xl">
                      Welcome back, {user.name.split(' ')[0]}
                    </h2>
                    <p className={`mt-2 text-sm ${mutedClass}`}>
                      Here's your store management overview.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                    {adminStats.map((stat) => (
                      <article
                        key={stat.label}
                        className={`${cardClass} p-5 transition hover:-translate-y-1 hover:shadow-md`}
                      >
                        <div className="flex items-center justify-between gap-3">
                          <p className={`text-sm font-medium ${mutedClass}`}>
                            {stat.label}
                          </p>
                          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-xl font-bold text-blue-700 dark:bg-blue-950/50 dark:text-cyan-400">
                            {stat.icon}
                          </span>
                        </div>
                        <p className="mt-4 text-3xl font-extrabold tracking-tight">
                          {stat.value}
                        </p>
                        <p className={`mt-2 text-xs ${mutedClass}`}>
                          Demo statistics
                        </p>
                      </article>
                    ))}
                  </div>
                </section>

                <section className={`${cardClass} p-5 sm:p-7`}>
                  <div className="mb-6">
                    <h2 className="text-xl font-extrabold">Quick Actions</h2>
                    <p className={`mt-1 text-sm ${mutedClass}`}>
                      Common store management tasks.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                    {adminLinks.map((item) => (
                      <Link
                        key={item.title}
                        to={item.href}
                        className="group rounded-2xl border border-slate-200 p-5 transition hover:-translate-y-1 hover:border-blue-300 hover:shadow-md dark:border-gray-800 dark:hover:border-cyan-800"
                      >
                        <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-linear-to-br from-indigo-600 to-cyan-500 text-xl font-bold text-white shadow-md">
                          {item.icon}
                        </span>
                        <h3 className="mt-4 font-bold">{item.title}</h3>
                        <p className={`mt-2 text-sm leading-6 ${mutedClass}`}>
                          {item.description}
                        </p>
                        <p className="mt-4 text-sm font-bold text-blue-600 group-hover:text-cyan-600 dark:text-cyan-400">
                          Open section →
                        </p>
                      </Link>
                    ))}
                  </div>
                </section>
              </>
            ) : (
              <>
                <section>
                  <div className="mb-5">
                    <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-600 dark:text-cyan-400">
                      Your Account
                    </p>
                    <h2 className="mt-2 text-2xl font-extrabold sm:text-3xl">
                      Welcome back, {user.name.split(' ')[0]}
                    </h2>
                    <p className={`mt-2 text-sm ${mutedClass}`}>
                      Manage your account and keep track of your shopping.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                    {[
                      {
                        label: 'Total Orders',
                        value: '3',
                        icon: '▤',
                      },
                      {
                        label: 'Amount Spent',
                        value: money(4997),
                        icon: '₹',
                      },
                      {
                        label: 'Saved Addresses',
                        value: '1',
                        icon: '⌖',
                      },
                    ].map((stat) => (
                      <article key={stat.label} className={`${cardClass} p-5`}>
                        <div className="flex items-center justify-between">
                          <p className={`text-sm font-medium ${mutedClass}`}>
                            {stat.label}
                          </p>
                          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-lg font-bold text-blue-700 dark:bg-blue-950/50 dark:text-cyan-400">
                            {stat.icon}
                          </span>
                        </div>
                        <p className="mt-4 text-2xl font-extrabold">{stat.value}</p>
                      </article>
                    ))}
                  </div>
                </section>

                <section className={`${cardClass} overflow-hidden`}>
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 p-5 dark:border-gray-800 sm:p-7">
                    <div>
                      <h2 className="text-xl font-extrabold">Recent Orders</h2>
                      <p className={`mt-1 text-sm ${mutedClass}`}>
                        Keep track of your recent purchases.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setActiveTab('orders')}
                      className="text-sm font-bold text-blue-600 hover:text-cyan-600 dark:text-cyan-400"
                    >
                      View all →
                    </button>
                  </div>

                  <div className="divide-y divide-slate-200 dark:divide-gray-800">
                    {customerOrders.slice(0, 2).map((order) => (
                      <div
                        key={order.id}
                        className="flex flex-wrap items-center justify-between gap-4 p-5 sm:px-7"
                      >
                        <div>
                          <p className="font-bold">{order.id}</p>
                          <p className={`mt-1 text-sm ${mutedClass}`}>
                            {order.date}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="font-bold">{money(order.amount)}</p>
                          <span className={`mt-2 inline-flex rounded-full px-3 py-1 text-xs font-bold ${
                            order.status === 'Delivered'
                              ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-400'
                              : order.status === 'Shipped'
                                ? 'bg-blue-50 text-blue-700 dark:bg-blue-950/40 dark:text-blue-400'
                                : 'bg-amber-50 text-amber-700 dark:bg-amber-950/40 dark:text-amber-400'
                          }`}>
                            {order.status}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>

                <section className={`${cardClass} flex flex-col gap-5 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-7`}>
                  <div>
                    <h2 className="text-xl font-extrabold">Looking for something?</h2>
                    <p className={`mt-2 text-sm ${mutedClass}`}>
                      Discover your next favorite find on NexCart.
                    </p>
                  </div>
                  <Link
                    to="/products"
                    className="inline-flex shrink-0 items-center justify-center rounded-xl bg-linear-to-r from-indigo-600 to-blue-600 px-5 py-3 font-bold text-white transition hover:from-indigo-700 hover:to-cyan-600"
                  >
                    Explore Products →
                  </Link>
                </section>
              </>
            )}
          </div>
        )}

        {/* Customer order history */}
        {activeTab === 'orders' && !isAdmin && (
          <section className={`${cardClass} mt-7 overflow-hidden`}>
            <div className="border-b border-slate-200 p-5 dark:border-gray-800 sm:p-7">
              <h2 className="text-2xl font-extrabold">Order History</h2>
              <p className={`mt-2 text-sm ${mutedClass}`}>
                Your recent purchases and their delivery status.
              </p>
            </div>

            <div className="divide-y divide-slate-200 dark:divide-gray-800">
              {customerOrders.map((order) => (
                <article
                  key={order.id}
                  className="flex flex-wrap items-center justify-between gap-4 p-5 sm:px-7"
                >
                  <div>
                    <p className="font-bold">{order.id}</p>
                    <p className={`mt-1 text-sm ${mutedClass}`}>{order.date}</p>
                  </div>
                  <div className="flex items-center gap-4">
                    <p className="font-bold">{money(order.amount)}</p>
                    <span className="rounded-full bg-blue-50 px-3 py-1.5 text-xs font-bold text-blue-700 dark:bg-blue-950/40 dark:text-cyan-400">
                      {order.status}
                    </span>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        {/* Admin management */}
        {activeTab === 'management' && isAdmin && (
          <section className="mt-7">
            <div className="mb-5">
              <h2 className="text-2xl font-extrabold">Store Management</h2>
              <p className={`mt-2 text-sm ${mutedClass}`}>
                Manage your catalog, orders and customers.
              </p>
            </div>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              {adminLinks.map((item) => (
                <Link
                  key={item.title}
                  to={item.href}
                  className={`${cardClass} group p-6 transition hover:-translate-y-1 hover:border-blue-300 hover:shadow-md dark:hover:border-cyan-800`}
                >
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-linear-to-br from-indigo-600 to-cyan-500 text-xl font-bold text-white">
                    {item.icon}
                  </span>
                  <h3 className="mt-4 font-bold">{item.title}</h3>
                  <p className={`mt-2 text-sm leading-6 ${mutedClass}`}>
                    {item.description}
                  </p>
                  <p className="mt-5 text-sm font-bold text-blue-600 dark:text-cyan-400">
                    Manage →
                  </p>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* Account settings */}
        {activeTab === 'settings' && (
          <section className={`${cardClass} mt-7 p-5 sm:p-8`}>
            <div className="mb-7">
              <h2 className="text-2xl font-extrabold">Account Settings</h2>
              <p className={`mt-2 text-sm ${mutedClass}`}>
                Update your personal information.
              </p>
            </div>

            <form onSubmit={handleSave} className="max-w-2xl space-y-5">
              <div>
                <label htmlFor="profile-name" className={labelClass}>Full Name</label>
                <input
                  id="profile-name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  disabled={!editing}
                  required
                  maxLength={100}
                  className={`${inputClass} disabled:cursor-not-allowed disabled:opacity-70`}
                />
              </div>

              <div>
                <label htmlFor="profile-email" className={labelClass}>Email Address</label>
                <input
                  id="profile-email"
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  disabled={!editing}
                  required
                  maxLength={254}
                  className={`${inputClass} disabled:cursor-not-allowed disabled:opacity-70`}
                />
              </div>

              <div>
                <label htmlFor="profile-phone" className={labelClass}>Phone Number</label>
                <input
                  id="profile-phone"
                  type="tel"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  disabled={!editing}
                  maxLength={20}
                  className={`${inputClass} disabled:cursor-not-allowed disabled:opacity-70`}
                />
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                {editing ? (
                  <>
                    <button
                      type="submit"
                      className="rounded-xl bg-linear-to-r from-indigo-600 to-blue-600 px-6 py-3 font-bold text-white transition hover:from-indigo-700 hover:to-cyan-600"
                    >
                      Save Changes
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setForm({
                          name: user.name,
                          email: user.email,
                          phone: user.phone,
                        });
                        setEditing(false);
                      }}
                      className="rounded-xl border border-slate-200 px-6 py-3 font-semibold transition hover:bg-slate-100 dark:border-gray-700 dark:hover:bg-gray-800"
                    >
                      Cancel
                    </button>
                  </>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      setForm({
                        name: user.name,
                        email: user.email,
                        phone: user.phone,
                      });
                      setEditing(true);
                      setNotice('');
                    }}
                    className="rounded-xl bg-linear-to-r from-indigo-600 to-blue-600 px-6 py-3 font-bold text-white transition hover:from-indigo-700 hover:to-cyan-600"
                  >
                    Edit Information
                  </button>
                )}
              </div>
            </form>

            <div className="mt-10 border-t border-slate-200 pt-7 dark:border-gray-800">
              <h3 className="text-lg font-bold">Password & Security</h3>
              <p className={`mt-2 max-w-xl text-sm leading-6 ${mutedClass}`}>
                Keep your NexCart account secure. Connect your existing
                authentication system to support password changes and session management.
              </p>
              <button
                type="button"
                onClick={() => setNotice('Connect your password update API to enable this feature.')}
                className="mt-4 rounded-xl border border-slate-200 px-5 py-3 text-sm font-bold transition hover:border-blue-300 hover:text-blue-600 dark:border-gray-700 dark:hover:text-cyan-400"
              >
                Change Password →
              </button>
            </div>
          </section>
        )}

        {/* Account footer */}
        <footer className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 py-6 text-sm dark:border-gray-800">
          <p className={mutedClass}>
            Part of the NexCart community.
          </p>
          <Link
            to="/"
            className="font-semibold text-blue-600 transition hover:text-cyan-600 dark:text-cyan-400"
          >
            Back to Home →
          </Link>
        </footer>
      </div>
    </main>
  );
}

export default Profile;