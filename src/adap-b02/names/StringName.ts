// StringName.ts
import { Name, NameUtil } from "./Name";

/**
 * Represents a name as a single normalized string (e.g., "Ada Lovelace").
 * Immutable: all "withX" methods return new instances.
 */
export class StringName implements Name {
    private readonly fullStr: string;

    // @methodtype factory-method
    constructor(full: string) {
        this.fullStr = NameUtil.normalizeWhitespace(full);
    }

    // @methodtype get-method
    getParts(): readonly string[] {
        return Object.freeze(NameUtil.splitFullToParts(this.fullStr));
    }

    // @methodtype get-method
    getFull(): string {
        return this.fullStr;
    }

    // @methodtype get-method
    getGiven(): string | undefined {
        const parts = NameUtil.splitFullToParts(this.fullStr);
        return parts[0];
    }

    // @methodtype get-method
    getFamily(): string | undefined {
        const parts = NameUtil.splitFullToParts(this.fullStr);
        return parts.length ? parts[parts.length - 1] : undefined;
    }

    // @methodtype factory-method
    withParts(parts: readonly string[]): Name {
        return new StringName(NameUtil.partsToFull(parts));
    }

    // @methodtype factory-method
    withGiven(given: string): Name {
        const parts = NameUtil.splitFullToParts(this.fullStr);
        const g = NameUtil.normalizeWhitespace(given);
        if (parts.length === 0) return new StringName(g);

        parts[0] = g;
        return new StringName(NameUtil.partsToFull(parts));
    }

    // @methodtype factory-method
    withFamily(family: string): Name {
        const parts = NameUtil.splitFullToParts(this.fullStr);
        const f = NameUtil.normalizeWhitespace(family);
        if (parts.length === 0) return new StringName(f);

        parts[parts.length - 1] = f;
        return new StringName(NameUtil.partsToFull(parts));
    }

    // @methodtype predicate
    equals(other: Name): boolean {
        return this.getFull().localeCompare(other.getFull(), undefined, { sensitivity: "base" }) === 0;
    }

    // @methodtype compare-method
    compare(other: Name, locale?: string): number {
        return this.getFull().localeCompare(other.getFull(), locale ?? undefined, {
            sensitivity: "base",
            numeric: true,
        });
    }
}

export default StringName;
