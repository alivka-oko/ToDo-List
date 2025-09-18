import type { InputHTMLAttributes, Ref } from 'react';
import styles from './Input.module.css';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  ref?: Ref<HTMLInputElement>;
}

export function Input({ ref, ...props }: InputProps) {
  return <input className={styles['input']} {...props} ref={ref} />;
}
