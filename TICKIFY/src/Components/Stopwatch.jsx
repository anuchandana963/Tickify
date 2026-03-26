import React, { useEffect, useReducer } from 'react'
import Header from './Header'
import './StopWatch.css'

const init = { count: 0, isRun: false }

const reducer = (state, action) => {
  switch (action.type) {
    case 'start':
      return { ...state, isRun: true }
    case 'stop':
      return { ...state, isRun: false }
    case 'reset':
      return { count: 0, isRun: false }
    case 'inc':
      return { ...state, count: state.count + 1 }
    default:
      return state
  }
}

const Stopwatch = () => {
  const [state, dispatch] = useReducer(reducer, init)

  useEffect(() => {
    if (state.isRun) {
      let time = setInterval(() => {
        dispatch({ type: 'inc' })
      }, 1000)
      return () => clearInterval(time)
    }
  }, [state.isRun])

  const minutes = Math.floor(state.count / 60)
  const seconds = state.count % 60

  return (
    <div className="app-container">
   
      <div className="main-container">
        <div className="content">
          <h2>
            {minutes.toString().padStart(2, '0')}:{seconds.toString().padStart(2, '0')}
          </h2>
          <div className="button-container">
            <button onClick={() => dispatch({ type: 'reset' })}>Reset</button>
            <button onClick={() => dispatch({ type: 'start' })}>Start</button>
            <button onClick={() => dispatch({ type: 'stop' })}>Stop</button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Stopwatch