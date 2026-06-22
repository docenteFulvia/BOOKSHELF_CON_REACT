/* ============================================
   pages/Home.jsx
   Pagina principale: statistiche, ricerca rapida
   e libri divisi per stato.

   La logica di ricerca è gestita da useRicerca,
   il blocco visivo dei risultati da RisultatiRicerca.
   Home aggiunge la notifica temporanea al momento
   dell'aggiunta, passando handleAggiungi come
   onAggiungi a RisultatiRicerca.

   Corrisponde a index.html + main.js della Fase 2.
   ============================================ */

import {useState} from 'react';
import StatCard from '../components/StatCard';
import BookCard from '../components/BookCard';
import SearchBar from '../components/SearchBar';
import RisultatiRicerca from '../components/RisultatiRicerca';
import {useRicerca} from '../hooks/useRicerca';

export default function Home({libreria, statistiche, aggiungiLibro, rimuoviLibro, cambiaStato, isInLibreria}) {
  console.log('HOME CAMBIASTATO =', cambiaStato);
  const {risultati, inCaricamento, errore, ultimaQuery, handleCerca, handleChiudiRisultati} = useRicerca();

  const [notifica, setNotifica] = useState(null);

  function handleAggiungi(libro) {
    aggiungiLibro(libro);
    setNotifica(`"${libro.titolo}" aggiunto alla libreria!`);
    setTimeout(() => setNotifica(null), 3000);
  }

  const inLettura = libreria.filter(l => l.stato === 'in-lettura');
  const daLeggere = libreria.filter(l => l.stato === 'da-leggere');
  const letti = libreria.filter(l => l.stato === 'letto');

  return (
    <main>
      <section className="hero">
        <h1>La tua libreria, sempre con te</h1>
        <p>Tieni traccia dei libri che hai letto, stai leggendo e vuoi leggere.</p>
      </section>

      {/* Statistiche */}
      <section>
        <h2 className="sezione-titolo">
          <img src="/img/icons/statistiche.svg" alt="" className="icona-titolo" />
          La mia libreria
        </h2>
        <div className="statistiche">
          <StatCard numero={statistiche.totale} etichetta="Libri totali" />
          <StatCard numero={statistiche.letti} etichetta="Letti" />
          <StatCard numero={statistiche.inLettura} etichetta="In lettura" />
          <StatCard numero={statistiche.daLeggere} etichetta="Da leggere" />
        </div>
      </section>

      {/* Ricerca rapida */}
      <section>
        <h2 className="sezione-titolo">
          <img src="/img/icons/ricerca.svg" alt="" className="icona-titolo" />
          Cerca un libro
        </h2>
        <SearchBar onCerca={handleCerca} inCaricamento={inCaricamento} />
      </section>

      {/* Risultati ricerca */}
      <RisultatiRicerca
        risultati={risultati}
        inCaricamento={inCaricamento}
        errore={errore}
        ultimaQuery={ultimaQuery}
        onChiudi={handleChiudiRisultati}
        onAggiungi={handleAggiungi}
        isInLibreria={isInLibreria}
      />

      {/* In lettura */}
      {inLettura.length > 0 && (
        <section>
          <h2 className="sezione-titolo">
            <img src="/img/icons/in-lettura.svg" alt="" className="icona-titolo" />
            In lettura
          </h2>
          <div className="libri-griglia">
            {inLettura.map(libro => (
              <BookCard
                key={libro.id}
                libro={libro}
                modalita="libreria"
                onRimuovi={rimuoviLibro}
                onCambiaStato={cambiaStato}
              />
            ))}
          </div>
        </section>
      )}

      {/* Da leggere */}
      {daLeggere.length > 0 && (
        <section>
          <h2 className="sezione-titolo">
            <img src="/img/icons/segnalibro.svg" alt="" className="icona-titolo" />
            Da leggere
          </h2>
          <div className="libri-griglia">
            {daLeggere.map(libro => (
              <BookCard
                key={libro.id}
                libro={libro}
                modalita="libreria"
                onRimuovi={rimuoviLibro}
                onCambiaStato={cambiaStato}
              />
            ))}
          </div>
        </section>
      )}

      {/* Letti */}
      {letti.length > 0 && (
        <section>
          <h2 className="sezione-titolo">
            <img src="/img/icons/letto.svg" alt="" className="icona-titolo" />
            Letti
          </h2>
          <div className="libri-griglia">
            {letti.map(libro => (
              <BookCard
                key={libro.id}
                libro={libro}
                modalita="libreria"
                onRimuovi={rimuoviLibro}
                onCambiaStato={cambiaStato}
              />
            ))}
          </div>
        </section>
      )}

      {/* Libreria vuota */}
      {libreria.length === 0 && (
        <div className="stato-messaggio">
          <img src="/img/icons/vuota.svg" alt="" />
          <p>La tua libreria è vuota. Cerca un libro e aggiungilo!</p>
        </div>
      )}

      {/* Notifica temporanea — equivalente a mostraNotifica() in ui.js */}
      {notifica && <div className="notifica">{notifica}</div>}
    </main>
  );
}
