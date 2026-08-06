export interface Book {
  id: string;
  title: string;
  author: string;
  description: string;
  price: number; // in RWF
  coverImage: string;
  pdfPath: string;
  samplePath: string;
  pages: number;
  language: string;
  categoryId: string;
  categoryName: string;
  publicationDate: string;
  fileSize: string;
  rating: number;
  reviewCount: number;
  isFeatured: boolean;
  isNewRelease: boolean;
  isBestSeller: boolean;
  tags: string[];
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  count: number;
}

export interface CartItem {
  book: Book;
  quantity: number;
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  purchasedBooks: string[];
}

export interface Order {
  id: string;
  userId: string;
  items: OrderItem[];
  total: number;
  status: 'pending' | 'paid' | 'failed';
  createdAt: string;
  paymentMethod: string;
}

export interface OrderItem {
  bookId: string;
  bookTitle: string;
  price: number;
}

export interface Review {
  id: string;
  bookId: string;
  userId: string;
  userName: string;
  rating: number;
  comment: string;
  createdAt: string;
}

export interface Testimonial {
  id: string;
  name: string;
  location: string;
  avatar: string;
  rating: number;
  text: string;
}
