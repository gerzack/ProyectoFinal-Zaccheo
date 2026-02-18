import { useState, useContext } from "react";
import { CartContext } from "../../context/CartContext";
import { db } from "../../services/firebase/firebaseConfig";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { Link } from "react-router-dom";

const Checkout = () => {
    const [loading, setLoading] = useState(false);
    const [orderId, setOrderId] = useState("");
    const { cart, total, clearCart } = useContext(CartContext);

    const [buyer, setBuyer] = useState({
        nombre: "",
        apellido: "",
        telefono: "",
        email: ""
    });

    const handleInputChange = (e) => {
        setBuyer({
            ...buyer,
            [e.target.name]: e.target.value
        });
    };

    const createOrder = async (e) => {
        e.preventDefault();
        setLoading(true);

        const order = {
            buyer,
            items: cart,
            total: total, // Usamos 'total' sin paréntesis
            date: serverTimestamp()
        };

        try {
            const docRef = await addDoc(collection(db, "ordenes"), order);
            setOrderId(docRef.id);
            clearCart();
        } catch (error) {
            console.error("Error generando la orden: ", error);
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="loader-container">
                <div className="spinner"></div>
                <p className="loader-text">Procesando tu pedido...</p>
            </div>
        );
    }

    if (orderId) {
        return (
            <div className="loader-container">
                <h1 style={{color: 'var(--accent-green)'}}>¡Compra Exitosa!</h1>
                <p>Tu número de pedido es: <strong>{orderId}</strong></p>
                <Link to="/" className="btn-agregar" style={{textDecoration: 'none', marginTop: '20px'}}>
                    Volver al inicio
                </Link>
            </div>
        );
    }

    return (
        <div className="checkout-container">
            <form className="checkout-form" onSubmit={createOrder}>
                <h2>Finalizar Compra</h2>
                <div className="input-group">
                    <input type="text" name="nombre" placeholder="Nombre" required onChange={handleInputChange} />
                    <input type="text" name="apellido" placeholder="Apellido" required onChange={handleInputChange} />
                </div>
                <input type="text" name="telefono" placeholder="Teléfono" required onChange={handleInputChange} />
                <input type="email" name="email" placeholder="Email" required onChange={handleInputChange} />
                
                <div className="checkout-summary">
                    <p>Total a pagar: <strong>${total}</strong></p>
                </div>
                
                <button type="submit" className="btn-agregar">Generar Pedido</button>
            </form>
        </div>
    );
};

export default Checkout;