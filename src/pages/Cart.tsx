import { Link } from 'react-router-dom';
import { Trash2, ShoppingBag, ArrowRight, Tag } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { formatPrice } from '../utils/format';

export default function Cart() {
  const { items, removeItem, total, itemCount } = useCart();

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center py-20 px-4">
          <div className="w-20 h-20 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-5">
            <ShoppingBag size={32} className="text-primary-400" />
          </div>
          <h2 className="font-serif text-2xl font-bold text-primary-800 mb-2">Your cart is empty</h2>
          <p className="text-gray-500 mb-8">Discover books that will strengthen your faith journey.</p>
          <Link
            to="/books"
            className="bg-primary-700 hover:bg-primary-800 text-white font-bold px-8 py-3.5 rounded-full transition-colors inline-flex items-center gap-2"
          >
            Browse Books <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-10">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="font-serif text-3xl font-bold text-primary-800 mb-8">
          Shopping Cart <span className="text-lg font-normal text-gray-400 font-sans">({itemCount} {itemCount === 1 ? 'item' : 'items'})</span>
        </h1>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Items */}
          <div className="lg:col-span-2 space-y-4">
            {items.map(({ book }) => (
              <div key={book.id} className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm flex gap-4">
                <Link to={`/books/${book.id}`}>
                  <img
                    src={book.coverImage}
                    alt={book.title}
                    className="w-20 h-28 object-cover rounded-xl flex-shrink-0"
                  />
                </Link>
                <div className="flex-1 min-w-0">
                  <Link
                    to={`/books/${book.id}`}
                    className="font-serif font-bold text-primary-800 hover:text-primary-600 transition-colors line-clamp-2 block mb-1"
                  >
                    {book.title}
                  </Link>
                  <p className="text-sm text-gray-500 mb-1">{book.author}</p>
                  <p className="text-xs text-gray-400 mb-3">PDF · {book.fileSize} · {book.pages} pages</p>
                  <div className="flex items-center justify-between">
                    <span className="text-lg font-bold text-primary-700">{formatPrice(book.price)}</span>
                    <button
                      onClick={() => removeItem(book.id)}
                      className="flex items-center gap-1.5 text-sm text-red-400 hover:text-red-600 transition-colors"
                    >
                      <Trash2 size={15} />
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div>
            <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm sticky top-24">
              <h3 className="font-bold text-primary-800 text-lg mb-5">Order Summary</h3>

              <div className="space-y-3 mb-5">
                {items.map(({ book }) => (
                  <div key={book.id} className="flex justify-between text-sm">
                    <span className="text-gray-600 truncate mr-3 flex-1">{book.title}</span>
                    <span className="font-medium text-primary-800 flex-shrink-0">{formatPrice(book.price)}</span>
                  </div>
                ))}
              </div>

              {/* Coupon */}
              <div className="mb-5 pb-5 border-b border-gray-100">
                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <Tag size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input
                      type="text"
                      placeholder="Coupon code"
                      className="w-full border border-gray-200 rounded-lg pl-8 pr-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                    />
                  </div>
                  <button className="bg-primary-100 hover:bg-primary-200 text-primary-700 font-semibold text-sm px-3 py-2 rounded-lg transition-colors">
                    Apply
                  </button>
                </div>
              </div>

              <div className="flex justify-between items-center mb-6">
                <span className="font-bold text-primary-800 text-lg">Total</span>
                <span className="font-bold text-primary-800 text-xl">{formatPrice(total)}</span>
              </div>

              <Link
                to="/checkout"
                className="block w-full bg-primary-700 hover:bg-primary-800 text-white font-bold py-4 rounded-xl text-center transition-colors flex items-center justify-center gap-2"
              >
                Proceed to Checkout <ArrowRight size={18} />
              </Link>

              <Link
                to="/books"
                className="block text-center text-sm text-primary-600 hover:text-primary-800 mt-4 transition-colors"
              >
                Continue Shopping
              </Link>

              <div className="mt-5 flex flex-wrap gap-2 justify-center">
                {['MTN MoMo', 'Airtel', 'Visa', 'PayPal'].map((p) => (
                  <span key={p} className="text-xs bg-gray-50 border border-gray-100 px-2 py-1 rounded text-gray-500">{p}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
