import { configureStore } from '@reduxjs/toolkit';
import todoSlice from './todo.slice';
import { TODO_PERSISTENT_STATE } from '../helpers/persistentState';
import { saveState } from './storage';

export const store = configureStore({
  reducer: {
    todo: todoSlice
  }
});

store.subscribe(() => {
  saveState(
    {
      todos: store.getState().todo.todos,
      filter: store.getState().todo.filter
    },
    TODO_PERSISTENT_STATE
  );
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
