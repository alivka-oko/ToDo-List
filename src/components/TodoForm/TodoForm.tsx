import { useState, type ChangeEvent } from 'react';
import { useDispatch } from 'react-redux';
import type { AppDispatch } from '../../store/store';
import { TodoActions } from '../../store/todo.slice';
import { Button } from '../Button/Button';
import { Input } from '../Input/Input';
import { Form } from '../Form/Form';
import { Card } from '../Card/Card';

function AddTask() {
  const [value, setValue] = useState('');
  const changeInputValue = (e: ChangeEvent<HTMLInputElement>) => {
    setValue(e.target.value);
  };
  const dispatch = useDispatch<AppDispatch>();
  const createTask = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    dispatch(TodoActions.addTodo(value));
    setValue('');
  };
  return (
    <Card>
      <Form onSubmit={createTask}>
        <Input
          type='text'
          value={value}
          name='todoText'
          placeholder='Введите задачу...'
          onChange={changeInputValue}
        />
        <Button disabled={value.trim() === ''}>добавить</Button>
      </Form>
    </Card>
  );
}

export default AddTask;
