import styles from './TodoList.module.css';
import TodoForm from '../TodoForm/TodoForm';

import { useSelector } from 'react-redux';
import type { RootState } from '../../store/store';
import { TodoItem } from '../TodoItem/TodoItem';
function TodoList() {
  const state = useSelector((state: RootState) => state.todo.todos);
  return (
    <div className={styles['tasks']}>
      <TodoForm></TodoForm>
      {state.map((todo) => (
        <TodoItem task={todo} key={todo.id} />
      ))}
    </div>
  );
}

export default TodoList;
