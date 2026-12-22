/*import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'*/

import Game from './Game'

import { useState } from 'react'

function App() {
    const [gameStarted, setGameStarted] = useState<boolean>(false);

    return (
        <div style={{ textAlign: "center", paddingTop: "5rem" }}>
            <h1 style={{
                position: "fixed",
                top: "0",
                left: "50%",
                transform: "translateX(-50%)",
                margin: 0,
                padding: "1rem 0",
                zIndex: "20", // Over the gradient
            }}>NOMILLION</h1>
            {!gameStarted ? (
                <button onClick={() => setGameStarted(true)}>Iniciar jogo</button>
            ) : (
                <Game />
            )}
        </div>
    );
}

export default App
