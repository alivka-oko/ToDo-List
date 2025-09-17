import type { ITodoItem } from '../../interfaces/todo.interface';
import styles from './TodoItem.module.css';

export function TodoItem({ task }: { task: ITodoItem }) {
  return (
    <div className={styles['task']}>
      <input type='checkbox' id={String(task.id)} />
      <label htmlFor={String(task.id)}>{task.text}</label>
      <button className='edit'>e</button>
      <button className='delete'>d</button>
    </div>
  );
}

export default TodoItem;
