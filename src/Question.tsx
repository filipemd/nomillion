import { useEffect, useRef, useState } from "react";
import { Names } from "./data/names";

function removeDiacritics(str: string): string {
  return str
    .normalize('NFD') // Decomposes combined graphemes into base characters + combining marks
    .replace(/[\u0300-\u036f]/g, ''); // Removes the combining diacritical marks
}

type QuestionProps = {
    rule: readonly [string, string],
    handleAnswer: (rank: number) => void,
    names: Names,
    active: boolean,
}

export default function Question({rule, handleAnswer, names, active=true}: QuestionProps) {
    const [answer, setAnswer] = useState<string>("");
    const [response, setResponse] = useState<string>("");

    const inputRef = useRef<HTMLInputElement | null>(null);
    useEffect(() => {
        if (active) inputRef.current?.focus();
    }, [active]);
    
    useEffect(() => {
        setAnswer("");
        setResponse("");
    }, [rule]);
    
    const [start, end] = rule;

    function handleForm(): void {
        const normalized = removeDiacritics(answer.trim().toLowerCase());

        if (!normalized.startsWith(start) || !normalized.endsWith(end)) {
            setResponse("Nome incorreto!");
            return;
        }

        if (names.has(normalized)) {
            const rank = (names.getRank(normalized) ?? 0);
            const score = Math.ceil(rank*(normalized.length**2)/1000);
            setResponse(`Ganhou ${score} pontos!`);
            handleAnswer(score);
        } else {
            setResponse("Nome inexistente!");
        }
    }

    return (
        <>
        <h1>
            Nome começando com "{start.toUpperCase()}"
            e terminando com "{end.toUpperCase()}"
        </h1>
        <p>{response}</p>
        {active?
        <form action={handleForm}>
            <input 
                ref={inputRef} 
                type="text" 
                name="answer" 
                onChange={(e)=>setAnswer(e.target.value)}
                style={{textTransform: "uppercase"}}
            />
        </form>
        :
        <p style={{textTransform: "uppercase"}}>{answer}</p>}
        </>
    )
}