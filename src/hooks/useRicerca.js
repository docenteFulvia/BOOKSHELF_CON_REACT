import {useState} from 'react';
import {cercaLibri} from '../services/api';

export function useRicerca() {
  const [risultati, setRisultati] = useState([]);
  const [inCaricamento, setInCaricamento] = useState(false);
  const [errore, setErrore] = useState(null);
  const [ultimaQuery, setUltimaQuery] = useState('');

  async function handleCerca(query) {
    console.log('handleCerca ingresso');
    setInCaricamento(true);

    try {
      const libri = await cercaLibri(query);
      console.log('libri = ', libri);
    } catch (error) {
      console.error(error);
    } finally {
      setInCaricamento(false);
    }
  }

  // fine funzioni metto return
  return {
    inCaricamento,
    handleCerca
  };
}
