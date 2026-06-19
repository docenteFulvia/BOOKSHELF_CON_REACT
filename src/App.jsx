import {useState} from 'react';
import './App.css';
import Header from './components/Header';
import Footer from './components/Footer';
import Nav from './components/Nav';

function App() {
  return (
    <div className="app">
      <Header />
      <Nav />
      <Footer />
    </div>
  );
}

export default App;
