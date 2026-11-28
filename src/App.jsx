import {useEffect, useState } from 'react'
import './App.css'

const BOARD_SIZE = 20;

export function Header() {
  return (
    <header className="header">
      <h1 className="header-title">*Insert name for this* Game</h1>
    </header>
  );
}

export default function App() {
  const [player, setPlayer] = useState({ x: 10, y: 10 })

  const playerIndex = player.y * BOARD_SIZE + player.x


  useEffect(() => {
  function handleKeyDown(event) {
    if (event.key === "ArrowRight") {
      event.preventDefault()
      
      setPlayer(previousPlayer => ({
        x: Math.min(previousPlayer.x + 1, BOARD_SIZE - 1),
        y: previousPlayer.y,
      }))
    }
    else if (event.key === "ArrowLeft") {
      event.preventDefault()

        setPlayer(previousPlayer => ({
        x: Math.max(previousPlayer.x - 1, 0),
        y: previousPlayer.y,
      }))
    }
    else if (event.key === "ArrowUp") {
      event.preventDefault()

        setPlayer(previousPlayer => ({
        x: previousPlayer.x,
        y: Math.max(previousPlayer.y - 1, 0),
      }))
    }
    else if (event.key === "ArrowDown") {
      event.preventDefault()

        setPlayer(previousPlayer => ({
        x: previousPlayer.x,
        y: Math.min(previousPlayer.y + 1, BOARD_SIZE - 1),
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

          if (index === playerIndex) {
            cellClass = 'player snake_head'
          }

          return <div key={index} className={cellClass} />
    })}
      </div>
    </>
  )
}
