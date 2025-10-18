import React, {useState, useEffect} from 'react';
import './Menu.css';
import Product from './Product.js';

function Menu(){
    // Инициализируем products пустым массивом вместо undefined
    const [products, setProducts] = useState([]);
    const [category, setCategory] = useState('All');

    useEffect(() => {
        fetchProducts(category);
    }, [category]);

    const fetchProducts = (selectedCategory) => {
        const api = `http://localhost:9001/positions/${selectedCategory}`;
        
        fetch(api)
            .then(response => response.json())
            .then(data => {
                
                const productsData = Array.isArray(data) ? data : data.data || [];
                setProducts(productsData);
            })
            .catch(error => {
                console.error('Ошибка загрузки продуктов:', error);
                setProducts([]); 
            });
    };

    const getProductList = () => {
        return products && products.length > 0 ? (
            products.map((item) => (
                <Product 
                    key={item._id} 
                    name={item.name} 
                    category={item.category} 
                    price={item.price} 
                />
            ))
        ) : (
            <div>Товары не найдены</div>
        );
    };

    return (
        <div className='Menu'>
            <div className="menu-items">
                <button className="menu-item" onClick={() => setCategory('All')}>Все</button>
                <button className="menu-item" onClick={() => setCategory('Coffee')}>Кофе</button>
                <button className="menu-item" onClick={() => setCategory('Sweet')}>Сладости</button>
            </div>
            <div className='products-container'>
                {getProductList()}
            </div>
        </div>
    );
}

export default Menu;