import {useState} from 'react';
import SearchBar from '../components/SearchBar';
import {cercaLibri} from '../services/api';
import {useRicerca} from '../hooks/useRicerca';
import RisultatiRicerca from '../components/RisultatiRicerca';
export default function Cerca({aggiungiLibro, isInLibreria}) {
  const {risultati, inCaricamento, errore, ultimaQuery, handleCerca, handleChiudiRisultati} = useRicerca();
  console.log('CERCA.JSX RISULTATI = ', risultati);

  return (
    <main>
      <section className="hero">
        <h1>Cerca un libro</h1>
        <p>Cerca tra milioni di titoli e aggiungili alla tua libreria.</p>
      </section>
      <SearchBar onCerca={handleCerca} inCaricamento={inCaricamento} />
      <RisultatiRicerca
        risultati={risultati}
        inCaricamento={inCaricamento}
        errore={errore}
        ultimaQuery={ultimaQuery}
        onChiudi={handleChiudiRisultati}
        onAggiungi={aggiungiLibro}
        isInLibreria={isInLibreria}
      />
    </main>
  );
}
