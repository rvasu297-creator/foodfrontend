
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./Pages/Home/Home";
import Menu from "./Pages/Menu/Menu";
import Search from "./Components/Search/Search";
import Checkout from "./Pages/Checkout/Checkout";
import Footer from "./Components/Footer/Footer";
import { CartProvider } from "./Context/CartContext";
import CartSidebar from "./Components/CartSidebar/CartSidebar";
import Myorder from "./Pages/Myorders/Myorder";
import Favourites from "./Pages/Favourites/Favourites";

function App() {
  return (
    <BrowserRouter>
      <CartProvider>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/home" element={<Home />} />
          <Route path="/menu/:category" element={<Menu />} />
          <Route path="/search" element={<Search />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/my-orders" element={<Myorder />} />
          <Route path="/favourites" element={<Favourites />} />
        </Routes>

        <CartSidebar />
        <Footer />
      </CartProvider>
    </BrowserRouter>
  );
}

export default App;
