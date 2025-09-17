export interface TodoItem {
  id: number;
  text: string;
  status: 'active' | 'completed';
}

export interface TodoState {
  todos: TodoItem[];
}
