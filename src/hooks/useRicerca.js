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
    setUltimaQuery(query);
    setErrore(null);

    try {
      const libri = await cercaLibri(query);
      setRisultati(libri);
    } catch (error) {
      console.error(error);
    } finally {
      setInCaricamento(false);
    }
  }

  function handleChiudiRisultati() {
    setRisultati([]);
    setErrore(null);
    setUltimaQuery('');
  }

  // fine funzioni metto return
  return {
    risultati,
    inCaricamento,
    errore,
    ultimaQuery,
    handleCerca,
    handleChiudiRisultati
  };
}
