import { useState, useContext } from 'react'
import { Link } from 'react-router-dom'
import ItemCount from '../ItemCount/ItemCount'
import { CartContext } from '../../context/CartContext'

const ItemDetail = ({ id, nombre, img, categoria, descripcion, precio, stock }) => {
    const [quantityAdded, setQuantityAdded] = useState(0)
    const { addItem } = useContext(CartContext)
    
    const handleOnAdd = (quantity) => {
        setQuantityAdded(quantity)
        
        const item = { id, nombre, precio, img, stock }
        addItem(item, quantity)
    }

    return (
        <article className="item-detail-container">
            <div className="item-detail-img">
                <img src={img} alt={nombre} />
            </div>
            
            <div className="info-column">
                <h1 className="item-name">{nombre}</h1>
                <p className="category-text">Categoría: <strong style={{color: '#2ecc71'}}>{categoria}</strong></p>
                <p className="description-text">{descripcion}</p>
                <p className="price-tag">${precio}</p>
                
                {
                    quantityAdded > 0 ? (
                        <div className="buttons-container">
                            <Link to='/cart' className='btn-agregar' style={{textDecoration: 'none'}}>Terminar compra</Link>
                            <Link to='/' className='btn-seguira' style={{textDecoration: 'none'}}>Seguir comprando</Link>
                        </div>
                    ) : (
                        <ItemCount initial={1} stock={stock} onAdd={handleOnAdd}/>
                    )
                }
            </div>
        </article>
    )
}

export default ItemDetail;