import FilterList from './components/FilterList/FilterList';
import TodoList from './components/TodoList/TodoList';

function App() {
  return (
    <>
      <h1>Todo List</h1>
      <p>Список задач</p>
      <FilterList />
      <TodoList />
    </>
  );
}

export default App;
