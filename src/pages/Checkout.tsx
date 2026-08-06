import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronRight, Lock, CheckCircle, Download, Smartphone, Phone, CreditCard, Wallet, Mail as MailIcon } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { formatPrice } from '../utils/format';

type PaymentMethod = 'mtn' | 'airtel' | 'card' | 'paypal';

interface Form {
  fullName: string;
  email: string;
  phone: string;
}

export default function Checkout() {
  const { items, total, clearCart } = useCart();
  const { user, addPurchasedBook } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState<Form>({
    fullName: user?.name ?? '',
    email: user?.email ?? '',
    phone: '',
  });
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('mtn');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errors, setErrors] = useState<Partial<Form>>({});

  const validate = () => {
    const errs: Partial<Form> = {};
    if (!form.fullName.trim()) errs.fullName = 'Full name is required';
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email)) errs.email = 'Valid email is required';
    return errs;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }
    setLoading(true);
    // Simulate payment processing
    await new Promise((r) => setTimeout(r, 2000));
    items.forEach((item) => addPurchasedBook(item.book.id));
    clearCart();
    setLoading(false);
    setSuccess(true);
  };

  if (items.length === 0 && !success) {
    navigate('/cart');
    return null;
  }

  if (success) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center py-12 px-4">
        <div className="max-w-md w-full text-center">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle size={40} className="text-green-500" />
          </div>
          <h1 className="font-serif text-3xl font-bold text-primary-800 mb-3">Payment Successful!</h1>
          <p className="text-gray-600 mb-8">
            Your books are ready to download. We've also sent a confirmation to <strong>{form.email}</strong>.
          </p>

          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 mb-8 text-left space-y-3">
            <h3 className="font-semibold text-primary-800 mb-4">Your Books</h3>
            {[...items].map(({ book }) => (
              <div key={book.id} className="flex items-center justify-between py-2 border-b border-gray-50 last:border-0">
                <div className="flex items-center gap-3">
                  <img src={book.coverImage} alt={book.title} className="w-10 h-14 object-cover rounded-lg" />
                  <div>
                    <p className="text-sm font-semibold text-primary-800 line-clamp-1">{book.title}</p>
                    <p className="text-xs text-gray-400">{book.author}</p>
                  </div>
                </div>
                <button className="flex items-center gap-1.5 bg-primary-600 hover:bg-primary-700 text-white text-xs font-semibold px-3 py-1.5 rounded-lg transition-colors">
                  <Download size={12} />
                  Download
                </button>
              </div>
            ))}
          </div>

          <div className="space-y-3">
            <button
              onClick={() => navigate('/library')}
              className="w-full bg-primary-700 hover:bg-primary-800 text-white font-bold py-4 rounded-xl transition-colors flex items-center justify-center gap-2"
            >
              Go to My Library
            </button>
            <button
              onClick={() => navigate('/books')}
              className="w-full border border-primary-200 text-primary-700 font-semibold py-3 rounded-xl hover:bg-primary-50 transition-colors"
            >
              Continue Shopping
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-10">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Progress */}
        <div className="flex items-center gap-2 text-sm text-gray-500 mb-8">
          <span className="text-gray-400">Cart</span>
          <ChevronRight size={14} />
          <span className="font-semibold text-primary-700">Checkout</span>
          <ChevronRight size={14} />
          <span className="text-gray-400">Confirmation</span>
        </div>

        <h1 className="font-serif text-3xl font-bold text-primary-800 mb-8">Checkout</h1>

        <form onSubmit={handleSubmit}>
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Form */}
            <div className="lg:col-span-2 space-y-6">
              {/* Contact Info */}
              <div className="bg-white rounded-2xl p-7 border border-gray-100 shadow-sm">
                <h2 className="font-bold text-primary-800 text-lg mb-5">Contact Information</h2>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="sm:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">
                      Full Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      value={form.fullName}
                      onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                      placeholder="John Doe"
                      className={`w-full border rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 ${errors.fullName ? 'border-red-300' : 'border-gray-200'}`}
                    />
                    {errors.fullName && <p className="text-xs text-red-500 mt-1">{errors.fullName}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">
                      Email Address <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="you@example.com"
                      className={`w-full border rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 ${errors.email ? 'border-red-300' : 'border-gray-200'}`}
                    />
                    {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Phone (Optional)</label>
                    <input
                      type="tel"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="+250 7XX XXX XXX"
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                    />
                  </div>
                </div>
                <p className="text-xs text-gray-400 mt-3 flex items-center gap-1.5">
                  <MailIcon size={13} className="text-primary-400" />
                  Your download links will be sent to this email address.
                </p>
              </div>

              {/* Payment Method */}
              <div className="bg-white rounded-2xl p-7 border border-gray-100 shadow-sm">
                <h2 className="font-bold text-primary-800 text-lg mb-5">Payment Method</h2>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {(
                    [
                      { id: 'mtn',    label: 'MTN MoMo',    icon: <Smartphone size={22} />, color: 'from-yellow-400 to-yellow-500' },
                      { id: 'airtel', label: 'Airtel Money', icon: <Phone size={22} />,       color: 'from-red-400 to-red-500' },
                      { id: 'card',   label: 'Visa/MC',      icon: <CreditCard size={22} />,  color: 'from-blue-500 to-blue-600' },
                      { id: 'paypal', label: 'PayPal',       icon: <Wallet size={22} />,      color: 'from-blue-400 to-indigo-500' },
                    ] as { id: PaymentMethod; label: string; icon: React.ReactNode; color: string }[]
                  ).map(({ id, label, icon, color }) => (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setPaymentMethod(id)}
                      className={`relative flex flex-col items-center justify-center p-4 rounded-xl border-2 transition-all ${
                        paymentMethod === id
                          ? 'border-primary-500 bg-primary-50'
                          : 'border-gray-200 hover:border-primary-200 bg-white'
                      }`}
                    >
                      {paymentMethod === id && (
                        <div className="absolute top-2 right-2 w-4 h-4 bg-primary-600 rounded-full flex items-center justify-center">
                          <CheckCircle size={10} className="text-white" />
                        </div>
                      )}
                      <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${color} flex items-center justify-center text-white mb-1.5`}>
                        {icon}
                      </div>
                      <span className="text-xs font-semibold text-gray-700">{label}</span>
                    </button>
                  ))}
                </div>

                {/* Payment Details */}
                <div className="mt-5 p-4 bg-gray-50 rounded-xl">
                  {paymentMethod === 'mtn' && (
                    <div>
                      <p className="text-sm font-semibold text-gray-700 mb-3">MTN Mobile Money</p>
                      <input
                        type="tel"
                        placeholder="Enter MTN MoMo number (e.g. 0780000000)"
                        className="w-full border border-gray-200 bg-white rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                      />
                      <p className="text-xs text-gray-400 mt-2">You will receive a USSD push to confirm payment.</p>
                    </div>
                  )}
                  {paymentMethod === 'airtel' && (
                    <div>
                      <p className="text-sm font-semibold text-gray-700 mb-3">Airtel Money</p>
                      <input
                        type="tel"
                        placeholder="Enter Airtel number (e.g. 0730000000)"
                        className="w-full border border-gray-200 bg-white rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                      />
                      <p className="text-xs text-gray-400 mt-2">You will receive a USSD push to confirm payment.</p>
                    </div>
                  )}
                  {paymentMethod === 'card' && (
                    <div className="space-y-3">
                      <p className="text-sm font-semibold text-gray-700">Card Details</p>
                      <input type="text" placeholder="Card number" className="w-full border border-gray-200 bg-white rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500" />
                      <div className="grid grid-cols-2 gap-3">
                        <input type="text" placeholder="MM / YY" className="border border-gray-200 bg-white rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500" />
                        <input type="text" placeholder="CVV" className="border border-gray-200 bg-white rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500" />
                      </div>
                      <input type="text" placeholder="Name on card" className="w-full border border-gray-200 bg-white rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500" />
                    </div>
                  )}
                  {paymentMethod === 'paypal' && (
                    <div className="text-center py-4">
                      <p className="text-sm text-gray-600 mb-3">You will be redirected to PayPal to complete your payment.</p>
                      <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-semibold">
                        <Wallet size={16} /> Pay with PayPal
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Summary */}
            <div>
              <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm sticky top-24">
                <h3 className="font-bold text-primary-800 text-lg mb-5">Order Summary</h3>
                <div className="space-y-3 mb-4 max-h-60 overflow-y-auto">
                  {items.map(({ book }) => (
                    <div key={book.id} className="flex gap-3">
                      <img src={book.coverImage} alt={book.title} className="w-12 h-16 object-cover rounded-lg flex-shrink-0" />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-primary-800 line-clamp-2">{book.title}</p>
                        <p className="text-xs text-gray-400">PDF · {book.pages}p</p>
                        <p className="text-sm font-bold text-primary-700 mt-1">{formatPrice(book.price)}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="border-t border-gray-100 pt-4 mb-5">
                  <div className="flex justify-between items-center">
                    <span className="font-bold text-primary-800">Total</span>
                    <span className="font-bold text-xl text-primary-800">{formatPrice(total)}</span>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className={`w-full flex items-center justify-center gap-2 font-bold py-4 rounded-xl transition-all text-white ${
                    loading ? 'bg-primary-400 cursor-wait' : 'bg-primary-700 hover:bg-primary-800'
                  }`}
                >
                  {loading ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Processing…
                    </>
                  ) : (
                    <>
                      <Lock size={16} />
                      Pay {formatPrice(total)}
                    </>
                  )}
                </button>

                <p className="text-xs text-gray-400 text-center mt-3 flex items-center justify-center gap-1">
                  <Lock size={11} />
                  Secured with 256-bit SSL encryption
                </p>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
