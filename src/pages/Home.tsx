import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Search, ArrowRight, Download, Shield, Star, ChevronRight, Mail,
  BookOpen, ShoppingCart, CreditCard, Inbox, CheckCircle2,
} from 'lucide-react';
import CategoryIcon from '../components/CategoryIcon';
import { books, categories, testimonials } from '../data/books';
import BookCard from '../components/BookCard';
import StarRating from '../components/StarRating';

export default function Home() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [search, setSearch] = useState('');
  const navigate = useNavigate();

  const featured = books.filter((b) => b.isFeatured).slice(0, 4);
  const newReleases = books.filter((b) => b.isNewRelease).slice(0, 4);
  const bestSellers = books.filter((b) => b.isBestSeller).slice(0, 4);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (search.trim()) navigate(`/books?q=${encodeURIComponent(search.trim())}`);
  };

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) setSubscribed(true);
  };

  return (
    <div className="min-h-screen">
      {/* ── Hero ── */}
      <section className="relative bg-primary-800 text-white overflow-hidden">
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-primary-700/60 border border-primary-600 rounded-full px-4 py-1.5 text-sm text-gold-300 mb-6">
                <Star size={14} className="fill-gold-400 text-gold-400" />
                Over 500 Christian PDF books
              </div>
              <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-5">
                Grow Your Faith,{' '}
                <span className="text-gold-400">One Book</span>{' '}
                at a Time
              </h1>
              <p className="text-primary-200 text-lg leading-relaxed mb-8">
                Discover a curated collection of Christian books — instantly downloadable as PDFs.
                Pay securely with MTN MoMo, Airtel Money, or card and receive your book within seconds.
              </p>

              {/* Search */}
              <form onSubmit={handleSearch} className="flex gap-2 mb-8">
                <div className="relative flex-1">
                  <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search by title, author or category…"
                    className="w-full bg-white/10 border border-white/20 rounded-full pl-11 pr-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-gold-500 text-sm"
                  />
                </div>
                <button
                  type="submit"
                  className="bg-gold-500 hover:bg-gold-400 text-primary-900 font-semibold px-6 py-3 rounded-full transition-colors text-sm flex-shrink-0"
                >
                  Search
                </button>
              </form>

              <div className="flex flex-wrap gap-3">
                <Link
                  to="/books"
                  className="bg-gold-500 hover:bg-gold-400 text-primary-900 font-bold px-8 py-3.5 rounded-full transition-colors flex items-center gap-2"
                >
                  Browse All Books <ArrowRight size={18} />
                </Link>
                <Link
                  to="/books?filter=featured"
                  className="border border-white/30 hover:bg-white/10 text-white font-semibold px-8 py-3.5 rounded-full transition-colors"
                >
                  Featured Books
                </Link>
              </div>
            </div>

            {/* Hero book stack */}
            <div className="hidden md:flex justify-center items-center relative">
              <div className="relative">
                {featured.slice(0, 3).map((book, i) => (
                  <div
                    key={book.id}
                    className="absolute rounded-xl overflow-hidden shadow-2xl"
                    style={{
                      width: 160,
                      height: 220,
                      top: `${i * 20}px`,
                      left: `${i * 25}px`,
                      transform: `rotate(${(i - 1) * 6}deg)`,
                      zIndex: 3 - i,
                    }}
                  >
                    <img src={book.coverImage} alt={book.title} className="w-full h-full object-cover" />
                  </div>
                ))}
                <div style={{ width: 160, height: 220, visibility: 'hidden' }} />
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 border-t border-primary-700 pt-10">
            {[
              { value: '500+', label: 'PDF Books' },
              { value: '12K+', label: 'Happy Readers' },
              { value: '10', label: 'Categories' },
              { value: '3', label: 'Languages' },
            ].map(({ value, label }) => (
              <div key={label} className="text-center">
                <div className="text-3xl font-bold text-gold-400 mb-1">{value}</div>
                <div className="text-sm text-primary-300">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── How it works ── */}
      <section className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-serif text-3xl font-bold text-primary-800 mb-2">How It Works</h2>
            <p className="text-gray-500">Get your book in under 2 minutes</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { step: '01', icon: <BookOpen size={28} className="text-primary-600 group-hover:text-white transition-colors" />, title: 'Browse', desc: 'Explore hundreds of Christian books by category or title' },
              { step: '02', icon: <ShoppingCart size={28} className="text-primary-600 group-hover:text-white transition-colors" />, title: 'Add to Cart', desc: 'Select your books and proceed to checkout' },
              { step: '03', icon: <CreditCard size={28} className="text-primary-600 group-hover:text-white transition-colors" />, title: 'Pay Securely', desc: 'Use MTN MoMo, Airtel, Visa, or PayPal' },
              { step: '04', icon: <Inbox size={28} className="text-primary-600 group-hover:text-white transition-colors" />, title: 'Download', desc: 'Receive your PDF instantly and access it anytime' },
            ].map(({ step, icon, title, desc }) => (
              <div key={step} className="text-center group">
                <div className="relative mx-auto mb-4 w-16 h-16 bg-primary-100 rounded-2xl flex items-center justify-center group-hover:bg-primary-600 transition-colors">
                  {icon}
                  <span className="absolute -top-2 -right-2 bg-gold-500 text-primary-900 text-xs font-bold w-6 h-6 flex items-center justify-center rounded-full">
                    {step}
                  </span>
                </div>
                <h3 className="font-semibold text-primary-800 mb-1">{title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Categories ── */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="font-serif text-3xl font-bold text-primary-800">Browse Categories</h2>
              <p className="text-gray-500 mt-1">Find books that speak to your season</p>
            </div>
            <Link to="/categories" className="hidden sm:flex items-center gap-1 text-primary-600 font-semibold hover:text-primary-800 text-sm">
              View All <ChevronRight size={16} />
            </Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
            {categories.map((cat) => (
              <Link
                key={cat.id}
                to={`/books?category=${cat.id}`}
                className="group bg-white border border-gray-100 hover:border-primary-200 hover:bg-primary-50 rounded-xl p-4 text-center transition-all hover:shadow-md"
              >
                <div className="flex items-center justify-center w-10 h-10 mb-2 mx-auto bg-primary-100 rounded-xl group-hover:bg-primary-600 transition-colors">
                  <CategoryIcon name={cat.icon} size={20} className="text-primary-600 group-hover:text-white transition-colors" />
                </div>
                <p className="text-sm font-semibold text-primary-800 group-hover:text-primary-600 transition-colors leading-snug">
                  {cat.name}
                </p>
                <p className="text-xs text-gray-400 mt-0.5">{cat.count} books</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── Featured Books ── */}
      <section className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="font-serif text-3xl font-bold text-primary-800">Featured Books</h2>
              <p className="text-gray-500 mt-1">Hand-picked by our editorial team</p>
            </div>
            <Link to="/books?filter=featured" className="hidden sm:flex items-center gap-1 text-primary-600 font-semibold hover:text-primary-800 text-sm">
              View All <ChevronRight size={16} />
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
            {featured.map((book) => <BookCard key={book.id} book={book} />)}
          </div>
        </div>
      </section>

      {/* ── New Releases ── */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="font-serif text-3xl font-bold text-primary-800">New Releases</h2>
              <p className="text-gray-500 mt-1">Fresh arrivals this season</p>
            </div>
            <Link to="/books?filter=new" className="hidden sm:flex items-center gap-1 text-primary-600 font-semibold hover:text-primary-800 text-sm">
              View All <ChevronRight size={16} />
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
            {newReleases.map((book) => <BookCard key={book.id} book={book} />)}
          </div>
        </div>
      </section>

      {/* ── Best Sellers ── */}
      <section className="bg-primary-800 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="font-serif text-3xl font-bold text-white">Best Sellers</h2>
              <p className="text-primary-300 mt-1">Most loved by our community</p>
            </div>
            <Link to="/books?filter=bestseller" className="hidden sm:flex items-center gap-1 text-gold-400 font-semibold hover:text-gold-300 text-sm">
              View All <ChevronRight size={16} />
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
            {bestSellers.map((book) => <BookCard key={book.id} book={book} />)}
          </div>
        </div>
      </section>

      {/* ── Trust Badges ── */}
      <section className="py-14 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: <Download size={28} className="text-primary-600" />,
                title: 'Instant Download',
                desc: 'Receive your PDF the moment payment is confirmed. No waiting, no delays.',
              },
              {
                icon: <Shield size={28} className="text-primary-600" />,
                title: 'Secure & Private',
                desc: 'Your purchases are protected. PDF files are served via secure, time-limited links.',
              },
              {
                icon: <Star size={28} className="text-gold-500" />,
                title: 'Lifetime Access',
                desc: 'Re-download your purchased books anytime from your personal library.',
              },
            ].map(({ icon, title, desc }) => (
              <div key={title} className="flex gap-4">
                <div className="flex-shrink-0 w-14 h-14 bg-primary-50 rounded-2xl flex items-center justify-center">
                  {icon}
                </div>
                <div>
                  <h3 className="font-semibold text-primary-800 mb-1">{title}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Testimonials ── */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-serif text-3xl font-bold text-primary-800 mb-2">What Readers Say</h2>
            <p className="text-gray-500">Thousands of believers trust Gospel Library</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {testimonials.map((t) => (
              <div key={t.id} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                <StarRating rating={t.rating} size="sm" />
                <p className="text-sm text-gray-600 leading-relaxed mt-3 mb-5 line-clamp-4">
                  "{t.text}"
                </p>
                <div className="flex items-center gap-3">
                  <img
                    src={t.avatar}
                    alt={t.name}
                    className="w-10 h-10 rounded-full object-cover"
                  />
                  <div>
                    <p className="text-sm font-semibold text-primary-800">{t.name}</p>
                    <p className="text-xs text-gray-400">{t.location}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Newsletter ── */}
      <section className="py-16 bg-gradient-to-br from-accent-600 to-primary-700 text-white">
        <div className="max-w-2xl mx-auto px-4 text-center">
          <div className="w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center mx-auto mb-5">
            <Mail size={28} className="text-gold-400" />
          </div>
          <h2 className="font-serif text-3xl font-bold mb-3">Stay Inspired</h2>
          <p className="text-primary-200 mb-8">
            Subscribe to our newsletter and be the first to know about new releases, featured books, and exclusive discounts.
          </p>
          {subscribed ? (
            <div className="bg-white/10 border border-white/20 rounded-xl px-6 py-4 text-gold-300 font-semibold flex items-center justify-center gap-2">
              <CheckCircle2 size={18} /> You're subscribed! Welcome to the community.
            </div>
          ) : (
            <form onSubmit={handleSubscribe} className="flex gap-2 max-w-md mx-auto">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                required
                className="flex-1 bg-white/10 border border-white/20 rounded-full px-5 py-3 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-gold-500 text-sm"
              />
              <button
                type="submit"
                className="bg-gold-500 hover:bg-gold-400 text-primary-900 font-bold px-6 py-3 rounded-full transition-colors text-sm flex-shrink-0"
              >
                Subscribe
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
