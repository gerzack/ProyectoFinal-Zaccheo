import { useState } from "react";

const ItemCount = ({ stock, initial, onAdd }) => {
    const [quantity, setQuantity] = useState(initial);

    const increment = () => {
        if (quantity < stock) {
            setQuantity(quantity + 1);
        }
    };

    const decrement = () => {
        if (quantity > 1) {
            setQuantity(quantity - 1);
        }
    };

    return (
        <div className="Counter">
            {/* Este contenedor alinea los botones horizontalmente */}
            <div className="controls">
                <button className="btn-control" onClick={decrement}>-</button>
                <h4 className="Number">{quantity}</h4>
                <button className="btn-control" onClick={increment}>+</button>
            </div>
            
            <button 
                className="btn-agregar" 
                onClick={() => onAdd(quantity)} 
                disabled={!stock}
            >
                Agregar al carrito
            </button>
        </div>
    );
};

export default ItemCount;