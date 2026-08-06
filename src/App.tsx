import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { BookOpen } from 'lucide-react';
import { CartProvider } from './context/CartContext';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Books from './pages/Books';
import BookDetails from './pages/BookDetails';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import Library from './pages/Library';
import Login from './pages/Login';
import Register from './pages/Register';
import Categories from './pages/Categories';
import Orders from './pages/Orders';
import Admin from './pages/Admin';

function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <CartProvider>
          <Routes>
            {/* Admin — no footer/navbar */}
            <Route path="/admin" element={<Admin />} />

            {/* Public routes */}
            <Route path="/" element={<Layout><Home /></Layout>} />
            <Route path="/books" element={<Layout><Books /></Layout>} />
            <Route path="/books/:id" element={<Layout><BookDetails /></Layout>} />
            <Route path="/categories" element={<Layout><Categories /></Layout>} />
            <Route path="/cart" element={<Layout><Cart /></Layout>} />
            <Route path="/checkout" element={<Layout><Checkout /></Layout>} />
            <Route path="/library" element={<Layout><Library /></Layout>} />
            <Route path="/orders" element={<Layout><Orders /></Layout>} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />

            {/* 404 */}
            <Route path="*" element={
              <Layout>
                <div className="min-h-screen flex items-center justify-center text-center px-4">
                  <div>
                    <div className="w-24 h-24 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-6">
                      <BookOpen size={44} className="text-primary-300" />
                    </div>
                    <h1 className="font-serif text-4xl font-bold text-primary-800 mb-2">Page Not Found</h1>
                    <p className="text-gray-500 mb-6">The page you're looking for doesn't exist.</p>
                    <a href="/" className="bg-primary-700 text-white font-bold px-8 py-3.5 rounded-full hover:bg-primary-800 transition-colors inline-block">
                      Go Home
                    </a>
                  </div>
                </div>
              </Layout>
            } />
          </Routes>
        </CartProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}
