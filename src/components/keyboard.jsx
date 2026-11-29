function Keyboard({ keyColors, onKeyClick }) {
    const keys = [
        'QWERTYUIOP',
        'ASDFGHJKL',
        'ZXCVBNM'
    ]

    return (
        <div className="keyboard">
            {keys.map((row, index) => (
                <div className="key-row" key={index}>
                    {index === 2 && (
                        <button className="wide-key" onClick={() => onKeyClick('ENTER')}>
                            ENTER
                        </button>
                    )}

                    {row.split('').map((letter) => (
                        <button
                            key={letter}
                            className={keyColors[letter] || ''}
                            onClick={() => onKeyClick(letter)}
                        >
                            {letter}
                        </button>
                    ))}

                    {index === 2 && (
                        <button className="wide-key" onClick={() => onKeyClick('DEL')}>
                            ⌫
                        </button>
                    )}
                </div>
            ))}
        </div>
    )
}

export default Keyboard