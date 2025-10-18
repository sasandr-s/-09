import React from 'react';
import './Header.css';
import logo from '../images/73216006-2.webp';

function Header() {
  return (
    <div className="Header">
        <div className="logo"><img src={logo} alt="Logo" /></div>
        <div className="nav">
            <ul>
                <li>Меню</li>
                <li>Бронирования</li>
                <li>Мероприятия</li>
                <li>Магазин</li>
            </ul>
        </div>
    </div>
  );
}

export default Header;
