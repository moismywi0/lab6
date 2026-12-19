import { Link } from 'react-router-dom';
import styles from './Header.module.css';

function Header() {
  return (
    <header className={styles.header}>
      <h2 className={styles.logo}>Мир Disney</h2>

      <nav className={styles.nav}>
        <Link to="/" className={styles.link}>Главная</Link>
        <Link to="/characters" className={styles.link}>Персонажи</Link>
        <Link to="/random" className={styles.link}>Случайный персонаж</Link>
      </nav>
    </header>
  );
}

export default Header;
