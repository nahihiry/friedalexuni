// Name.ts
// Shared contract so that different name representations are interchangeable.

export interface Name {
    // @methodtype get-method
    getParts(): readonly string[];

    // @methodtype get-method
    getFull(): string;

    // @methodtype get-method
    getGiven(): string | undefined;

    // @methodtype get-method
    getFamily(): string | undefined;

    // ── Immutability helpers (return NEW instances) ──────────────────────────────

    // @methodtype factory-method
    withParts(parts: readonly string[]): Name;

    // @methodtype factory-method
    withGiven(given: string): Name;

    // @methodtype factory-method
    withFamily(family: string): Name;

    // @methodtype predicate
    equals(other: Name): boolean;

    // @methodtype compare-method
    compare(other: Name, locale?: string): number;
}

/**
 * Small shared utilities for implementations.
 */
export namespace NameUtil {
    // @methodtype helper
    export function normalizeWhitespace(s: string): string {
        return s.replace(/\s+/g, " ").trim();
    }

    // @methodtype helper
    export function normalizeParts(parts: readonly string[]): string[] {
        return parts
            .map(p => normalizeWhitespace(p))
            .filter(p => p.length > 0);
    }

    // @methodtype helper
    export function partsToFull(parts: readonly string[]): string {
        return normalizeWhitespace(parts.join(" "));
    }

    // @methodtype helper
    export function splitFullToParts(full: string): string[] {
        const norm = normalizeWhitespace(full);
        return norm.length ? norm.split(" ") : [];
    }
}
