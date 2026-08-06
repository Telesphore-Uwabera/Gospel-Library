import { useState } from 'react';
import {
  BarChart2, BookOpen, Users, ShoppingBag, Upload, Edit2,
  Trash2, TrendingUp, DollarSign, Download, Eye, Star,
} from 'lucide-react';
import { books } from '../data/books';
import { formatPrice } from '../utils/format';

type Tab = 'dashboard' | 'books' | 'orders' | 'customers';

export default function Admin() {
  const [tab, setTab] = useState<Tab>('dashboard');

  const totalRevenue = books.reduce((s, b) => s + b.price * b.reviewCount * 0.3, 0);
  const totalDownloads = books.reduce((s, b) => s + b.reviewCount * 2, 0);

  const tabs: { id: Tab; label: string; icon: React.ReactNode }[] = [
    { id: 'dashboard', label: 'Dashboard', icon: <BarChart2 size={18} /> },
    { id: 'books', label: 'Books', icon: <BookOpen size={18} /> },
    { id: 'orders', label: 'Orders', icon: <ShoppingBag size={18} /> },
    { id: 'customers', label: 'Customers', icon: <Users size={18} /> },
  ];

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-primary-900 text-white flex-shrink-0 hidden md:flex flex-col">
        <div className="p-6 border-b border-primary-700">
          <div className="flex items-center gap-2">
            <div className="bg-gold-500 p-1.5 rounded-lg">
              <BookOpen size={18} className="text-primary-900" />
            </div>
            <div>
              <p className="font-serif font-bold leading-none">Gospel Library</p>
              <p className="text-xs text-gold-400">Admin Dashboard</p>
            </div>
          </div>
        </div>
        <nav className="p-4 space-y-1 flex-1">
          {tabs.map(({ id, label, icon }) => (
            <button
              key={id}
              onClick={() => setTab(id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                tab === id ? 'bg-gold-500 text-primary-900' : 'text-primary-200 hover:bg-primary-800'
              }`}
            >
              {icon} {label}
            </button>
          ))}
        </nav>
        <div className="p-4 border-t border-primary-700">
          <p className="text-xs text-primary-400">Admin Panel v1.0</p>
        </div>
      </aside>

      {/* Content */}
      <main className="flex-1 overflow-auto">
        {/* Top bar */}
        <header className="bg-white border-b border-gray-200 px-8 py-4 flex items-center justify-between sticky top-0 z-10">
          <h1 className="font-bold text-primary-800 text-xl capitalize">{tab}</h1>
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-primary-700 flex items-center justify-center text-white font-bold text-sm">A</div>
            <div className="hidden sm:block">
              <p className="text-sm font-semibold text-primary-800">Administrator</p>
              <p className="text-xs text-gray-400">admin@gospellibrary.rw</p>
            </div>
          </div>
        </header>

        {/* Mobile tabs */}
        <div className="md:hidden flex border-b border-gray-200 bg-white overflow-x-auto">
          {tabs.map(({ id, label }) => (
            <button key={id} onClick={() => setTab(id)} className={`flex-shrink-0 px-4 py-3 text-sm font-medium border-b-2 transition-colors ${tab === id ? 'border-primary-600 text-primary-700' : 'border-transparent text-gray-500'}`}>
              {label}
            </button>
          ))}
        </div>

        <div className="p-6 md:p-8">
          {/* Dashboard */}
          {tab === 'dashboard' && (
            <div>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
                {[
                  { label: 'Total Revenue', value: formatPrice(Math.round(totalRevenue)), icon: <DollarSign size={22} />, color: 'bg-green-500', change: '+12%' },
                  { label: 'Books Sold', value: '1,284', icon: <BookOpen size={22} />, color: 'bg-primary-600', change: '+8%' },
                  { label: 'Total Downloads', value: totalDownloads.toLocaleString(), icon: <Download size={22} />, color: 'bg-accent-500', change: '+23%' },
                  { label: 'Active Users', value: '892', icon: <Users size={22} />, color: 'bg-gold-500', change: '+5%' },
                ].map(({ label, value, icon, color, change }) => (
                  <div key={label} className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm">
                    <div className="flex items-center justify-between mb-3">
                      <div className={`${color} text-white p-2.5 rounded-xl`}>{icon}</div>
                      <span className="text-xs font-semibold text-green-600 bg-green-50 px-2 py-0.5 rounded-full">{change}</span>
                    </div>
                    <p className="text-2xl font-bold text-primary-800">{value}</p>
                    <p className="text-sm text-gray-500 mt-0.5">{label}</p>
                  </div>
                ))}
              </div>

              {/* Best Sellers */}
              <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                <div className="px-6 py-5 border-b border-gray-100 flex items-center gap-2">
                  <TrendingUp size={18} className="text-primary-600" />
                  <h3 className="font-bold text-primary-800">Best Selling Books</h3>
                </div>
                <div className="divide-y divide-gray-50">
                  {books.filter((b) => b.isBestSeller).slice(0, 5).map((book, i) => (
                    <div key={book.id} className="flex items-center gap-4 px-6 py-4">
                      <span className="text-lg font-bold text-gray-200 w-6">#{i + 1}</span>
                      <img src={book.coverImage} alt={book.title} className="w-10 h-14 object-cover rounded-lg" />
                      <div className="flex-1 min-w-0">
                        <p className="font-semibold text-primary-800 line-clamp-1">{book.title}</p>
                        <p className="text-sm text-gray-400">{book.author}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-primary-700">{formatPrice(book.price)}</p>
                        <p className="text-xs text-gray-400">{book.reviewCount} sales</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Books management */}
          {tab === 'books' && (
            <div>
              <div className="flex items-center justify-between mb-6">
                <p className="text-gray-500 text-sm">{books.length} books total</p>
                <button className="flex items-center gap-2 bg-primary-700 hover:bg-primary-800 text-white font-semibold text-sm px-4 py-2.5 rounded-xl transition-colors">
                  <Upload size={16} />
                  Upload New Book
                </button>
              </div>

              <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-gray-50 border-b border-gray-100">
                      <tr>
                        <th className="text-left text-xs font-bold text-gray-500 uppercase tracking-wide px-6 py-4">Book</th>
                        <th className="text-left text-xs font-bold text-gray-500 uppercase tracking-wide px-4 py-4">Category</th>
                        <th className="text-left text-xs font-bold text-gray-500 uppercase tracking-wide px-4 py-4">Price</th>
                        <th className="text-left text-xs font-bold text-gray-500 uppercase tracking-wide px-4 py-4">Sales</th>
                        <th className="text-left text-xs font-bold text-gray-500 uppercase tracking-wide px-4 py-4">Rating</th>
                        <th className="text-right text-xs font-bold text-gray-500 uppercase tracking-wide px-6 py-4">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-50">
                      {books.map((book) => (
                        <tr key={book.id} className="hover:bg-gray-50 transition-colors">
                          <td className="px-6 py-4">
                            <div className="flex items-center gap-3">
                              <img src={book.coverImage} alt={book.title} className="w-10 h-14 object-cover rounded-lg flex-shrink-0" />
                              <div className="min-w-0">
                                <p className="font-semibold text-primary-800 line-clamp-1">{book.title}</p>
                                <p className="text-sm text-gray-400">{book.author}</p>
                              </div>
                            </div>
                          </td>
                          <td className="px-4 py-4">
                            <span className="text-xs bg-primary-50 text-primary-600 px-2 py-1 rounded-full font-medium">{book.categoryName}</span>
                          </td>
                          <td className="px-4 py-4 font-medium text-primary-700">{formatPrice(book.price)}</td>
                          <td className="px-4 py-4 text-gray-600">{book.reviewCount}</td>
                          <td className="px-4 py-4">
                            <span className="flex items-center gap-1 text-gold-600 font-semibold">
                              <Star size={13} className="fill-gold-500 text-gold-500" />
                              {book.rating}
                            </span>
                          </td>
                          <td className="px-6 py-4">
                            <div className="flex items-center justify-end gap-2">
                              <button className="p-1.5 text-gray-400 hover:text-primary-600 hover:bg-primary-50 rounded-lg transition-colors"><Eye size={15} /></button>
                              <button className="p-1.5 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"><Edit2 size={15} /></button>
                              <button className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"><Trash2 size={15} /></button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* Orders */}
          {tab === 'orders' && (
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
              <div className="px-6 py-5 border-b border-gray-100">
                <h3 className="font-bold text-primary-800">Recent Orders</h3>
              </div>
              <div className="divide-y divide-gray-50">
                {Array.from({ length: 8 }, (_, i) => ({
                  id: `ORD-${1000 + i}`,
                  customer: ['Amina Uwase', 'Jean-Claude N.', 'Esperance M.', 'Ibrahim H.', 'Alice K.', 'Patrick R.', 'Grace U.', 'Moses K.'][i],
                  book: books[i % books.length].title,
                  amount: books[i % books.length].price,
                  date: new Date(Date.now() - i * 86400000 * 2).toLocaleDateString(),
                  status: i < 2 ? 'pending' : 'paid',
                })).map((order) => (
                  <div key={order.id} className="flex items-center gap-4 px-6 py-4 flex-wrap sm:flex-nowrap">
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-primary-800">{order.id}</p>
                      <p className="text-sm text-gray-500">{order.customer}</p>
                    </div>
                    <div className="flex-1 min-w-0 hidden sm:block">
                      <p className="text-sm text-gray-700 line-clamp-1">{order.book}</p>
                    </div>
                    <p className="font-bold text-primary-700 text-sm">{formatPrice(order.amount)}</p>
                    <p className="text-xs text-gray-400 w-24 text-right">{order.date}</p>
                    <span className={`text-xs font-bold px-3 py-1 rounded-full ${order.status === 'paid' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
                      {order.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Customers */}
          {tab === 'customers' && (
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
              <div className="px-6 py-5 border-b border-gray-100">
                <h3 className="font-bold text-primary-800">Customer Accounts</h3>
              </div>
              <div className="divide-y divide-gray-50">
                {[
                  { name: 'Amina Uwase', email: 'amina@example.com', books: 5, spent: 22000, joined: 'Jan 2024' },
                  { name: 'Jean-Claude Niyonsenga', email: 'jc@example.com', books: 3, spent: 15500, joined: 'Feb 2024' },
                  { name: 'Esperance Mukamana', email: 'esp@example.com', books: 8, spent: 36000, joined: 'Mar 2024' },
                  { name: 'Ibrahim Habimana', email: 'ibrahim@example.com', books: 2, spent: 9000, joined: 'Apr 2024' },
                  { name: 'Alice Kayitesi', email: 'alice@example.com', books: 4, spent: 19500, joined: 'May 2024' },
                ].map((customer) => (
                  <div key={customer.email} className="flex items-center gap-4 px-6 py-4">
                    <div className="w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center text-primary-700 font-bold text-sm flex-shrink-0">
                      {customer.name.charAt(0)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-primary-800">{customer.name}</p>
                      <p className="text-sm text-gray-400">{customer.email}</p>
                    </div>
                    <div className="hidden sm:block text-center">
                      <p className="font-semibold text-primary-800">{customer.books}</p>
                      <p className="text-xs text-gray-400">books</p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-primary-700">{formatPrice(customer.spent)}</p>
                      <p className="text-xs text-gray-400">Since {customer.joined}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
