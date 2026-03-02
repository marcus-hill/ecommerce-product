import "./App.css";
import Header from "./components/Header";
import ProductPage from "./pages/ProductPage";

import { useState } from "react";

function App() {
  const [cartCount, setCartCount] = useState(0);

  function addToCart(addCount) {
    setCartCount(cartCount + addCount);
  }

  function clearCart() {
    setCartCount(0);
  }

  return (
    <>
      <Header cartCount={cartCount} clearCart={clearCart} />
      <ProductPage addToCart={addToCart} />
    </>
  );
}

export default App;
