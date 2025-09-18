import type { FormHTMLAttributes } from 'react';
import styles from './Form.module.css';

export function Form(props: FormHTMLAttributes<HTMLFormElement>) {
  return <form className={styles['form']} {...props}></form>;
}
