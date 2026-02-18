import { useContext } from "react";
import { CartContext } from "../../context/CartContext";
import { Link } from "react-router-dom";
import CartItem from "../CartItem/CartItem"; 

const Cart = () => {
    const { cart, clearCart, total, totalQuantity } = useContext(CartContext);

    if (totalQuantity === 0) {
        return (
            <div className="loader-container">
                <h1>Tu carrito está vacío</h1>
                <Link to='/' className="btn-agregar" style={{ textDecoration: 'none' }}>Explorar productos</Link>
            </div>
        );
    }

    return (
        <div style={{ padding: '50px', maxWidth: '900px', margin: '0 auto' }}>
            <h1 style={{ marginBottom: '40px', fontSize: '2.5rem' }}>Tu Carrito</h1>
            
            <div className="cart-list">
                {cart.map(p => <CartItem key={p.id} {...p} />)}
            </div>
            
            <div style={{ marginTop: '40px', borderTop: '1px solid #333', paddingTop: '30px', textAlign: 'right' }}>
                <h2 style={{ fontSize: '2.2rem' }}>Total: ${total}</h2>
                
                <div style={{ display: 'flex', gap: '20px', justifyContent: 'flex-end', marginTop: '30px' }}>
                    <button onClick={() => clearCart()} className="btn-seguira" style={{ padding: '12px 25px' }}>
                        Vaciar Carrito
                    </button>
                    <Link to='/checkout' className="btn-agregar" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center' }}>
                        Finalizar Compra
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default Cart;