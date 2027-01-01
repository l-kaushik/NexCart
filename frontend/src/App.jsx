import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useLocation } from 'react-router-dom';
import { Provider } from 'react-redux';
import store from './redux/store.js'
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Auth from './pages/Auth.jsx';
import About from './pages/About.jsx';
import Disclaimer from './pages/Disclaimer.jsx';
import ReturnPolicy from './pages/ReturnPolicy.jsx';
import Shop from './pages/Shop.jsx';
import ProductDetails from './pages/ProductDetails.jsx';
import ScrollToTop from './components/ScrollToTop.jsx';
import Contact from './pages/Contact.jsx';
import Cart from './pages/Cart.jsx';
import Checkout from './pages/Checkout.jsx';
import Profile from './pages/Profile.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';

function App() {
  const location = useLocation();
  const isAuthPage = location.pathname === '/auth';

  return (
      <Provider store={store}>
        <ScrollToTop />
        <div className="flex min-h-screen flex-col">
          {!isAuthPage && <Navbar />}

          <main className="flex-1">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/auth" element={<Auth />} />
              <Route path="/about" element={<About />} />
              <Route path="/shop" element={<Shop />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/products/:id" element={<ProductDetails />} />
              <Route path="/disclaimer" element={<Disclaimer />} />
              <Route path="/return-policy" element={<ReturnPolicy />} />
              <Route element={<ProtectedRoute/>}>
                <Route path="/checkout" element={<Checkout />} />
                <Route path="/Profile" element={<Profile />} />
              </Route>
            </Routes>
          </main>

         {!isAuthPage && <Footer />}
        </div>
      </Provider>
  );
}

export default function AppWrapper() {
  return (
    <Router>
      <App />
    </Router>
  );
}
