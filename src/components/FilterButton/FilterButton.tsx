import { useDispatch, useSelector } from 'react-redux';
import styles from './FilterButton.module.css';
import type { AppDispatch, RootState } from '../../store/store';
import { TodoActions } from '../../store/todo.slice';
import type { TodoFilterStatus } from '../../interfaces/todo.interface';
function FilterButton({ name, tag }: { name: string; tag: TodoFilterStatus }) {
  const filterState = useSelector((state: RootState) => state.todo.filter);
  const dispatch = useDispatch<AppDispatch>();
  const handleChange = () => {
    dispatch(TodoActions.setFilter(tag));
  };
  return (
    <div className={styles['button']}>
      <input
        type='radio'
        name='filter'
        id={tag}
        checked={filterState === tag}
        onChange={handleChange}
        className={styles['radio']}
      />
      <label htmlFor={tag} className={styles['label']}>{name}</label>
    </div>
  );
}
export default FilterButton;
