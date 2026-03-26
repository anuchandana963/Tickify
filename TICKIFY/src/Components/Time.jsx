import React, { useEffect, useState } from 'react'
import './Time.css'

const Time = () => {
  const [time, setTime] = useState(new Date().toLocaleTimeString())

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(new Date().toLocaleTimeString())
    }, 1000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="app-container">
      <div className="main-container">
        <div className="content">
            <h4>Time now </h4>
          <h2>{time}</h2>
        </div>
      </div>
    </div>
  )
}

export default Time