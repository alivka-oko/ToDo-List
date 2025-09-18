import styles from './TodoList.module.css';
import TodoForm from '../TodoForm/TodoForm';

import { useSelector } from 'react-redux';
import type { RootState } from '../../store/store';
import { TodoItem } from '../TodoItem/TodoItem';
function TodoList() {
  const todos = useSelector((state: RootState) => state.todo.todos);
  const filter = useSelector((state: RootState) => state.todo.filter);
  return (
    <div className={styles['tasks']}>
      <TodoForm />
      {todos
        .filter((todo) => {
          if (filter === 'all') return true;
          return todo.status === filter;
        })
        .sort((a, b) => b.id - a.id)
        .map((todo) => (
          <TodoItem task={todo} key={todo.id} />
        ))}
    </div>
  );
}

export default TodoList;
