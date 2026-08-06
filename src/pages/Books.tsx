import { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal, X, ChevronDown, BookOpen } from 'lucide-react';
import { books, categories } from '../data/books';
import BookCard from '../components/BookCard';
import CategoryIcon from '../components/CategoryIcon';

const PRICE_RANGES = [
  { label: 'All Prices', min: 0, max: Infinity },
  { label: 'Under 3,000 RWF', min: 0, max: 3000 },
  { label: '3,000 – 5,000 RWF', min: 3000, max: 5000 },
  { label: '5,000 – 7,000 RWF', min: 5000, max: 7000 },
  { label: 'Above 7,000 RWF', min: 7000, max: Infinity },
];

const SORT_OPTIONS = [
  { label: 'Featured', value: 'featured' },
  { label: 'Price: Low to High', value: 'price-asc' },
  { label: 'Price: High to Low', value: 'price-desc' },
  { label: 'Highest Rated', value: 'rating' },
  { label: 'Most Reviews', value: 'reviews' },
  { label: 'Newest First', value: 'newest' },
];

export default function Books() {
  const [searchParams] = useSearchParams();
  const [localSearch, setLocalSearch] = useState(searchParams.get('q') ?? '');
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') ?? '');
  const [selectedLanguage, setSelectedLanguage] = useState('');
  const [priceRange, setPriceRange] = useState(0);
  const [sortBy, setSortBy] = useState('featured');
  const [minRating, setMinRating] = useState(0);
  const [filtersOpen, setFiltersOpen] = useState(false);

  const filter = searchParams.get('filter');

  const allLanguages = [...new Set(books.map((b) => b.language))];
  const allAuthors = [...new Set(books.map((b) => b.author))].sort();

  const filtered = useMemo(() => {
    let result = [...books];

    // URL-based filters
    if (filter === 'new') result = result.filter((b) => b.isNewRelease);
    else if (filter === 'featured') result = result.filter((b) => b.isFeatured);
    else if (filter === 'bestseller') result = result.filter((b) => b.isBestSeller);

    // Search
    if (localSearch) {
      const q = localSearch.toLowerCase();
      result = result.filter(
        (b) =>
          b.title.toLowerCase().includes(q) ||
          b.author.toLowerCase().includes(q) ||
          b.categoryName.toLowerCase().includes(q) ||
          b.description.toLowerCase().includes(q)
      );
    }

    // Category
    if (selectedCategory) result = result.filter((b) => b.categoryId === selectedCategory);

    // Language
    if (selectedLanguage) result = result.filter((b) => b.language === selectedLanguage);

    // Price
    const range = PRICE_RANGES[priceRange];
    if (range) result = result.filter((b) => b.price >= range.min && b.price <= range.max);

    // Rating
    if (minRating > 0) result = result.filter((b) => b.rating >= minRating);

    // Sort
    switch (sortBy) {
      case 'price-asc': result.sort((a, b) => a.price - b.price); break;
      case 'price-desc': result.sort((a, b) => b.price - a.price); break;
      case 'rating': result.sort((a, b) => b.rating - a.rating); break;
      case 'reviews': result.sort((a, b) => b.reviewCount - a.reviewCount); break;
      case 'newest': result.sort((a, b) => new Date(b.publicationDate).getTime() - new Date(a.publicationDate).getTime()); break;
    }

    return result;
  }, [localSearch, selectedCategory, selectedLanguage, priceRange, sortBy, minRating, filter]);

  const clearFilters = () => {
    setLocalSearch('');
    setSelectedCategory('');
    setSelectedLanguage('');
    setPriceRange(0);
    setMinRating(0);
    setSortBy('featured');
  };

  const hasFilters = localSearch || selectedCategory || selectedLanguage || priceRange > 0 || minRating > 0;

  const pageTitle = filter === 'new' ? 'New Releases' : filter === 'featured' ? 'Featured Books' : filter === 'bestseller' ? 'Best Sellers' : 'All Books';

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-primary-800 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="font-serif text-4xl font-bold mb-2">{pageTitle}</h1>
          <p className="text-primary-300">{filtered.length} books available</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex gap-8">
          {/* Sidebar filters — desktop */}
          <aside className={`hidden lg:block w-64 flex-shrink-0`}>
            <FilterPanel
              localSearch={localSearch} setLocalSearch={setLocalSearch}
              selectedCategory={selectedCategory} setSelectedCategory={setSelectedCategory}
              selectedLanguage={selectedLanguage} setSelectedLanguage={setSelectedLanguage}
              priceRange={priceRange} setPriceRange={setPriceRange}
              minRating={minRating} setMinRating={setMinRating}
              allLanguages={allLanguages} allAuthors={allAuthors}
              hasFilters={!!hasFilters} clearFilters={clearFilters}
            />
          </aside>

          {/* Main content */}
          <div className="flex-1 min-w-0">
            {/* Sort bar */}
            <div className="flex items-center justify-between mb-6 gap-3 flex-wrap">
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setFiltersOpen(true)}
                  className="lg:hidden flex items-center gap-2 bg-white border border-gray-200 rounded-lg px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                >
                  <SlidersHorizontal size={15} />
                  Filters
                  {hasFilters && <span className="bg-primary-600 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">!</span>}
                </button>
                {hasFilters && (
                  <button onClick={clearFilters} className="flex items-center gap-1 text-sm text-red-500 hover:text-red-700">
                    <X size={14} /> Clear
                  </button>
                )}
              </div>
              <div className="flex items-center gap-2 ml-auto">
                <span className="text-sm text-gray-500 hidden sm:block">Sort by:</span>
                <div className="relative">
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="appearance-none bg-white border border-gray-200 rounded-lg pl-3 pr-8 py-2 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-primary-500"
                  >
                    {SORT_OPTIONS.map((o) => (
                      <option key={o.value} value={o.value}>{o.label}</option>
                    ))}
                  </select>
                  <ChevronDown size={14} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                </div>
              </div>
            </div>

            {filtered.length === 0 ? (
              <div className="text-center py-20">
                <div className="w-20 h-20 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-5">
                  <BookOpen size={36} className="text-primary-300" />
                </div>
                <h3 className="text-xl font-semibold text-primary-800 mb-2">No books found</h3>
                <p className="text-gray-500 mb-4">Try adjusting your search or filters</p>
                <button onClick={clearFilters} className="bg-primary-600 text-white px-6 py-2.5 rounded-lg font-semibold hover:bg-primary-700 transition-colors">
                  Clear Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-5">
                {filtered.map((book) => <BookCard key={book.id} book={book} />)}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile filter drawer */}
      {filtersOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/50" onClick={() => setFiltersOpen(false)} />
          <div className="absolute right-0 top-0 bottom-0 w-80 bg-white overflow-y-auto p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-bold text-primary-800">Filters</h3>
              <button onClick={() => setFiltersOpen(false)}><X size={20} /></button>
            </div>
            <FilterPanel
              localSearch={localSearch} setLocalSearch={setLocalSearch}
              selectedCategory={selectedCategory} setSelectedCategory={setSelectedCategory}
              selectedLanguage={selectedLanguage} setSelectedLanguage={setSelectedLanguage}
              priceRange={priceRange} setPriceRange={setPriceRange}
              minRating={minRating} setMinRating={setMinRating}
              allLanguages={allLanguages} allAuthors={allAuthors}
              hasFilters={!!hasFilters} clearFilters={clearFilters}
            />
          </div>
        </div>
      )}
    </div>
  );
}

interface FilterPanelProps {
  localSearch: string; setLocalSearch: (v: string) => void;
  selectedCategory: string; setSelectedCategory: (v: string) => void;
  selectedLanguage: string; setSelectedLanguage: (v: string) => void;
  priceRange: number; setPriceRange: (v: number) => void;
  minRating: number; setMinRating: (v: number) => void;
  allLanguages: string[];
  allAuthors: string[];
  hasFilters: boolean;
  clearFilters: () => void;
}

function FilterPanel({
  localSearch, setLocalSearch,
  selectedCategory, setSelectedCategory,
  selectedLanguage, setSelectedLanguage,
  priceRange, setPriceRange,
  minRating, setMinRating,
  allLanguages,
  hasFilters, clearFilters,
}: FilterPanelProps) {
  return (
    <div className="space-y-6">
      {/* Search */}
      <div>
        <label className="block text-xs font-bold text-gray-500 uppercase tracking-wide mb-2">Search</label>
        <div className="relative">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            value={localSearch}
            onChange={(e) => setLocalSearch(e.target.value)}
            placeholder="Title, author…"
            className="w-full border border-gray-200 rounded-lg pl-8 pr-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
          />
        </div>
      </div>

      {/* Category */}
      <div>
        <label className="block text-xs font-bold text-gray-500 uppercase tracking-wide mb-2">Category</label>
        <div className="space-y-1 max-h-52 overflow-y-auto">
          <button
            onClick={() => setSelectedCategory('')}
            className={`w-full text-left text-sm px-3 py-1.5 rounded-lg transition-colors ${!selectedCategory ? 'bg-primary-100 text-primary-700 font-semibold' : 'hover:bg-gray-100 text-gray-700'}`}
          >
            All Categories
          </button>
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`w-full text-left text-sm px-3 py-1.5 rounded-lg transition-colors flex items-center justify-between ${selectedCategory === cat.id ? 'bg-primary-100 text-primary-700 font-semibold' : 'hover:bg-gray-100 text-gray-700'}`}
            >
              <span className="flex items-center gap-2">
                <CategoryIcon name={cat.icon} size={14} className={selectedCategory === cat.id ? 'text-primary-600' : 'text-gray-400'} />
                {cat.name}
              </span>
              <span className="text-xs text-gray-400">{cat.count}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Language */}
      <div>
        <label className="block text-xs font-bold text-gray-500 uppercase tracking-wide mb-2">Language</label>
        <div className="space-y-1">
          <button
            onClick={() => setSelectedLanguage('')}
            className={`w-full text-left text-sm px-3 py-1.5 rounded-lg transition-colors ${!selectedLanguage ? 'bg-primary-100 text-primary-700 font-semibold' : 'hover:bg-gray-100 text-gray-700'}`}
          >
            All Languages
          </button>
          {allLanguages.map((lang) => (
            <button
              key={lang}
              onClick={() => setSelectedLanguage(lang)}
              className={`w-full text-left text-sm px-3 py-1.5 rounded-lg transition-colors ${selectedLanguage === lang ? 'bg-primary-100 text-primary-700 font-semibold' : 'hover:bg-gray-100 text-gray-700'}`}
            >
              {lang}
            </button>
          ))}
        </div>
      </div>

      {/* Price */}
      <div>
        <label className="block text-xs font-bold text-gray-500 uppercase tracking-wide mb-2">Price</label>
        <div className="space-y-1">
          {PRICE_RANGES.map((range, i) => (
            <button
              key={range.label}
              onClick={() => setPriceRange(i)}
              className={`w-full text-left text-sm px-3 py-1.5 rounded-lg transition-colors ${priceRange === i ? 'bg-primary-100 text-primary-700 font-semibold' : 'hover:bg-gray-100 text-gray-700'}`}
            >
              {range.label}
            </button>
          ))}
        </div>
      </div>

      {/* Min Rating */}
      <div>
        <label className="block text-xs font-bold text-gray-500 uppercase tracking-wide mb-2">Min Rating</label>
        <div className="space-y-1">
          {[0, 3, 4, 4.5].map((r) => (
            <button
              key={r}
              onClick={() => setMinRating(r)}
              className={`w-full text-left text-sm px-3 py-1.5 rounded-lg transition-colors ${minRating === r ? 'bg-primary-100 text-primary-700 font-semibold' : 'hover:bg-gray-100 text-gray-700'}`}
            >
              {r === 0 ? 'All Ratings' : `${r}+ stars`}
            </button>
          ))}
        </div>
      </div>

      {hasFilters && (
        <button
          onClick={clearFilters}
          className="w-full flex items-center justify-center gap-2 text-sm text-red-500 hover:text-red-700 border border-red-200 rounded-lg py-2 hover:bg-red-50 transition-colors"
        >
          <X size={14} /> Clear All Filters
        </button>
      )}
    </div>
  );
}
