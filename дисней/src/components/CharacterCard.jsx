import styles from './CharacterCard.module.css';

function CharacterCard(props) {
  // Показываем только первые 3 фильма, чтобы карточка не была длинной
  let films = 'нет данных';
  if (props.films && props.films.length > 0) {
    films = props.films.slice(0, 3).join(', ');
  }

  return (
    <div className={styles.card}>
      {props.image ? (
        <img src={props.image} alt={props.name} className={styles.image} />
      ) : (
        <div className={styles.noImage}>Нет фото</div>
      )}

      <div className={styles.info}>
        <h3 className={styles.name}>{props.name}</h3>
        <p className={styles.text}>Фильмы: {films}</p>
      </div>
    </div>
  );
}

export default CharacterCard;
