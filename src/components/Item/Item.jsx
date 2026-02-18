import { Link } from 'react-router-dom';

const Item = ({ id, nombre, img, precio, stock }) => {
    return (
        <article className="item-card">
            <img src={img} alt={nombre} />
            <h3>{nombre}</h3>
            <p className="price">${precio}</p>
            <p>Stock: {stock}</p>
            <Link to={`/item/${id}`} className="btn-detalle">Ver Detalle</Link>
        </article>
    );
};

export default Item;