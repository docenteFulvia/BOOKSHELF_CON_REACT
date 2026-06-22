import {useState} from 'react';
import './App.css';
import {Routes, Route} from 'react-router';
import Header from './components/Header';
import Footer from './components/Footer';
import Nav from './components/Nav';
import Cerca from './pages/Cerca.jsx';
import {useLibreria} from './hooks/useLibreria';
import Home from './pages/Home.jsx';
import Libreria from './pages/Libreria.jsx';

function App() {
  const {libreria, statistiche, aggiungiLibro, rimuoviLibro, cambiaStato, isInLibreria} = useLibreria();
  return (
    <div className="app">
      <Header />
      <Nav />
      <Routes>
        <Route path="/cerca" element={<Cerca aggiungiLibro={aggiungiLibro} isInLibreria={isInLibreria} />}></Route>
        <Route
          path="/"
          element={
            <Home
              libreria={libreria}
              statistiche={statistiche}
              aggiungiLibro={aggiungiLibro}
              rimuoviLibro={rimuoviLibro}
              cambiaStato={cambiaStato}
              isInLibreria={isInLibreria}
            />
          }
        />
        <Route
          path="/libreria"
          element={
            <Libreria
              libreria={libreria}
              statistiche={statistiche}
              rimuoviLibro={rimuoviLibro}
              cambiaStato={cambiaStato}></Libreria>
          }
        />
      </Routes>

      <Footer />
    </div>
  );
}

export default App;
