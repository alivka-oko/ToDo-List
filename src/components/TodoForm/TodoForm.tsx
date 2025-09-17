import { useState, type ChangeEvent } from 'react';
import styles from './TodoForm.module.css';

function AddTask() {
  const [value, setValue] = useState('');
  const changeInputValue = (e: ChangeEvent<HTMLInputElement>) => {
    setValue(e.target.value);
  };
  return (
    <div className={styles['add-task']}>
      <input
        type='text'
        value={value}
        placeholder='Введите задачу...'
        onChange={changeInputValue}
      />
      <button>добавить</button>
    </div>
  );
}

export default AddTask;
