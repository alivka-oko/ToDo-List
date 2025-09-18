import { useState, type ChangeEvent } from 'react';
import styles from './TodoForm.module.css';
import { useDispatch } from 'react-redux';
import type { AppDispatch } from '../../store/store';
import { TodoActions } from '../../store/todo.slice';
import { Button } from '../Button/Button';

function AddTask() {
  const [value, setValue] = useState('');
  const changeInputValue = (e: ChangeEvent<HTMLInputElement>) => {
    setValue(e.target.value);
  };
  const dispatch = useDispatch<AppDispatch>();
  const createTask = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    dispatch(TodoActions.addTodo(value));
    setValue('');
  };
  return (
    <form className={styles['from']} onSubmit={createTask}>
      <input
        type='text'
        value={value}
        name='todoText'
        placeholder='Введите задачу...'
        className={styles['input']}
        onChange={changeInputValue}
      />
      <Button disabled={value.trim() === ''}>добавить</Button>
    </form>
  );
}

export default AddTask;
