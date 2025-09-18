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
  const createTask = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    dispatch(TodoActions.addTodo(value));
    setValue('');
  };
  return (
    <form className={styles['add-task']} onSubmit={createTask}>
      <input
        type='text'
        value={value}
        placeholder='Введите задачу...'
        onChange={changeInputValue}
      />
      <button>добавить</button>
    </form>
  );
}

export default AddTask;
