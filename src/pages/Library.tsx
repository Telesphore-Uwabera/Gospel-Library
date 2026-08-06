import { Link } from 'react-router-dom';
import { Download, BookOpen, Library as LibraryIcon, ArrowRight, CheckCircle2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { books } from '../data/books';
import { formatDate } from '../utils/format';

export default function Library() {
  const { user, isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center px-4">
          <div className="w-20 h-20 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-5">
            <LibraryIcon size={32} className="text-primary-400" />
          </div>
          <h2 className="font-serif text-2xl font-bold text-primary-800 mb-2">Sign In to Access Your Library</h2>
          <p className="text-gray-500 mb-8">Your purchased books will be waiting here after you sign in.</p>
          <Link
            to="/login"
            className="bg-primary-700 hover:bg-primary-800 text-white font-bold px-8 py-3.5 rounded-full transition-colors inline-flex items-center gap-2"
          >
            Sign In <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    );
  }

  const purchasedBooks = books.filter((b) => user?.purchasedBooks.includes(b.id));

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-primary-800 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 bg-gold-500 rounded-xl flex items-center justify-center">
              <LibraryIcon size={28} className="text-primary-900" />
            </div>
            <div>
              <h1 className="font-serif text-3xl font-bold">My Library</h1>
              <p className="text-primary-300 mt-1">{purchasedBooks.length} {purchasedBooks.length === 1 ? 'book' : 'books'} purchased</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {purchasedBooks.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-2xl border border-gray-100">
            <div className="w-20 h-20 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-5">
              <BookOpen size={36} className="text-primary-300" />
            </div>
            <h3 className="font-serif text-xl font-bold text-primary-800 mb-2">Your library is empty</h3>
            <p className="text-gray-500 mb-6">Purchase your first book to start your digital collection.</p>
            <Link
              to="/books"
              className="bg-primary-700 hover:bg-primary-800 text-white font-bold px-6 py-3 rounded-full transition-colors inline-flex items-center gap-2"
            >
              Browse Books <ArrowRight size={16} />
            </Link>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {purchasedBooks.map((book) => (
                <div key={book.id} className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden hover:shadow-md transition-shadow">
                  <div className="flex gap-4 p-5">
                    <Link to={`/books/${book.id}`}>
                      <img
                        src={book.coverImage}
                        alt={book.title}
                        className="w-20 h-28 object-cover rounded-xl flex-shrink-0 shadow"
                      />
                    </Link>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs text-accent-500 font-semibold uppercase tracking-wide mb-1">{book.categoryName}</p>
                      <Link to={`/books/${book.id}`}>
                        <h3 className="font-serif font-bold text-primary-800 hover:text-primary-600 transition-colors leading-snug line-clamp-2 mb-1">
                          {book.title}
                        </h3>
                      </Link>
                      <p className="text-sm text-gray-500 mb-1">{book.author}</p>
                      <div className="flex items-center gap-3 text-xs text-gray-400 mt-2">
                        <span className="flex items-center gap-1">
                          <BookOpen size={11} />
                          {book.pages}p
                        </span>
                        <span>{book.fileSize}</span>
                      </div>
                    </div>
                  </div>
                  <div className="border-t border-gray-50 p-4">
                    <button className="w-full flex items-center justify-center gap-2 bg-primary-700 hover:bg-primary-800 text-white font-semibold py-2.5 rounded-xl text-sm transition-colors">
                      <Download size={15} />
                      Download PDF
                    </button>
                    <p className="text-xs text-gray-400 text-center mt-2">
                      Purchased {formatDate(book.publicationDate)}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-10 bg-primary-50 rounded-2xl p-6 border border-primary-100">
              <h3 className="font-semibold text-primary-800 mb-2 flex items-center gap-2">
                <LibraryIcon size={18} />
                About Your Downloads
              </h3>
              <ul className="text-sm text-primary-700 space-y-1">
                <li className="flex items-center gap-2"><CheckCircle2 size={14} className="text-primary-500 flex-shrink-0" /> All purchases are tied to your account for lifetime access</li>
                <li className="flex items-center gap-2"><CheckCircle2 size={14} className="text-primary-500 flex-shrink-0" /> Download links are generated securely and expire after 24 hours</li>
                <li className="flex items-center gap-2"><CheckCircle2 size={14} className="text-primary-500 flex-shrink-0" /> You can re-download any book from this page anytime</li>
                <li className="flex items-center gap-2"><CheckCircle2 size={14} className="text-primary-500 flex-shrink-0" /> Contact support if you have any download issues</li>
              </ul>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
