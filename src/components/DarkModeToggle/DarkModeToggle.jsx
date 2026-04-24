import React, { useContext } from 'react';
import styles from './darkModeToggle.module.css';
import { ThemeContext } from '@/context/ThemeContext';

const DarkModeToggle = () => {

    const {toggle, mode} = useContext(ThemeContext);

  return (
    <button
      type="button"
      className={styles.container}
      onClick={toggle}
      aria-label={`Switch to ${mode === "dark" ? "light" : "dark"} mode`}
      title={`Switch to ${mode === "dark" ? "light" : "dark"} mode`}
    >
        <div className={styles.icon}>🌙</div>
        <div className={styles.icon}>🔆</div>
        <div className={styles.ball} style={mode === "dark" ? {left: "2px"}: {right: "2px"}}/>
    </button>
  )
}

export default DarkModeToggle;