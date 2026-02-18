import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
// Importaciones de Firebase
import { getDocs, collection, query, where } from "firebase/firestore";
import { db } from "../../services/firebase/firebaseConfig"; 
// Importaciones de componentes
import ItemList from "../ItemList/ItemList";

const ItemListContainer = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const { categoryId } = useParams(); // captura el :categoryId de App.jsx

    useEffect(() => {
        setLoading(true);

        
        const collectionRef = categoryId
            ? query(collection(db, "items"), where("categoria", "==", categoryId))
            : collection(db, "items");

        getDocs(collectionRef)
            .then(response => {
                const productsAdapted = response.docs.map(doc => {
                    const data = doc.data();
                    return { id: doc.id, ...data };
                });
                setProducts(productsAdapted);
            })
            .catch(error => {
                console.error("Error buscando productos: ", error);
            })
            .finally(() => {
                setLoading(false);
            });
    }, [categoryId]);

    // 2. RENDERIZADO CONDICIONAL
    if (loading) {
        return (
            <div className="loader-container">
                <div className="spinner"></div>
                <p className="loader-text">Cargando Nexza Tech...</p>
            </div>
        );
    }

    // 3. RENDERIZADO DE PRODUCTOS
    return (
        <div className="item-list-container">
            <h2 style={{ textAlign: 'center', margin: '30px 0', textTransform: 'uppercase' }}>
                {categoryId ? categoryId : "Catálogo Completo"}
            </h2>
            <ItemList products={products} />
        </div>
    );
};

export default ItemListContainer;