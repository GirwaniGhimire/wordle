import { useState, useEffect, useCallback } from 'react'
import GameBoard from './components/gameboard'
import Keyboard from './components/keyboard'
import './App.css'

const WORDS = [
    'PLANT', 'CHAIR', 'BREAD', 'SHEEP', 'TRUCK', 'BEACH', 'FIELD', 'GLOVE',
    'HEART', 'KNIFE', 'LIGHT', 'MUSIC', 'NURSE', 'PAINT', 'QUEEN', 'SHIRT',
    'SPOON', 'TABLE', 'TOWER', 'VOICE', 'WORLD', 'YOUTH', 'ZEBRA', 'CLOCK',
    'DRESS', 'FROST'
]

function randomWord() {
    return WORDS[Math.floor(Math.random() * WORDS.length)]
}

function checkGuess(guess, solution) {
    const result = ['absent', 'absent', 'absent', 'absent', 'absent']
    const left = solution.split('')  

    for (let i = 0; i < 5; i++) {
        if (guess[i] === solution[i]) {
            result[i] = 'correct'
            left[i] = null
        }
    }

    for (let i = 0; i < 5; i++) {
        if (result[i] === 'correct') continue
        const spot = left.indexOf(guess[i])
        if (spot !== -1) {
            result[i] = 'present'
            left[spot] = null
        }
    }

    return result
}

function App() {
    const [solutionWord, setSolutionWord] = useState(randomWord)
    const [currentGuess, setCurrentGuess] = useState('')
    const [pastGuesses, setPastGuesses] = useState([])
    const [gameStatus, setGameStatus] = useState('IN_PROGRESS')  
    const [message, setMessage] = useState('')

    const results = pastGuesses.map((g) => checkGuess(g, solutionWord))

    const keyColors = {}
    pastGuesses.forEach((guess, row) => {
        guess.split('').forEach((letter, i) => {
            const color = results[row][i]
            const old = keyColors[letter]
            if (old === 'correct') return
            if (old === 'present' && color === 'absent') return
            keyColors[letter] = color
        })
    })

    const handleKey = useCallback((key) => {
        if (gameStatus !== 'IN_PROGRESS') return   

        if (key === 'ENTER') {
            if (currentGuess.length < 5) {
                setMessage('Not enough letters')
                return
            }
            const newPast = [...pastGuesses, currentGuess]
            setPastGuesses(newPast)
            setCurrentGuess('')
            setMessage('')
            if (currentGuess === solutionWord) setGameStatus('WON')
            else if (newPast.length === 6) setGameStatus('LOST')
        } else if (key === 'DEL') {
            setCurrentGuess(currentGuess.slice(0, -1))
        } else if (/^[A-Z]$/.test(key) && currentGuess.length < 5) {
            setCurrentGuess(currentGuess + key)
        }
    }, [currentGuess, pastGuesses, gameStatus, solutionWord])

    useEffect(() => {
        function onKeyDown(e) {
            if (e.ctrlKey || e.metaKey || e.altKey) return
            if (e.key === 'Enter') handleKey('ENTER')
            else if (e.key === 'Backspace') handleKey('DEL')
            else if (/^[a-zA-Z]$/.test(e.key)) handleKey(e.key.toUpperCase())
        }
        window.addEventListener('keydown', onKeyDown)
        return () => window.removeEventListener('keydown', onKeyDown)   // cleanup
    }, [handleKey])

    function newGame() {
        setSolutionWord(randomWord())
        setCurrentGuess('')
        setPastGuesses([])
        setGameStatus('IN_PROGRESS')
        setMessage('')
    }

    return (
        <div className="app">
            <h1>WORDLE</h1>
            <p>Guess the word in 6 tries!</p>
            <div className="message">{message}</div>

            <GameBoard
                pastGuesses={pastGuesses}
                results={results}
                currentGuess={currentGuess}
            />
            <Keyboard keyColors={keyColors} onKeyClick={handleKey} />

            {gameStatus !== 'IN_PROGRESS' && (
                <div className="overlay">
                    <div className="modal">
                        <h2>{gameStatus === 'WON' ? 'You won! 🎉' : 'Game over'}</h2>
                        <p>The word was <strong>{solutionWord}</strong></p>
                        <button onClick={newGame}>Play again</button>
                    </div>
                </div>
            )}
        </div>
    )
}

export default App