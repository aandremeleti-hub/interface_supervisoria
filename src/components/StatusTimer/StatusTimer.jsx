import { useState, useEffect } from 'react'
import './StatusTimer.css'

export const StatusTimer = ({ activeStatus, statusText }) => {
    const [seconds, setSeconds] = useState(0)

    useEffect(() => {
        if (activeStatus === 'moving') {
            const interval = setInterval(() => {
                setSeconds((prev) => prev + 1)
            }, 1000)

            return () => clearInterval(interval)
        } else {
            setSeconds(0)
        }
    }, [activeStatus])

    const min = Math.floor(seconds / 60)
    const sec = seconds % 60

    return (
        <div className="status-timer">
            <p className={`status-timer-text status-timer-text--${activeStatus}`}>
                {statusText} {activeStatus === 'moving' && `há ${min}min ${sec}s`}
            </p>
        </div>
    )
}
