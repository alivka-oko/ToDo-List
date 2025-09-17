import styles from './FilterButton.module.css';
function FilterButton({ name, tag }: { name: string; tag: string }) {
  return (
    <div className={styles['button']}>
      <input type='radio' name='filter' id={tag} />
      <label htmlFor={tag}>{name}</label>
    </div>
  );
}
export default FilterButton;
