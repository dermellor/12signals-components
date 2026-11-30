import * as react_jsx_runtime from 'react/jsx-runtime';
import * as React from 'react';

type TabNavItem = {
    value: string;
    label: string;
    description?: string;
    badge?: React.ReactNode;
};
type TabNavProps = {
    items: TabNavItem[];
    value: string;
    onValueChange?: (value: string) => void;
    ariaLabel?: string;
    className?: string;
    style?: React.CSSProperties;
};
/**
 * Unterstrich-Navigation für Hierarchie-Wechsel.
 *
 * Zweck: Navigation zwischen Seiten oder Unterbereichen eines Elements
 * ("Wo lande ich"), z. B. Ansichten einer Detailseite oder Bereiche
 * eines Panels. Rendert selbst keinen Content — die App entscheidet,
 * was unter dem Nav erscheint. Geeignet für viele oder lange Einträge
 * (Overflow-Scroll mit Fade-Indikatoren) und Zähler-Badges.
 *
 * Abgrenzung:
 * - Segmentierung seitenfüllenden Contents (Feed, Board, Liste, optional
 *   mit "Alle"-Eintrag, Pillen-Optik) → SegmentedControl.
 * - An- und abwählbare Kriterien-Filter eines Datensatzes → FilterBar.
 */
declare function TabNav({ items, value, onValueChange, ariaLabel, className, style }: TabNavProps): react_jsx_runtime.JSX.Element;

export { TabNav, type TabNavItem };
