import { useSelector } from 'react-redux';
import FilterButton from '../FilterButton/FilterButton';
import styles from './FilterList.module.css';
import type { RootState } from '../../store/store';

function FilterList() {
  const todos = useSelector((state: RootState) => state.todo.todos).filter(
    (todo) => todo.status === 'active'
  );
  return (
    <div className={styles['container']}>
      <div className={styles['filter']}>
        <FilterButton name='Все' tag='all'></FilterButton>
        <FilterButton name='Активные' tag='active'></FilterButton>
        <FilterButton name='Выполненные' tag='completed'></FilterButton>
      </div>
      <p>
        осталось задач:{' '}
        <span className={styles['accent-number']}>{todos.length}</span>
      </p>
    </div>
  );
}

export default FilterList;
