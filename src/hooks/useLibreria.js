/* ============================================
   hooks/useLibreria.js
   Custom hook per gestire la libreria personale.

   Nella Fase 2 questa logica era distribuita tra
   due costruttori (Libro e Libreria) in libreria.js,
   con un'istanza globale condivisa da tutto il codice.

   In React raccogliamo la stessa logica in un hook:
   - lo stato è gestito da React con useState
   - la persistenza su localStorage è sincronizzata
     con useEffect ogni volta che lo stato cambia
   - l' hook restituisce dati e funzioni pronti
     all'uso nei componenti, senza variabili globali
   ============================================ */
import {useState, useEffect} from 'react';
const CHIAVE_STORAGE = 'bookshelf3';

export const STATI = {
  DA_LEGGERE: 'da-leggere',
  IN_LETTURA: 'in-lettura',
  LETTO: 'letto'
};

export function useLibreria() {
  const [libreria, setLibreria] = useState(() => {
    const salvato = localStorage.getItem(CHIAVE_STORAGE);
    return salvato ? JSON.parse(salvato) : [];
  });

  useEffect(() => {
    localStorage.setItem(CHIAVE_STORAGE, JSON.stringify(libreria));
  }, [libreria]);

  //TODO aggiungi libro

  function rimuoviLibro(id) {
    setLibreria(prev => prev.filter(libro => libro.id !== id));
  }

  function cambiaStato(id, nuovoStato) {
    libro => (libro.id === id ? {...libro, stato: nuovoStato} : libro);
  }

  function isInLibreria(id) {
    return libreria.some(libro => libro.id === id);
  }
}
