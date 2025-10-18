import React from 'react';
import './App.css';
import Header from './components/Header.js';
import Footer from './components/Footer.js';
import Main from './components/Main.js';
import Menu from './components/Menu.js';
import Blog from './components/Blog.js';
function App() {
  return (
    <div className="App">
      <Header />
      <Main />
      <Menu />
      <Blog />
      <Footer />
    </div>
  );
}

export default App;
