import styles from './TodoList.module.css';
import TodoItem from '../TodoItem/TodoItem';
import TodoForm from '../TodoForm/TodoForm';

function TodoList() {
  return (
    <div className={styles['tasks']}>
      <TodoForm></TodoForm>
      <TodoItem></TodoItem>
    </div>
  );
}

export default TodoList;
