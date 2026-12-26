import { useState } from 'react';
import { Link } from 'react-router-dom';
import { User, LogOut, Package, Heart } from 'lucide-react';
import { useStore } from '../context/StoreContext.jsx';
import { formatPrice } from '../data/storeData.js';

export default function AuthPage() {
  const { user, loginUser, logoutUser, orders, wishlist } = useStore();
  const [mode, setMode] = useState('login');
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!form.email.trim() || !form.password.trim()) {
      setError('Please enter your email address and password.');
      return;
    }
    if (mode === 'signup' && !form.name.trim()) {
      setError('Please enter your full name to create your account.');
      return;
    }
    setError('');
    const displayName =
      mode === 'signup'
        ? form.name.trim()
        : form.email.split('@')[0].replace(/[._-]/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());

    loginUser({ name: displayName, email: form.email.trim().toLowerCase() });
  };

  if (user) {
    return (
      <div className="bg-[#FDFBF9]">
        <section className="border-b border-[#ECE0DC] bg-[#F8F0EC]">
          <div className="mx-auto flex max-w-5xl flex-col items-start justify-between gap-4 px-4 py-12 sm:flex-row sm:items-center sm:px-6 lg:px-8">
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#965560] text-white">
                <User className="h-6 w-6" />
              </div>
              <div>
                <p className="text-[11.5px] font-semibold tracking-[0.2em] text-[#965560] uppercase">
                  Member Account
                </p>
                <h1 className="font-serif text-[34px] font-medium leading-tight text-[#2E1E22]">
                  {user.name}
                </h1>
                <p className="text-[13.5px] text-[#6B5359]">{user.email}</p>
              </div>
            </div>
            <button
              type="button"
              onClick={logoutUser}
              className="inline-flex items-center gap-2 border border-[#DFCCC6] bg-white px-5 py-2.5 text-[12px] font-semibold tracking-[0.12em] text-[#3A282D] uppercase hover:border-[#965560] hover:text-[#965560]"
            >
              <LogOut className="h-3.5 w-3.5" />
              Sign Out
            </button>
          </div>
        </section>

        <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="mb-10 grid grid-cols-1 gap-5 sm:grid-cols-2">
            <Link
              to="/wishlist"
              className="flex items-center justify-between border border-[#E8D7D2] bg-white p-6 transition-colors hover:border-[#965560]"
            >
              <div>
                <p className="text-[11.5px] font-semibold tracking-[0.14em] text-[#8A7077] uppercase">
                  Saved Favorites
                </p>
                <p className="mt-1 font-serif text-[30px] tabular-nums text-[#2E1E22]">
                  {wishlist.length} Items
                </p>
              </div>
              <Heart className="h-7 w-7 text-[#965560]" />
            </Link>
            <div className="flex items-center justify-between border border-[#E8D7D2] bg-white p-6">
              <div>
                <p className="text-[11.5px] font-semibold tracking-[0.14em] text-[#8A7077] uppercase">
                  Orders Placed
                </p>
                <p className="mt-1 font-serif text-[30px] tabular-nums text-[#2E1E22]">
                  {orders.length} Orders
                </p>
              </div>
              <Package className="h-7 w-7 text-[#965560]" />
            </div>
          </div>

          <h2 className="font-serif text-[28px] font-medium text-[#2E1E22]">Order History</h2>
          {orders.length === 0 ? (
            <div className="mt-4 border border-[#E8D7D2] bg-white p-10 text-center">
              <p className="text-[14.5px] text-[#6B5359]">
                You have not placed any orders yet.
              </p>
              <Link
                to="/shop"
                className="mt-5 inline-block bg-[#965560] px-7 py-3 text-[12px] font-semibold tracking-[0.14em] text-white uppercase hover:bg-[#7E434D]"
              >
                Shop Best Sellers
              </Link>
            </div>
          ) : (
            <div className="mt-4 space-y-4">
              {orders.map((order) => (
                <div key={order.id} className="border border-[#E8D7D2] bg-white p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#EFE3DF] pb-3">
                    <div>
                      <span className="font-semibold text-[#2E1E22]">{order.id}</span>
                      <span className="mx-2 text-[#CBB5B0]">·</span>
                      <span className="text-[13px] text-[#6B5359]">{order.date}</span>
                    </div>
                    <span className="text-[13px] font-medium text-[#965560]">{order.status}</span>
                  </div>
                  <div className="mt-3 flex items-center justify-between text-[14px]">
                    <span className="text-[#5C454B]">
                      {order.items.reduce((sum, i) => sum + i.quantity, 0)} item(s) ·{' '}
                      {order.shipping.city}
                    </span>
                    <span className="font-semibold tabular-nums text-[#2E1E22]">
                      {formatPrice(order.total)}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#F8F0EC] px-4 py-14 sm:px-6 lg:py-20">
      <div className="mx-auto max-w-md border border-[#E8D7D2] bg-white p-8 sm:p-10">
        <div className="text-center">
          <p className="text-[11px] font-semibold tracking-[0.24em] text-[#965560] uppercase">
            Velvetique Beauty
          </p>
          <h1 className="mt-2 font-serif text-[36px] font-medium text-[#2E1E22]">
            {mode === 'login' ? 'Welcome Back' : 'Create Account'}
          </h1>
          <p className="mt-2 text-[13.5px] text-[#6B5359]">
            {mode === 'login'
              ? 'Sign in to view your saved favorites and order history.'
              : 'Join Velvetique Beauty for seamless checkout and exclusive offers.'}
          </p>
        </div>

        {/* Mode Toggle */}
        <div className="mt-7 grid grid-cols-2 border border-[#E8D7D2] bg-[#FAF4F1] p-1">
          <button
            type="button"
            onClick={() => {
              setMode('login');
              setError('');
            }}
            className={`py-2 text-[12px] font-semibold tracking-[0.1em] uppercase transition-colors ${
              mode === 'login' ? 'bg-white text-[#2E1E22] shadow-sm' : 'text-[#7A6168]'
            }`}
          >
            Sign In
          </button>
          <button
            type="button"
            onClick={() => {
              setMode('signup');
              setError('');
            }}
            className={`py-2 text-[12px] font-semibold tracking-[0.1em] uppercase transition-colors ${
              mode === 'signup' ? 'bg-white text-[#2E1E22] shadow-sm' : 'text-[#7A6168]'
            }`}
          >
            Sign Up
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          {error && (
            <p className="border border-[#DFB3B3] bg-[#FCF2F2] px-3.5 py-2.5 text-[12.5px] text-[#8F3535]">
              {error}
            </p>
          )}

          {mode === 'signup' && (
            <div>
              <label className="mb-1.5 block text-[12px] font-semibold tracking-[0.08em] text-[#3A282D] uppercase">
                Full Name
              </label>
              <input
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Hina Malik"
                className="w-full border border-[#DFCCC6] px-3.5 py-2.5 text-[14px] focus:border-[#965560] focus:outline-none"
              />
            </div>
          )}

          <div>
            <label className="mb-1.5 block text-[12px] font-semibold tracking-[0.08em] text-[#3A282D] uppercase">
              Email Address
            </label>
            <input
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              placeholder="you@example.com"
              className="w-full border border-[#DFCCC6] px-3.5 py-2.5 text-[14px] focus:border-[#965560] focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-[12px] font-semibold tracking-[0.08em] text-[#3A282D] uppercase">
              Password
            </label>
            <input
              type="password"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              placeholder="Enter password"
              className="w-full border border-[#DFCCC6] px-3.5 py-2.5 text-[14px] focus:border-[#965560] focus:outline-none"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-[#965560] py-3.5 text-[12px] font-semibold tracking-[0.14em] text-white uppercase transition-colors hover:bg-[#7E434D]"
          >
            {mode === 'login' ? 'Sign In' : 'Create Account'}
          </button>
        </form>

        <p className="mt-5 text-center text-[12px] text-[#8A7077]">
          Account preferences and order history are saved locally on this device.
        </p>
      </div>
    </div>
  );
}
