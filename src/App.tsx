import TodoList from './components/TodoList/TodoList';
import styles from './App.module.css';
import FilterList from './components/FilterList/FilterList';

function App() {
  return (
    <div className={styles['container']}>
      <h1 className={styles['title']}>Todo List</h1>
      <p className={styles['subtitle']}>список задач</p>
      <FilterList />
      <TodoList />
    </div>
  );
}

export default App;
