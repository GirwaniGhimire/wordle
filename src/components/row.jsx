import Tile from './tile'

function Row(props) {
    return (
        <div className="row">
            {props.word.map((letter, index) => (
                <Tile
                    key={index}
                    letter={letter}
                    status={props.status[index]}
                />
            ))}
        </div>
    )
}

export default Row