import FilterButton from '../FilterButton/FilterButton';
import styles from './FilterList.module.css';


function FilterList() {
  return (
    <div className={styles['filter']}>
      <FilterButton name='Все' tag='all'></FilterButton>
      <FilterButton name='Активные' tag='active'></FilterButton>
      <FilterButton name='Выполненные' tag='completed'></FilterButton>
    </div>
  );
}

export default FilterList;
