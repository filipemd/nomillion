import { useState, useEffect} from 'react'

import { Names } from "./data/names";
import Loading from "./Loading"
import Question from './Question';
import { saveBestScore } from './data/bestScore';

import styles from "./styles/Game.module.css"

type GameProps = {
    round_amount?: number,
    time_per_round?: number,
}

export default function Game({ round_amount=10, time_per_round=15 }: GameProps) {
    const [names, setNames] = useState<Names | null>(null);
    const [loading, setLoading] = useState(true);

    const [score, setScore] = useState<number>(0);
    const [rules, setRules] = useState<[string, string][]>([]);

    const [finished, setFinished] = useState(false);
    const [countdown, setCountdown] = useState<number>(time_per_round);

    const [bestScore, setBestScore] = useState<number>(0);

    useEffect(() => {
        // Will use the 3000 most common names as the rules.
        Names.fromURL(`${import.meta.env.BASE_URL}names.txt`, 3000)
            .then((loaded) => {
                setNames(loaded);
                const first = loaded.getRule();
                if (first) setRules([first]);
            })
            .finally(() => setLoading(false));
    }, []);
    useEffect(() => {
        if (loading) return;
        setCountdown(time_per_round);
        const id = setInterval(() => {
            setCountdown((prev) => Math.max(0, prev - 1));
        }, 1000);

        return () => clearInterval(id);
    }, [loading])
    useEffect(() => {
        if (countdown===0) handleAnswer(0);
    }, [countdown])

    if (loading) return <Loading />;
    if (!names || rules.length === 0) return null;

    function handleAnswer(points: number): void {
        window.scrollTo({
            top: document.documentElement.scrollHeight,
            behavior: "smooth",
        });

        if (!names || finished) return;

        setCountdown(time_per_round);
        const nextScore = score+points;
        setScore(nextScore);
        setBestScore(saveBestScore(nextScore));

        if (rules.length >= round_amount) {
            setFinished(true);
            return;
        }

        const next = names.getRule();
        if (next) {
            setRules((prev) => [...prev, next]);
        } else {
            setFinished(true);
        }
    }

    function restartGame(): void {
        if (names==null) return;

        setScore(0);
        setRules([names.getRule()])
        setFinished(false);
        setCountdown(time_per_round);
    }

    return (
        <>
        <div className={styles.gradient}></div>
        <div className={styles.hud}>
        <p>
        <span>Pontuação: {score}  </span>
        <span>Round {rules.length}/{round_amount}  </span>
        {!finished && <span>{countdown}s</span>}
        </p>
        </div>
        <div style={{
            textAlign:"center"
        }}>
            {rules.map((rule, i) => (
                <Question
                    key={i}
                    rule={rule}
                    handleAnswer={handleAnswer}
                    names={names}
                    active={i === rules.length - 1 && !finished}
                />
            ))}
            {finished && (
                <>
                <h1>
                    Jogo terminado com {score} pontos.<br/>
                    Pontuação máxima: {bestScore} pontos.
                </h1>
                <button onClick={restartGame}>Jogar de novo</button>
                </>
            )}
        </div>
        </>
    );
}
