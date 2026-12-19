import { useState, useEffect } from 'react';
import InfoList from '../components/InfoList.jsx';
import styles from './Random.module.css';

const API_URL = 'https://api.disneyapi.dev/character?pageSize=1';

function Random() {
  const [character, setCharacter] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // У API нет готового "случайного персонажа", поэтому делаем два запроса:
  // 1) узнаём, сколько всего персонажей (страниц по 1 персонажу)
  // 2) просим персонажа с номером случайной страницы
  async function loadCharacter() {
    setLoading(true);
    setError('');

    try {
      const response1 = await fetch(API_URL);
      const data1 = await response1.json();
      const total = data1.info.totalPages;

      const randomPage = Math.floor(Math.random() * total) + 1;

      const response2 = await fetch(API_URL + '&page=' + randomPage);
      const data2 = await response2.json();

      // Сервер может прислать список или один объект, учитываем оба случая
      let person = data2.data;
      if (Array.isArray(person)) {
        person = person[0];
      }

      setCharacter(person);
    } catch (err) {
      setError('Ошибка при загрузке данных');
    }

    setLoading(false);
  }

  useEffect(() => {
    loadCharacter();
  }, []);

  return (
    <div className={styles.page}>
      <h1 className={styles.title}>Случайный персонаж</h1>

      <div className={styles.controls}>
        <button onClick={loadCharacter} className={styles.button}>
          Случайный персонаж
        </button>
      </div>

      {loading && <p className={styles.message}>Загрузка...</p>}
      {error && <p className={styles.message}>{error}</p>}

      {character && !loading && (
        <div className={styles.card}>
          {character.imageUrl ? (
            <img src={character.imageUrl} alt={character.name} className={styles.image} />
          ) : (
            <div className={styles.noImage}>Нет фото</div>
          )}

          <div className={styles.content}>
            <h2 className={styles.name}>{character.name}</h2>
            <InfoList title="Фильмы" items={character.films} />
            <InfoList title="Сериалы" items={character.tvShows} />
            <InfoList title="Игры" items={character.videoGames} />
          </div>
        </div>
      )}
    </div>
  );
}

export default Random;
