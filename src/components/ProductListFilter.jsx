import React, {useState} from "react";

export default function ProductListFilter() {
    const products = [
        {id: 1, name: 'Apple iPhone 13', category: 'Electronics'},
        {id: 2, name: 'Samsung Galaxy S21', category: 'Electronics'},
        {id: 3, name: 'Sony WH-1000XM4', category: 'Electronics'},
        {id: 4, name: 'The Great Gatsby', category: 'Books'},
        {id: 5, name: '1984 by George Orwell', category: 'Books'},
        {id: 6, name: 'Levi\'s Jeans', category: 'Clothing'},
        {id: 7, name: 'Nike Air Max', category: 'Clothing'},
    ];

    const [searchTerm, setSearchTerm] = useState('');
    const [category, setCategory] = useState('All');

    const handleSearchChange = (event) => {
        setSearchTerm(event.target.value);
    };

    const handleCategoryChange = (event) => {
        setCategory(event.target.value);
    };
    const filteredProducts = products.filter(product => {
        const matchesSearchTerm = product.name.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesCategory = category === 'All' || product.category === category;
        return matchesSearchTerm && matchesCategory;
    });

    return (
        <div>
            <h1>Product List</h1>
            <div>
                <input
                    type="text"
                    placeholder="Search products..."
                    value={searchTerm}
                    onChange={handleSearchChange}
                />
                <select value={category} onChange={handleCategoryChange}>
                    <option value="All">All Categories</option>
                    <option value="Electronics">Electronics</option>
                    <option value="Books">Books</option>
                    <option value="Clothing">Clothing</option>
                </select>
            </div>
            <ul>
                {filteredProducts.map(product => (
                    <li key={product.id}>{product.name} - {product.category}</li>
                ))}
            </ul>
        </div>
    );
}

