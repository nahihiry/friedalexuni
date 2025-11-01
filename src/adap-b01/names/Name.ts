export const DEFAULT_DELIMITER: string = '.';
export const ESCAPE_CHARACTER = '\\';

export class Name {

    private delimiter: string = DEFAULT_DELIMITER;
    private components: string[] = [];


    constructor(other: string[], delimiter?: string) {
        if (!Array.isArray(other)) {
            throw new Error("other must be an array of masked name components");
        }
        if (delimiter !== undefined) {
            this.setDelimiter(delimiter);
        }
        this.components = other.slice();
    }

    public getDelimiter(): string {
        return this.delimiter;
    }

    public setDelimiter(d: string): void {
        if (typeof d !== "string" || d.length !== 1) {
            throw new Error("Delimiter must be a single character string");
        }
        if (d === ESCAPE_CHARACTER) {
            throw new Error("Delimiter must not be the escape character");
        }
        this.delimiter = d;
    }

    private unescapeComponent(masked: string): string {
        const esc = ESCAPE_CHARACTER;
        const delim = this.delimiter;
        let out = "";
        for (let i = 0; i < masked.length; i++) {
            const ch = masked[i];
            if (ch === esc) {
                const next = masked[i + 1];
                if (next === esc || next === delim) {
                    out += next;
                    i++; // skip next
                } else {
                    out += ch;
                }
            } else {
                out += ch;
            }
        }
        return out;
    }

    private escapeComponent(raw: string): string {
        const esc = ESCAPE_CHARACTER;
        const delim = this.delimiter;
        let masked = "";
        for (let i = 0; i < raw.length; i++) {
            const ch = raw[i];
            if (ch === esc || ch === delim) {
                masked += esc + ch;
            } else {
                masked += ch;
            }
        }
        return masked;
    }

    public asString(delimiter: string = this.delimiter): string {
        if (typeof delimiter !== "string" || delimiter.length !== 1) {
            throw new Error("Provided delimiter must be a single character string");
        }
        const parts = this.components.map((c) => this.unescapeComponent(c));
        return parts.join(delimiter);
    }

    public getComponent(i: number): string {
        this.assertIndexInRange(i);
        return this.components[i];
    }

    public setComponent(i: number, c: string): void {
        this.assertIndexInRange(i);
        this.assertIsString(c);
        this.components[i] = c;
    }

    public getNoComponents(): number {
        return this.components.length;
    }

    public insert(i: number, c: string): void {
        if (i < 0 || i > this.components.length) {
            throw new Error("Index out of bounds for insert");
        }
        this.assertIsString(c);
        this.components.splice(i, 0, c);
    }

    public append(c: string): void {
        this.assertIsString(c);
        this.components.push(c);
    }

    public remove(i: number): void {
        this.assertIndexInRange(i);
        this.components.splice(i, 1);
    }

    private assertIndexInRange(i: number): void {
        if (!Number.isInteger(i)) {
            throw new Error("Index must be an integer");
        }
        if (i < 0 || i >= this.components.length) {
            throw new Error("Index out of bounds");
        }
    }

    private assertIsString(c: any): void {
        if (typeof c !== "string") {
            throw new Error("Component must be a string");
        }
    }
}
