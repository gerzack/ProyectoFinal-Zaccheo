import { useContext } from 'react';
import { CartContext } from "../context/CartContext";
import { Link } from 'react-router-dom';

const CartWidget = () => {
    
    const { totalQuantity } = useContext(CartContext);

    return (
        
        <Link to='/cart' className='CartWidget' style={{ textDecoration: 'none', color: 'white' }}>
            <span style={{ fontSize: '1.5rem' }}>🛒</span>
            
            
            <span className='Badge' style={{ marginLeft: '5px', fontWeight: 'bold' }}>
                {totalQuantity}
            </span>
        </Link>
    );
};

export default CartWidget;