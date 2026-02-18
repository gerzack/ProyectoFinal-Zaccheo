import { BrowserRouter, Routes, Route } from 'react-router-dom';
import NavBar from './components/NavBar/NavBar';
import ItemListContainer from './components/ItemListContainer/ItemListContainer';
import ItemDetailContainer from './components/ItemDetailContainer/ItemDetailContainer';

// Provider
import { CartProvider } from './context/CartContext'; 

// Carrito y Checkout
import Cart from './components/Cart/Cart'; 
import Checkout from './components/Checkout/Checkout';

import './App.css';

function App() {
  return (
    <BrowserRouter>
      
      <CartProvider>
        <NavBar />
        <Routes>
         
          <Route path="/" element={<ItemListContainer greeting="Bienvenidos a nuestra tienda" />} />
          
          {/* Ruta para filtrar por categorías */}
          <Route path="/category/:categoryId" element={<ItemListContainer />} />
          
          {/* Ruta para el detalle de un producto */}
          <Route path="/item/:itemId" element={<ItemDetailContainer />} />
          
          {/* Ruta para ver el resumen del carrito */}
          <Route path="/cart" element={<Cart />} /> 

          {/* Ruta para el formulario final de compra */}
          <Route path="/checkout" element={<Checkout />} />
          
          {/* Ruta para manejar páginas no encontradas */}
          <Route path="*" element={<h1>404 NOT FOUND</h1>} />
        </Routes>
      </CartProvider>
    </BrowserRouter>
  );
}

export default App;