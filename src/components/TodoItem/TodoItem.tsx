import styles from './TodoItem.module.css';

function TodoItem() {
  return (
    <div className={styles['task']}>
      <input type='checkbox' id='1' />
      <label htmlFor='1'>Задача 1</label>
      <button className='edit'>e</button>
      <button className='delete'>d</button>
    </div>
  );
}

export default TodoItem;
