import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { ITodoItem } from '../interfaces/todo.interface';
import { loadState } from './storage';
import { TODO_PERSISTENT_STATE } from '../helpers/persistentState';

export interface TodoPersistentState {
  todos: ITodoItem[];
}

const initialState: TodoPersistentState = {
  todos: loadState<TodoPersistentState>(TODO_PERSISTENT_STATE)?.todos ?? []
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
    }
  }
});

export default todoSlice.reducer;
export const TodoActions = todoSlice.actions;
