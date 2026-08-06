import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { categories, books } from '../data/books';
import CategoryIcon from '../components/CategoryIcon';

export default function Categories() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-primary-800 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="font-serif text-4xl font-bold mb-2">Book Categories</h1>
          <p className="text-primary-300">Browse by topic and find what speaks to your heart</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((cat) => {
            const catBooks = books.filter((b) => b.categoryId === cat.id).slice(0, 3);
            return (
              <Link
                key={cat.id}
                to={`/books?category=${cat.id}`}
                className="group bg-white rounded-2xl border border-gray-100 hover:border-primary-200 hover:shadow-lg transition-all overflow-hidden"
              >
                {/* Preview covers */}
                <div className="h-32 bg-gradient-to-br from-primary-100 to-primary-50 relative overflow-hidden">
                  {catBooks.map((book, i) => (
                    <img
                      key={book.id}
                      src={book.coverImage}
                      alt=""
                      className="absolute top-3 w-16 h-24 object-cover rounded-lg shadow-md group-hover:scale-105 transition-transform duration-500"
                      style={{ left: `${20 + i * 50}px`, transform: `rotate(${(i - 1) * 5}deg)`, zIndex: catBooks.length - i }}
                    />
                  ))}
                </div>
                <div className="p-5 flex items-center justify-between">
                  <div>
                    <div className="flex items-center gap-2.5 mb-1">
                      <div className="w-8 h-8 rounded-lg bg-primary-100 group-hover:bg-primary-600 transition-colors flex items-center justify-center flex-shrink-0">
                        <CategoryIcon name={cat.icon} size={16} className="text-primary-600 group-hover:text-white transition-colors" />
                      </div>
                      <h3 className="font-bold text-primary-800 group-hover:text-primary-600 transition-colors">{cat.name}</h3>
                    </div>
                    <p className="text-sm text-gray-400">{cat.count} books available</p>
                  </div>
                  <ChevronRight size={18} className="text-gray-300 group-hover:text-primary-500 transition-colors" />
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
