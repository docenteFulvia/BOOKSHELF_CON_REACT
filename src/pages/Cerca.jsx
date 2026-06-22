import {useState} from 'react';
import SearchBar from '../components/SearchBar';
import {cercaLibri} from '../services/api';
import {useRicerca} from '../hooks/useRicerca';
export default function Cerca() {
  const {inCaricamento, handleCerca} = useRicerca();
  return (
    <main>
      <SearchBar onCerca={handleCerca} inCaricamento={inCaricamento} />
    </main>
  );
}
