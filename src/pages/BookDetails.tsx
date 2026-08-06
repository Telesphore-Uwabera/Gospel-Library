import { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  ShoppingCart, Download, BookOpen, Globe, Tag, Calendar,
  HardDrive, ChevronLeft, Share2, Heart, Check, Eye,
} from 'lucide-react';
import { books } from '../data/books';
import { formatPrice, formatDate } from '../utils/format';
import StarRating from '../components/StarRating';
import BookCard from '../components/BookCard';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

export default function BookDetails() {
  const { id } = useParams<{ id: string }>();
  const book = books.find((b) => b.id === id);
  const { addItem, isInCart } = useCart();
  const { isAuthenticated, user } = useAuth();
  const navigate = useNavigate();
  const [wishlisted, setWishlisted] = useState(false);
  const [activeTab, setActiveTab] = useState<'description' | 'details'>('description');

  if (!book) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="w-20 h-20 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-5">
            <BookOpen size={36} className="text-primary-300" />
          </div>
          <h2 className="text-2xl font-bold text-primary-800 mb-2">Book not found</h2>
          <Link to="/books" className="text-primary-600 hover:underline">Back to Books</Link>
        </div>
      </div>
    );
  }

  const inCart = isInCart(book.id);
  const owned = user?.purchasedBooks.includes(book.id);
  const related = books.filter((b) => b.categoryId === book.categoryId && b.id !== book.id).slice(0, 4);

  const handleBuyNow = () => {
    addItem(book);
    navigate('/checkout');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Breadcrumb */}
      <div className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <nav className="flex items-center gap-2 text-sm text-gray-500">
            <Link to="/" className="hover:text-primary-600 transition-colors">Home</Link>
            <ChevronLeft size={14} className="rotate-180" />
            <Link to="/books" className="hover:text-primary-600 transition-colors">Books</Link>
            <ChevronLeft size={14} className="rotate-180" />
            <Link to={`/books?category=${book.categoryId}`} className="hover:text-primary-600 transition-colors">
              {book.categoryName}
            </Link>
            <ChevronLeft size={14} className="rotate-180" />
            <span className="text-primary-800 font-medium truncate max-w-xs">{book.title}</span>
          </nav>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid lg:grid-cols-3 gap-10">
          {/* Left: Cover */}
          <div className="lg:col-span-1">
            <div className="sticky top-24">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl aspect-[3/4] bg-gray-100">
                <img
                  src={book.coverImage}
                  alt={book.title}
                  className="w-full h-full object-cover"
                />
                {book.isNewRelease && (
                  <div className="absolute top-4 left-4">
                    <span className="bg-gold-500 text-white text-xs font-bold px-3 py-1 rounded-full">New Release</span>
                  </div>
                )}
                {book.isBestSeller && (
                  <div className="absolute top-4 right-4">
                    <span className="bg-accent-500 text-white text-xs font-bold px-3 py-1 rounded-full">Bestseller</span>
                  </div>
                )}
              </div>

              {/* Quick stats */}
              <div className="mt-5 grid grid-cols-2 gap-3">
                {[
                  { icon: <BookOpen size={16} />, label: 'Pages', value: `${book.pages}` },
                  { icon: <Globe size={16} />, label: 'Language', value: book.language },
                  { icon: <HardDrive size={16} />, label: 'File Size', value: book.fileSize },
                  { icon: <Calendar size={16} />, label: 'Published', value: new Date(book.publicationDate).getFullYear().toString() },
                ].map(({ icon, label, value }) => (
                  <div key={label} className="bg-white rounded-xl p-3 border border-gray-100 flex items-center gap-2">
                    <span className="text-primary-400">{icon}</span>
                    <div>
                      <p className="text-xs text-gray-400">{label}</p>
                      <p className="text-sm font-semibold text-primary-800">{value}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Details */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
              <div className="flex items-start justify-between gap-4 mb-4">
                <div>
                  <Link
                    to={`/books?category=${book.categoryId}`}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-accent-500 uppercase tracking-wide bg-accent-50 px-3 py-1 rounded-full mb-3"
                  >
                    <Tag size={11} />
                    {book.categoryName}
                  </Link>
                  <h1 className="font-serif text-3xl md:text-4xl font-bold text-primary-900 leading-tight">
                    {book.title}
                  </h1>
                </div>
                <button
                  onClick={() => setWishlisted(!wishlisted)}
                  className={`flex-shrink-0 p-2.5 rounded-xl border transition-all ${wishlisted ? 'bg-red-50 border-red-200 text-red-500' : 'border-gray-200 text-gray-400 hover:border-red-200 hover:text-red-400'}`}
                >
                  <Heart size={20} className={wishlisted ? 'fill-red-500' : ''} />
                </button>
              </div>

              <p className="text-lg text-primary-600 font-medium mb-4">by {book.author}</p>

              <div className="flex items-center gap-4 mb-6">
                <StarRating rating={book.rating} reviewCount={book.reviewCount} size="lg" />
                <button className="flex items-center gap-1 text-sm text-primary-600 hover:underline">
                  <Eye size={14} />
                  Preview Sample
                </button>
              </div>

              {/* Price & Actions */}
              <div className="bg-gray-50 rounded-xl p-5 mb-8">
                <div className="flex items-baseline gap-2 mb-5">
                  <span className="text-4xl font-bold text-primary-800">{formatPrice(book.price)}</span>
                  <span className="text-sm text-gray-400">PDF · Instant Download</span>
                </div>

                {owned ? (
                  <div className="space-y-3">
                    <div className="flex items-center gap-2 text-green-600 font-semibold">
                      <Check size={18} />
                      You own this book
                    </div>
                    <Link
                      to="/library"
                      className="w-full flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white font-bold py-3.5 rounded-xl transition-colors"
                    >
                      <Download size={18} />
                      Go to My Library
                    </Link>
                  </div>
                ) : (
                  <div className="space-y-3">
                    <button
                      onClick={handleBuyNow}
                      className="w-full flex items-center justify-center gap-2 bg-primary-700 hover:bg-primary-800 text-white font-bold py-3.5 rounded-xl transition-colors text-lg"
                    >
                      Buy Now — {formatPrice(book.price)}
                    </button>
                    <button
                      onClick={() => {
                        if (!isAuthenticated) { navigate('/login'); return; }
                        addItem(book);
                      }}
                      disabled={inCart}
                      className={`w-full flex items-center justify-center gap-2 font-semibold py-3 rounded-xl transition-colors border ${
                        inCart
                          ? 'bg-gray-100 text-gray-400 border-gray-200 cursor-default'
                          : 'border-primary-300 text-primary-700 hover:bg-primary-50'
                      }`}
                    >
                      <ShoppingCart size={18} />
                      {inCart ? 'Added to Cart' : 'Add to Cart'}
                    </button>
                  </div>
                )}

                <div className="mt-4 flex items-center justify-center gap-4 text-xs text-gray-400">
                  <span className="flex items-center gap-1"><Check size={11} className="text-green-500" /> Instant PDF delivery</span>
                  <span className="flex items-center gap-1"><Check size={11} className="text-green-500" /> Lifetime access</span>
                  <span className="flex items-center gap-1"><Check size={11} className="text-green-500" /> Secure payment</span>
                </div>

                {/* Payment methods */}
                <div className="mt-4 flex flex-wrap items-center gap-2 justify-center">
                  {['MTN MoMo', 'Airtel Money', 'Visa/MC', 'PayPal'].map((p) => (
                    <span key={p} className="bg-white border border-gray-200 text-xs text-gray-600 px-2.5 py-1 rounded-lg">
                      {p}
                    </span>
                  ))}
                </div>
              </div>

              {/* Tabs */}
              <div className="border-b border-gray-100 flex gap-6 mb-6">
                {(['description', 'details'] as const).map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`pb-3 text-sm font-semibold capitalize border-b-2 transition-colors -mb-px ${
                      activeTab === tab
                        ? 'border-primary-600 text-primary-700'
                        : 'border-transparent text-gray-500 hover:text-gray-700'
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>

              {activeTab === 'description' && (
                <div>
                  <p className="text-gray-700 leading-relaxed text-base">{book.description}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {book.tags.map((tag) => (
                      <span key={tag} className="bg-primary-50 text-primary-600 text-xs font-medium px-3 py-1 rounded-full">
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'details' && (
                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[
                    { label: 'Author', value: book.author },
                    { label: 'Category', value: book.categoryName },
                    { label: 'Pages', value: `${book.pages} pages` },
                    { label: 'Language', value: book.language },
                    { label: 'File Size', value: book.fileSize },
                    { label: 'Format', value: 'PDF (Digital)' },
                    { label: 'Published', value: formatDate(book.publicationDate) },
                    { label: 'ISBN', value: `GL-${book.id.padStart(6, '0')}` },
                  ].map(({ label, value }) => (
                    <div key={label} className="flex items-start gap-3">
                      <dt className="text-sm text-gray-500 w-24 flex-shrink-0">{label}</dt>
                      <dd className="text-sm font-medium text-primary-800">{value}</dd>
                    </div>
                  ))}
                </dl>
              )}

              {/* Share */}
              <div className="mt-8 pt-6 border-t border-gray-100 flex items-center gap-3">
                <Share2 size={16} className="text-gray-400" />
                <span className="text-sm text-gray-500">Share this book:</span>
                {['WhatsApp', 'Facebook', 'Twitter'].map((s) => (
                  <a key={s} href="#" className="text-xs text-primary-600 hover:text-primary-800 underline">{s}</a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Related Books */}
        {related.length > 0 && (
          <div className="mt-16">
            <h2 className="font-serif text-2xl font-bold text-primary-800 mb-6">More in {book.categoryName}</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
              {related.map((b) => <BookCard key={b.id} book={b} />)}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
