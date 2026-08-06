import { ShoppingCart, Eye, BookOpen } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { Book } from '../types';
import { formatPrice } from '../utils/format';
import StarRating from './StarRating';
import { useCart } from '../context/CartContext';

interface Props {
  book: Book;
}

export default function BookCard({ book }: Props) {
  const { addItem, isInCart } = useCart();
  const inCart = isInCart(book.id);

  return (
    <div className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 flex flex-col">
      {/* Cover */}
      <div className="relative overflow-hidden bg-gray-100 aspect-[3/4]">
        <img
          src={book.coverImage}
          alt={book.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1">
          {book.isNewRelease && (
            <span className="bg-gold-500 text-white text-xs font-bold px-2 py-1 rounded-full">
              New
            </span>
          )}
          {book.isBestSeller && (
            <span className="bg-accent-500 text-white text-xs font-bold px-2 py-1 rounded-full">
              Bestseller
            </span>
          )}
        </div>
        {/* Hover overlay */}
        <div className="absolute inset-0 bg-primary-900/70 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3">
          <Link
            to={`/books/${book.id}`}
            className="bg-white text-primary-700 p-3 rounded-full hover:bg-primary-50 transition-colors"
            title="View Details"
          >
            <Eye size={18} />
          </Link>
          <button
            onClick={() => addItem(book)}
            disabled={inCart}
            className={`p-3 rounded-full transition-colors ${
              inCart
                ? 'bg-gold-500/50 text-white cursor-default'
                : 'bg-gold-500 text-white hover:bg-gold-400'
            }`}
            title={inCart ? 'In Cart' : 'Add to Cart'}
          >
            <ShoppingCart size={18} />
          </button>
        </div>
      </div>

      {/* Info */}
      <div className="p-4 flex flex-col flex-1">
        <p className="text-xs text-accent-500 font-semibold uppercase tracking-wide mb-1">
          {book.categoryName}
        </p>
        <Link
          to={`/books/${book.id}`}
          className="font-serif font-bold text-primary-800 hover:text-primary-600 transition-colors line-clamp-2 leading-snug mb-1"
        >
          {book.title}
        </Link>
        <p className="text-sm text-gray-500 mb-2">{book.author}</p>
        <StarRating rating={book.rating} reviewCount={book.reviewCount} size="sm" />

        <div className="mt-auto pt-3 flex items-center justify-between">
          <span className="text-primary-700 font-bold text-lg">{formatPrice(book.price)}</span>
          <div className="flex items-center gap-1 text-xs text-gray-400">
            <BookOpen size={12} />
            <span>{book.pages}p</span>
          </div>
        </div>

        <button
          onClick={() => addItem(book)}
          disabled={inCart}
          className={`mt-3 w-full py-2 rounded-xl text-sm font-semibold transition-all ${
            inCart
              ? 'bg-gray-100 text-gray-400 cursor-default'
              : 'bg-primary-600 hover:bg-primary-700 text-white'
          }`}
        >
          {inCart ? 'Added to Cart' : 'Add to Cart'}
        </button>
      </div>
    </div>
  );
}
