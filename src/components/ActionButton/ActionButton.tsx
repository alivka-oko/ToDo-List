import type { ButtonHTMLAttributes } from 'react';
import styles from './ActionButton.module.css';

type actionType = 'edit' | 'delete';

interface ActionButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  actionType: actionType;
}

export function ActionButton({ actionType, ...props }: ActionButtonProps) {
  const typeOfAction: Record<actionType, string> = {
    edit: '/edit.svg',
    delete: '/delete.svg'
  };
  return (
    <button {...props} className={styles['button']}>
      <img src={typeOfAction[actionType]} alt={actionType + ' icon'} />
    </button>
  );
}
