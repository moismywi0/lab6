import { useState, useEffect } from 'react';
import CharacterCard from '../components/CharacterCard.jsx';
import styles from './Characters.module.css';

const API_URL = 'https://api.disneyapi.dev/character?pageSize=20';

function Characters() {
  // query - текст в поле, characters - список персонажей,
  // loading - идёт ли загрузка, error - текст ошибки
  const [query, setQuery] = useState('');
  const [characters, setCharacters] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Асинхронная функция: ищет персонажей на сервере через fetch
  async function searchCharacters(name) {
    setLoading(true);
    setError('');
    setCharacters([]);

    // Если имя введено, добавляем его в адрес запроса
    let url = API_URL;
    if (name) {
      url = API_URL + '&name=' + encodeURIComponent(name);
    }

    try {
      const response = await fetch(url);

      if (!response.ok) {
        setError('Не удалось получить данные');
      } else {
        const result = await response.json();
        let list = result.data;

        // Если найден один персонаж, сервер присылает не список, а один объект.
        // Превращаем его в список из одного элемента
        if (list && !Array.isArray(list)) {
          list = [list];
        }

        if (!list || list.length === 0) {
          setError('Ничего не найдено');
        } else {
          setCharacters(list);
        }
      }
    } catch (err) {
      setError('Ошибка при загрузке данных');
    }

    setLoading(false);
  }

  // При открытии страницы сразу показываем первых персонажей
  useEffect(() => {
    searchCharacters('');
  }, []);

  function handleKeyDown(event) {
    if (event.key === 'Enter') {
      searchCharacters(query.trim());
    }
  }

  return (
    <div>
      <h1 className={styles.title}>Поиск персонажей</h1>

      <div className={styles.search}>
        <input
          type="text"
          value={query}
          onChange={function (event) { setQuery(event.target.value); }}
          onKeyDown={handleKeyDown}
          placeholder="Имя на английском, например Elsa"
          className={styles.input}
        />
        <button
          onClick={function () { searchCharacters(query.trim()); }}
          className={styles.button}
        >
          Найти
        </button>
      </div>

      {loading && <p className={styles.message}>Загрузка...</p>}
      {error && <p className={styles.message}>{error}</p>}

      <div className={styles.list}>
        {characters.map(function (person) {
          return (
            <CharacterCard
              key={person._id}
              name={person.name}
              image={person.imageUrl}
              films={person.films}
            />
          );
        })}
      </div>
    </div>
  );
}

export default Characters;
