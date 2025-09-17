export interface ITodoItem {
  id: number;
  text: string;
  status: 'active' | 'completed';
}

export interface ITodoState {
  todos: ITodoItem[];
}
