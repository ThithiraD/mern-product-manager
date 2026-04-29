import { deleteProduct } from '../api';

export default function ProductList({ products, onRefresh }) {
    const handleDelete = async (id) => {
    await deleteProduct(id);
    onRefresh();
    };

    return (
    <div>
        <h2>Products</h2>
        {products.map(product => (
        <div key={product._id}
            style={{ border: '1px solid #ccc', padding: '1rem', marginBottom: '1rem' }}>
            <h3>{product.name}</h3>
            <p>{product.description}</p>
            <p>Price: ${product.price}</p>
            <p>Qty: {product.quantity}</p>
            <p>Category: {product.category}</p>
            <button onClick={() => handleDelete(product._id)}>Delete</button>
        </div>
        ))}
    </div>
    );
}