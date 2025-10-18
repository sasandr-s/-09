
import React, { useState, useEffect, useRef } from 'react';
import './Main.css';

function Main() {
  return (
    <>
    <div className="Main">
        <div className="welcome-message">
          Уютное место для любителей кофе и книг
        </div>
    </div>


    <div className="invites">
      <button className="invite" >Меню</button>
      <button className="invite">Контакты</button>
    </div>


    </>
  );
}

export default Main;

