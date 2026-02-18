import { createContext, useState } from "react";

export const CartContext = createContext({
    cart: []
});

export const CartProvider = ({ children }) => {
    const [cart, setCart] = useState([]);

    const addItem = (item, quantity) => {
        if (!isInCart(item.id)) {
            setCart(prev => [...prev, { ...item, quantity }]);
        } else {
            const cartUpdated = cart.map(prod => {
                if (prod.id === item.id) {
                    const totalQuantity = prod.quantity + quantity;
                    
                    return { ...prod, quantity: totalQuantity > prod.stock ? prod.stock : totalQuantity };
                }
                return prod;
            });
            setCart(cartUpdated);
        }
    };

    const updateQuantity = (itemId, amount) => {
        setCart(prevCart => prevCart.map(prod => {
            if (prod.id === itemId) {
                const newQuantity = prod.quantity + amount;
                
                
                if (amount > 0 && newQuantity > prod.stock) return prod;
                if (amount < 0 && newQuantity < 1) return prod;

                return { ...prod, quantity: newQuantity };
            }
            return prod;
        }));
    };

    const removeItem = (itemId) => {
        setCart(cart.filter(prod => prod.id !== itemId));
    };

    const clearCart = () => setCart([]);

    const isInCart = (itemId) => cart.some(prod => prod.id === itemId);

    const totalQuantity = cart.reduce((total, prod) => total + prod.quantity, 0);

    const total = cart.reduce((acc, item) => acc + (item.precio * item.quantity), 0);

    return (
        <CartContext.Provider value={{ 
            cart, addItem, updateQuantity, removeItem, clearCart, totalQuantity, total 
        }}>
            {children}
        </CartContext.Provider>
    );
};