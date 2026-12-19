import styles from './InfoList.module.css';

function InfoList(props) {
  return (
    <div className={styles.block}>
      <h3 className={styles.title}>{props.title}</h3>

      {props.items && props.items.length > 0 ? (
        <ul className={styles.list}>
          {props.items.map(function (item, index) {
            return <li key={index}>{item}</li>;
          })}
        </ul>
      ) : (
        <p className={styles.empty}>Нет данных</p>
      )}
    </div>
  );
}

export default InfoList;
