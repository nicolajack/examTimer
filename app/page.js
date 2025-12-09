"use client"
import styles from "./page.module.css";
import { useRef, useState, useEffect } from "react";
import MyTimer from "./components/timer/timer";
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';

export default function Home() {
  // set default timertitle
  const [timerTitle, setTimerTitle] = useState('final exam timer!');
  const [notes, setNotes] = useState('add in new notes here');
  const [isEditingTitle, setIsEditingTitle] = useState(false);

  const time = new Date();
  time.setSeconds(time.getSeconds() + 4500);

  // load from local storage
  useEffect(() => {
    const savedTitle = localStorage.getItem('timerTitle');
    if (savedTitle) setTimerTitle(savedTitle);
  }, []);

  // save to local storage
  useEffect(() => {
    localStorage.setItem('timerTitle', timerTitle);
  }, [timerTitle]);

  return (
    <div id={styles.page}>
      <div id={styles.titleBlock}>
        {/** if editing, display an input that changes the title, if not just display the title */}
        {isEditingTitle ? (
          <div id={styles.editButton}>
            <input
              id={styles.titleInput}
              type="text"
              value={timerTitle}
              onChange={e => setTimerTitle(e.target.value)}
              onBlur={() => setIsEditingTitle(false)}
              autoFocus
            />
            <button id={styles.titleEditButton} onClick={() => setIsEditingTitle(false)}>✓</button>
          </div>
        ) : (
          <>
            <h1 id={styles.timerTitle}>{timerTitle}</h1>
            <div>
              <button id={styles.titleEditButton} onClick={() => setIsEditingTitle(true)}>
                <svg id={styles.editIcon} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><g id="SVGRepo_bgCarrier" strokeWidth="0"></g><g id="SVGRepo_tracerCarrier" strokeLinecap="round" strokeLinejoin="round"></g><g id="SVGRepo_iconCarrier"> <path fillRule="evenodd" clipRule="evenodd" d="M20.8477 1.87868C19.6761 0.707109 17.7766 0.707105 16.605 1.87868L2.44744 16.0363C2.02864 16.4551 1.74317 16.9885 1.62702 17.5692L1.03995 20.5046C0.760062 21.904 1.9939 23.1379 3.39334 22.858L6.32868 22.2709C6.90945 22.1548 7.44285 21.8693 7.86165 21.4505L22.0192 7.29289C23.1908 6.12132 23.1908 4.22183 22.0192 3.05025L20.8477 1.87868ZM18.0192 3.29289C18.4098 2.90237 19.0429 2.90237 19.4335 3.29289L20.605 4.46447C20.9956 4.85499 20.9956 5.48815 20.605 5.87868L17.9334 8.55027L15.3477 5.96448L18.0192 3.29289ZM13.9334 7.3787L3.86165 17.4505C3.72205 17.5901 3.6269 17.7679 3.58818 17.9615L3.00111 20.8968L5.93645 20.3097C6.13004 20.271 6.30784 20.1759 6.44744 20.0363L16.5192 9.96448L13.9334 7.3787Z" fill="#E0E2DB"></path> </g></svg>
              </button>
            </div>
          </>
        )}
      </div>

      <div id={styles.boxes}>
        <div id={styles.timerBox}>
          <h2 id={styles.boxTitle}>timer</h2>
            <MyTimer expiryTimestamp={time} />
        </div>

        <div id={styles.noteBox}>
          <h2 id={styles.boxTitle}>notes and reminders</h2>
          <TextField
            id={styles.textBox}
            multiline
            maxRows={16}
            minRows={16}
          />
        </div>
      </div>

    </div>
  );
}
