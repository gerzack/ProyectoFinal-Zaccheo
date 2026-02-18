import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { getDoc, doc } from 'firebase/firestore';
// Ruta corregida para entrar a la carpeta firebase
import { db } from '../../services/firebase/firebaseConfig';
import ItemDetail from '../ItemDetail/ItemDetail';

const ItemDetailContainer = () => {
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const { itemId } = useParams();

    useEffect(() => {
        setLoading(true);
        // 'items' debe coincidir con el nombre en tu Firebase
        const docRef = doc(db, 'items', itemId);

        getDoc(docRef)
            .then(response => {
                const data = response.data();
                const productAdapted = { id: response.id, ...data };
                setProduct(productAdapted);
            })
            .catch(error => console.error("Error buscando detalle:", error))
            .finally(() => setLoading(false));
    }, [itemId]);

    if (loading) return <h2 style={{ color: 'white', textAlign: 'center' }}>Cargando producto...</h2>;

    return (
        <div className='ItemDetailContainer'>
            {product && <ItemDetail {...product} />}
        </div>
    );
};

export default ItemDetailContainer;