import {useEffect, useState } from 'react'
import './App.css'

const BOARD_SIZE = 20;

export function Header() {
  return (
    <header className="header">
      <h1 className="header-title">Chase Chase The Game</h1>
      <h3 className="header-subtitle">Use the arrow keys to move the player and collect the coins!</h3>
    </header>
  );
}

export default function App() {
  // simple counter 
  let [counter, setCounter] = useState(0)

  // player positioning
  const [player, setPlayer] = useState({ x: 10, y: 10 })

  const playerIndex = player.y * BOARD_SIZE + player.x

  // collectible positioning

  const [collectible, setCollectible] = useState({ x: 5, y: 5 })
  
  const collectibleIndex = collectible.y * BOARD_SIZE + collectible.x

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

    // logic for when the player collects a collectible (coin ig)
    if (player.x === collectible.x && player.y === collectible.y) {
      setCollectible({
        x: Math.floor(Math.random() * BOARD_SIZE),
        y: Math.floor(Math.random() * BOARD_SIZE),
      })

      setCounter(prevCounter => prevCounter + 1)
    }

  }
    window.addEventListener('keydown', handleKeyDown)

    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [player, collectible])


  return (
    <>
      <div className="counter-container">
      <h1>Counter: {counter}</h1>
      </div>

      <div className="board">
        {Array.from({ length: BOARD_SIZE ** 2 }, (_, index) => {

          let cellClass = 'cell'

          if (index === playerIndex) {
            cellClass = 'player player-cell'
          }

          if (index === collectibleIndex) {
            cellClass = 'collectible collectible-cell'
          }

          return <div key={index} className={cellClass} />
    })}
      </div>
    </>
  )
}
