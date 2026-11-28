import {useEffect, useState } from 'react'
import './App.css'

const BOARD_SIZE = 20;

export function Header() {
  return (
    <header className="header">
      <h1 className="header-title">Snake Game</h1>
    </header>
  );
}

export default function App() {
  const [head, setHead] = useState({ x: 10, y: 10 })

  const headIndex = head.y * BOARD_SIZE + head.x


  useEffect(() => {
  function handleKeyDown(event) {
    if (event.key === "ArrowRight") {
      event.preventDefault()
      
      setHead(previousHead => ({
        x: Math.min(previousHead.x + 1, BOARD_SIZE - 1),
        y: previousHead.y,
      }))
    }
    else if (event.key === "ArrowLeft") {
      event.preventDefault()

        setHead(previousHead => ({
        x: Math.max(previousHead.x - 1, 0),
        y: previousHead.y,
      }))
    }
    else if (event.key === "ArrowUp") {
      event.preventDefault()

        setHead(previousHead => ({
        x: previousHead.x,
        y: Math.max(previousHead.y - 1, 0),
      }))
    }
    else if (event.key === "ArrowDown") {
      event.preventDefault()

        setHead(previousHead => ({
        x: previousHead.x,
        y: Math.min(previousHead.y + 1, BOARD_SIZE - 1),
      }))
    }

  }
    window.addEventListener('keydown', handleKeyDown)

    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])


  return (
    <>
      <h1>GAME STUFF</h1>

      <div className="board">
        {Array.from({ length: BOARD_SIZE ** 2 }, (_, index) => {

          let cellClass = 'cell'

          if (index === headIndex) {
            cellClass = 'cell snake_head'
          }

          return <div key={index} className={cellClass} />
    })}
      </div>
    </>
  )
}
