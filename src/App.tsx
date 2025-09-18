import FilterList from './components/FilterButton/FilterList/FilterList';
import TodoList from './components/TodoList/TodoList';
import styles from './App.module.css';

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
