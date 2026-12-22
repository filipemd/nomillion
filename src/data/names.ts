export class Names {
    private readonly names: string[];
    private readonly rankByName: Map<string, number>;

    // The function for giving the hint of the name will use this amount of most
    // common names for it
    //private readonly possibleGuessesAmount: number;

    private constructor(names: string[], rankByName: Map<string, number>, _possibleGuessesAmount: number) {
        this.names = names;
        this.rankByName = rankByName;
        //this.possibleGuessesAmount = possibleGuessesAmount;
    }

    static async fromURL(url: string | URL, possibleGuessesAmount: number): Promise<Names> {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error(`Failed to fetch names (${response.status} ${response.statusText})`);
        }

        const text = await response.text();
        return Names.fromText(text, possibleGuessesAmount);
    }

    static fromText(text: string, possibleGuessesAmount: number): Names {
        const names: string[] = [];
        const rankByName = new Map<string, number>();

        let rank = 0;
        for (const rawLine of text.split(/\r?\n/)) {
            const name = rawLine.trim();
            if (!name || rankByName.has(name)) {
                continue;
            }

            if (rank < possibleGuessesAmount) {
                names.push(name);
            }
            rankByName.set(name, rank);
            rank++;
        }

        return new Names(names, rankByName, possibleGuessesAmount);
    }

    getRank(name: string): number | undefined {
        return this.rankByName.get(name);
    }

    has(name: string): boolean {
        return this.rankByName.has(name);
    }

    getAll(): readonly string[] {
        return this.names;
    }

    random(): string {
        const index = Math.floor(Math.random() * this.names.length);
        return this.names[index];
    }

    // Start and end of the name
    getRule(): [string, string] {
        const name=this.random();
        // Both equal to one if length is smaller or equal to four
        const [start_length, end_length]=name.length<=4 ? [1, 1] :[
            Math.floor(Math.random() * 2) + 1, // rand(1, 2)
            Math.floor(Math.random() * 2) + 1, // rand(1, 2)
        ]; 

        return [name.slice(0, start_length), name.slice(-end_length)]
    }
}

// export var names = await Names.fromURL("/names.txt", 1000);