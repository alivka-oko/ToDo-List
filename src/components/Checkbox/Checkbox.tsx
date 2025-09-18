import type { InputHTMLAttributes } from 'react';
import styles from './Checkbox.module.css';

export function Checkbox(props: InputHTMLAttributes<HTMLInputElement>) {
  return <input type='checkbox' className={styles['checkbox']} {...props} />;
}
