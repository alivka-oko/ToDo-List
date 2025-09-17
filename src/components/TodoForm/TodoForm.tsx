import { useState, type ChangeEvent } from 'react';
import styles from './TodoForm.module.css';
import { useDispatch } from 'react-redux';
import type { AppDispatch } from '../../store/store';
import { TodoActions } from '../../store/todo.slice';

function AddTask() {
  const [value, setValue] = useState('');
  const changeInputValue = (e: ChangeEvent<HTMLInputElement>) => {
    setValue(e.target.value);
  };
  const dispatch = useDispatch<AppDispatch>();
  const createTask = () => {
    dispatch(TodoActions.addTodo(value));
    setValue('');
  };
  return (
    <div className={styles['add-task']}>
      <input
        type='text'
        value={value}
        placeholder='Введите задачу...'
        onChange={changeInputValue}
      />
      <button onClick={createTask}>добавить</button>
    </div>
  );
}

export default AddTask;
