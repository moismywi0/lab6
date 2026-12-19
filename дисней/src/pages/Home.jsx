import { Link } from 'react-router-dom';
import styles from './Home.module.css';

function Home() {
  return (
    <div className={styles.home}>
      <h1>Добро пожаловать в мир Disney!</h1>
      <p>
        Здесь можно найти героев мультфильмов и узнать, в каких фильмах,
        сериалах и играх они появлялись. Данные загружаются из открытого API.
      </p>

      <div className={styles.buttons}>
        <Link to="/characters" className={styles.button}>Найти персонажа</Link>
        <Link to="/random" className={styles.button}>Случайный персонаж</Link>
      </div>
    </div>
  );
}

export default Home;
