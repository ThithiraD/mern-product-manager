import { useState } from 'react';
import { createProduct } from '../api';

export default function ProductForm({ onProductAdded }) {
    const [name, setName] = useState('');
    const [description, setDescription] = useState('');
    const [price, setPrice] = useState('');
    const [quantity, setQuantity] = useState('');
    const [category, setCategory] = useState('');

    const handleSubmit = async (e) => {
    e.preventDefault();
    await createProduct({
        name,
        description,
        price: Number(price),
        quantity: Number(quantity),
        category
    });
    setName('');
    setDescription('');
    setPrice('');
    setQuantity('');
    setCategory('');
    onProductAdded();
    };

    return (
    <form onSubmit={handleSubmit} style={{ marginBottom: '2rem' }}>
        <h2>Add New Product</h2>
        <div>
        <input placeholder="Product name" value={name}
            onChange={e => setName(e.target.value)} required />
        </div>
        <div>
        <input placeholder="Description" value={description}
            onChange={e => setDescription(e.target.value)} required />
        </div>
        <div>
        <input type="number" placeholder="Price" value={price}
            onChange={e => setPrice(e.target.value)} required />
        </div>
        <div>
        <input type="number" placeholder="Quantity" value={quantity}
            onChange={e => setQuantity(e.target.value)} required />
        </div>
        <div>
        <select value={category} onChange={e => setCategory(e.target.value)} required>
        <option value="">Select category</option>
            <option value="electronics">Electronics</option>
            <option value="clothing">Clothing</option>
            <option value="books">Books</option>
            <option value="food">Food</option>
            <option value="other">Other</option>
        </select>
        </div>
        <button type="submit">Add Product</button>
    </form>
    );
}