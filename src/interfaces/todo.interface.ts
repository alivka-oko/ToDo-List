export interface ITodoItem {
  id: number;
  text: string;
  status: 'active' | 'completed';
}

export interface TodoPersistentState {
  todos: ITodoItem[];
  filter: TodoFilterStatus;
}

export type TodoFilterStatus = 'all' | 'active' | 'completed';
