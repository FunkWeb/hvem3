import styles from './skipLink.module.css';

export function SkipLink() {
  return <a href="#main-content" className={styles.skipLink}>Hopp til hovedinnhold</a>;
}