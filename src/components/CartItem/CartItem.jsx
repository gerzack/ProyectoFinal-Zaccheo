import { useContext } from "react";
import { CartContext } from "../../context/CartContext";

const CartItem = ({ id, nombre, img, quantity, precio, stock }) => {
    const { updateQuantity, removeItem } = useContext(CartContext);

    
    const isMaxReached = quantity >= stock;

    return (
        <div className="item-card" style={{ flexDirection: 'row', justifyContent: 'space-between', width: '100%', marginBottom: '15px', padding: '20px', alignItems: 'center' }}>
            <img src={img} alt={nombre} style={{ width: '80px', height: '80px', objectFit: 'contain', background: '#fff', borderRadius: '8px' }} />
            
            <div style={{ textAlign: 'left', flex: 1, marginLeft: '20px' }}>
                <h3 style={{ margin: 0 }}>{nombre}</h3>
                <p style={{ margin: 0, color: 'var(--text-gray)', fontSize: '0.85rem' }}>Stock: {stock} unidades</p>
                <button onClick={() => removeItem(id)} style={{ background: 'none', border: 'none', color: '#e74c3c', cursor: 'pointer', marginTop: '10px', fontSize: '0.8rem' }}>
                    Eliminar producto
                </button>
            </div>

            <div style={{ textAlign: 'right', display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '8px' }}>
                <p style={{ margin: 0, color: 'var(--text-gray)', fontSize: '0.75rem' }}>Subtotal</p>
                <p style={{ margin: 0, fontWeight: 'bold', color: 'var(--accent-green)', fontSize: '1.2rem' }}>
                    ${precio * quantity}
                </p>
                
                <div style={{ display: 'flex', alignItems: 'center', gap: '15px', background: '#2a2a2a', padding: '8px 12px', borderRadius: '8px', border: isMaxReached ? '1px solid #e67e22' : '1px solid #444' }}>
                    <button 
                        onClick={() => updateQuantity(id, -1)} 
                        style={{ background: 'none', border: 'none', color: quantity <= 1 ? '#555' : 'white', cursor: 'pointer', fontSize: '1.2rem' }}
                        disabled={quantity <= 1}
                    > - </button>
                    
                    <span style={{ fontWeight: 'bold', minWidth: '20px', textAlign: 'center' }}>{quantity}</span>
                    
                    <button 
                        onClick={() => updateQuantity(id, 1)} 
                        style={{ 
                            background: 'none', 
                            border: 'none', 
                            color: isMaxReached ? '#555' : 'white', 
                            cursor: isMaxReached ? 'not-allowed' : 'pointer', 
                            fontSize: '1.2rem' 
                        }}
                        disabled={isMaxReached}
                    > + </button>
                </div>
                {isMaxReached && <span style={{ fontSize: '0.65rem', color: '#e67e22', fontWeight: 'bold' }}>MÁXIMO ALCANZADO</span>}
            </div>
        </div>
    );
};

export default CartItem;