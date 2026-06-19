import {useState} from 'react';
import SearchBar from '../components/SearchBar';
import {cercaLibri} from '../services/api';
export default function Cerca() {
  const [inCaricamento, setInCaricamento] = useState(false);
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

  return (
    <main>
      <SearchBar onCerca={handleCerca} inCaricamento={inCaricamento} />
    </main>
  );
}
