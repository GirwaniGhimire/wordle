import Row from './row'

function GameBoard({ pastGuesses, results, currentGuess }) {
    const guesses = []
    const statuses = []

    for (let i = 0; i < 6; i++) {
        let word = ''
        let status = ['', '', '', '', '']

        if (i < pastGuesses.length) {
            word = pastGuesses[i]       
            status = results[i]         
        } else if (i === pastGuesses.length) {
            word = currentGuess        
        }

        guesses.push(word.padEnd(5, ' ').split('').map((l) => l.trim()))
        statuses.push(status)
    }

    return (
        <div className="game-board">
            {guesses.map((word, index) => (
                <Row
                    key={index}
                    word={word}
                    status={statuses[index]}
                />
            ))}
        </div>
    )
}

export default GameBoard