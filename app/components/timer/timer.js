"use client"
import React from 'react';
import { useState } from 'react';
import { useTimer } from 'react-timer-hook';
import styles from "../../page.module.css";

export default function MyTimer({ expiryTimestamp }) {
    const {
        seconds,
        minutes,
        hours,
        isRunning,
        start,
        pause,
        resume,
        restart,
    } = useTimer({ autoStart: false, expiryTimestamp, onExpire: () => console.warn('onExpire called'), interval: 20 });
    const time = new Date();
    const hourfifteen = time.setSeconds(time.getSeconds() + 4500);
    const [isEditingTimer, setIsEditingTimer] = useState(false);
    const [inputMinutes, setInputMinutes] = useState(75);
    

    return (
        <div style={{textAlign: 'center'}}>
            <div id={styles.timer}>
                <span >{hours < 10 ? `0${hours}` : hours}</span>:<span>{minutes < 10 ? `0${minutes}` : minutes}</span>:<span>{seconds < 10 ? `0${seconds}` : seconds}</span>
            </div>
            <div id={styles.buttonBox}>
                <button onClick={resume} id={styles.editButton}>start</button>
                <button onClick={pause} id={styles.editButton}>stop</button>
                <button onClick={() => {
                    const newTime = new Date();
                    newTime.setSeconds(newTime.getSeconds() + parseInt(inputMinutes, 10) * 60);
                    restart(newTime, false)
                }} id={styles.editButton}>restart</button>
            </div>
            {isEditingTimer ? (
                    <div>
                        <input
                        id={styles.titleInput}
                        type="number"
                        min="1"
                        max="5940"
                        value={inputMinutes}
                        onChange={e => setInputMinutes(e.target.value)}
                        autoFocus
                        />
                        <button id={styles.titleEditButton} onClick={() => {
                        const newTime = new Date();
                        newTime.setSeconds(newTime.getSeconds() + parseInt(inputMinutes, 10) * 60);
                        restart(newTime, false);
                        setIsEditingTimer(false);
                        }}>
                            <svg id={styles.editIcon} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><g id="SVGRepo_bgCarrier" strokeWidth="0"></g><g id="SVGRepo_tracerCarrier" strokeLinecap="round" strokeLinejoin="round"></g><g id="SVGRepo_iconCarrier"> <path d="M4 12.6111L8.92308 17.5L20 6.5" stroke="#E0E2DB" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path> </g></svg>
                        </button>
                    </div>
                    ) : (
                    <div >
                        <button id={styles.editButton3} onClick={() => setIsEditingTimer(true)}>set timer (min)</button>
                    </div>
                )}
        </div>
    );
}