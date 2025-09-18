import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type {
  TodoFilterStatus,
  TodoPersistentState
} from '../interfaces/todo.interface';
import { loadState } from './storage';
import { TODO_PERSISTENT_STATE } from '../helpers/persistentState';

const initialState: TodoPersistentState = {
  todos: loadState<TodoPersistentState>(TODO_PERSISTENT_STATE)?.todos ?? [],
  filter: loadState<TodoPersistentState>(TODO_PERSISTENT_STATE)?.filter ?? 'all'
};

export const todoSlice = createSlice({
  name: 'todo',
  initialState,
  reducers: {
    addTodo: (state, action: PayloadAction<string>) => {
      const lastId =
        state.todos.length > 0
          ? Math.max(...state.todos.map((item) => item.id)) + 1
          : 1;
      state.todos.push({ id: lastId, status: 'active', text: action.payload });
    },
    toggleStatus: (state, action: PayloadAction<number>) => {
      const todo = state.todos.find((item) => item.id === action.payload);
      if (todo) {
        todo.status = todo.status === 'active' ? 'completed' : 'active';
      }
    },
    deleteTodo: (state, action: PayloadAction<number>) => {
      state.todos = state.todos.filter((item) => item.id !== action.payload);
    },
    editTodo: (state, action: PayloadAction<{ id: number; text: string }>) => {
      const todo = state.todos.find((item) => item.id === action.payload.id);
      if (todo) {
        todo.text = action.payload.text;
      }
    },
    setFilter: (state, action: PayloadAction<TodoFilterStatus>) => {
      state.filter = action.payload;
    }
  }
});

export default todoSlice.reducer;
export const TodoActions = todoSlice.actions;
