import * as react_jsx_runtime from 'react/jsx-runtime';
import * as React from 'react';

/**
 * Kompakte Leiste für Ansichten ohne Desktop-Sidebar — der Standardfall
 * ist der mobile Header (z. B. unter `md`): Brand links, `actions` für
 * Kontext-Aktionen, und ein `NavigationToggle` (Hamburger) als `leading`
 * mit `leadingPosition="right"`, das die app-seitig aufgeklappte
 * `Navigation` unter der Leiste ein-/ausblendet (Muster der
 * 12signals-App: keine TabNav-Zeile für die Hauptnavigation auf mobil).
 * Optik auf `--sidebar-*`-Tokens, d. h. dunkles Brand-Logo (`inverted`)
 * verwenden.
 */
type NavigationBarProps = {
    title?: React.ReactNode;
    subtitle?: React.ReactNode;
    brand?: React.ReactNode;
    brandAccessory?: React.ReactNode;
    leading?: React.ReactNode;
    actions?: React.ReactNode;
    leadingPosition?: "left" | "right";
} & React.HTMLAttributes<HTMLElement>;
declare function NavigationBar({ title, subtitle, brand, brandAccessory, leading, actions, leadingPosition, className, ...rest }: NavigationBarProps): react_jsx_runtime.JSX.Element;

export { NavigationBar };
