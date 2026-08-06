import { Link } from 'react-router-dom';
import { ArrowRight, Receipt } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { books } from '../data/books';
import { formatPrice } from '../utils/format';

export default function Orders() {
  const { user, isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center px-4">
          <div className="w-20 h-20 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-5">
            <Receipt size={32} className="text-primary-400" />
          </div>
          <h2 className="font-serif text-2xl font-bold text-primary-800 mb-2">Sign In to View Orders</h2>
          <p className="text-gray-500 mb-8">Your order history will appear here.</p>
          <Link to="/login" className="bg-primary-700 text-white font-bold px-8 py-3.5 rounded-full inline-flex items-center gap-2">
            Sign In <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    );
  }

  const purchasedBooks = books.filter((b) => user?.purchasedBooks.includes(b.id));
  const total = purchasedBooks.reduce((s, b) => s + b.price, 0);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-primary-800 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="font-serif text-3xl font-bold">Order History</h1>
          <p className="text-primary-300 mt-1">All your purchases in one place</p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {purchasedBooks.length === 0 ? (
          <div className="bg-white rounded-2xl border border-gray-100 p-16 text-center">
            <div className="w-20 h-20 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-5">
              <Receipt size={36} className="text-primary-300" />
            </div>
            <h3 className="font-serif text-xl font-bold text-primary-800 mb-2">No orders yet</h3>
            <p className="text-gray-500 mb-6">Your purchase history will appear here.</p>
            <Link to="/books" className="bg-primary-700 text-white font-bold px-6 py-3 rounded-full inline-flex items-center gap-2">
              Browse Books <ArrowRight size={16} />
            </Link>
          </div>
        ) : (
          <>
            {/* Summary */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-8">
              {[
                { label: 'Books Purchased', value: purchasedBooks.length },
                { label: 'Total Spent', value: formatPrice(total) },
                { label: 'Downloads Available', value: purchasedBooks.length },
              ].map(({ label, value }) => (
                <div key={label} className="bg-white rounded-xl border border-gray-100 p-4 text-center">
                  <p className="text-2xl font-bold text-primary-800">{value}</p>
                  <p className="text-sm text-gray-500 mt-1">{label}</p>
                </div>
              ))}
            </div>

            {/* Order card */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
              <div className="bg-gray-50 px-6 py-4 border-b border-gray-100 flex items-center justify-between">
                <div>
                  <p className="font-semibold text-primary-800">Order #GL-{Date.now().toString().slice(-6)}</p>
                  <p className="text-sm text-gray-500">Payment confirmed • {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
                </div>
                <span className="bg-green-100 text-green-700 text-xs font-bold px-3 py-1 rounded-full">Paid</span>
              </div>
              <div className="divide-y divide-gray-50">
                {purchasedBooks.map((book) => (
                  <div key={book.id} className="flex items-center gap-4 px-6 py-4">
                    <img src={book.coverImage} alt={book.title} className="w-12 h-16 object-cover rounded-lg" />
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-primary-800 line-clamp-1">{book.title}</p>
                      <p className="text-sm text-gray-500">{book.author} · PDF</p>
                    </div>
                    <span className="font-bold text-primary-700 text-sm">{formatPrice(book.price)}</span>
                  </div>
                ))}
              </div>
              <div className="bg-gray-50 px-6 py-4 border-t border-gray-100 flex justify-between items-center">
                <span className="font-bold text-primary-800">Total</span>
                <span className="font-bold text-primary-800 text-lg">{formatPrice(total)}</span>
              </div>
            </div>

            <div className="mt-6 text-center">
              <Link to="/library" className="text-primary-600 font-semibold hover:text-primary-800 transition-colors inline-flex items-center gap-1">
                Go to My Library to Download <ArrowRight size={16} />
              </Link>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
