import { useDispatch } from 'react-redux';
import type { ITodoItem } from '../../interfaces/todo.interface';
import styles from './TodoItem.module.css';
import type { AppDispatch } from '../../store/store';
import { TodoActions } from '../../store/todo.slice';
import { useEffect, useRef, useState, type ChangeEvent } from 'react';
import cn from 'classnames';
import { Button } from '../Button/Button';
import { Input } from '../Input/Input';
import { Checkbox } from '../Checkbox/Checkbox';
import { Form } from '../Form/Form';
import { Card } from '../Card/Card';
import { ActionButton } from '../ActionButton/ActionButton';

export function TodoItem({ task }: { task: ITodoItem }) {
  const [isEditing, setIsEditing] = useState(false);
  const [inputValue, setInputValue] = useState(task.text);
  const inputRef = useRef<HTMLInputElement>(null);
  const dispatch = useDispatch<AppDispatch>();

  useEffect(() => {
    if (isEditing) {
      inputRef.current?.focus();
    }
  }, [isEditing]);

  const changeStatus = () => {
    dispatch(TodoActions.toggleStatus(task.id));
  };

  const deleteTask = () => {
    dispatch(TodoActions.deleteTodo(task.id));
  };

  const editTodo = () => {
    setIsEditing(true);
  };

  const saveChangesTodo = (e: React.FormEvent) => {
    e.preventDefault();
    dispatch(TodoActions.editTodo({ id: task.id, text: inputValue }));
    setIsEditing(false);
  };

  const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value);
  };

  return (
    <Card>
      {!isEditing && (
        <>
          <Checkbox
            type='checkbox'
            id={String(task.id)}
            onChange={changeStatus}
            checked={task.status === 'completed'}
          />
          <label
            htmlFor={String(task.id)}
            className={cn(styles['label'], {
              [styles['completed-todo']]: task.status === 'completed'
            })}
          >
            {task.text}
          </label>
          <ActionButton actionType='edit' className='edit' onClick={editTodo} />
          <ActionButton actionType='delete' className='delete' onClick={deleteTask}/>
        </>
      )}
      {isEditing && (
        <Form onSubmit={saveChangesTodo}>
          <Input
            type='text'
            value={inputValue}
            onChange={handleInputChange}
            ref={inputRef}
          ></Input>
          <Button disabled={inputValue.trim() === ''} type='submit'>
            сохранить
          </Button>
        </Form>
      )}
    </Card>
  );
}

export default TodoItem;
