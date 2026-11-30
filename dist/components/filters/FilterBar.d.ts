import * as react_jsx_runtime from 'react/jsx-runtime';
import { NamedFilter, FieldConfig, FilterFieldType } from './types.js';
import { FilterBarLabels } from './labels.js';

type SystemBadge = {
    id: string;
    label: string;
    active: boolean;
    onToggle: () => void;
};
type Props = {
    filters: NamedFilter[];
    onChange: (next: NamedFilter[]) => void;
    fieldConfigs: FieldConfig[];
    defaultType?: FilterFieldType;
    systemBadges?: SystemBadge[];
    /** Override any subset of the default English labels. */
    labels?: Partial<FilterBarLabels>;
    /** Section aria-label. Defaults to "Filters". */
    sectionAriaLabel?: string;
};
/**
 * Kriterien-Filterleiste: an-/abwählbare Filter-Tags plus freie
 * Kriterien-Filter (Editor).
 *
 * Zweck: Einschränken einer Datensatz-Liste nach Kriterien (Kategorie 3
 * der Tab-Taxonomie), z. B. die Filterzeile auf der Ads-Seite. System-
 * Badges decken fertige Toggle-Filter ab, der Editor freie Kriterien.
 *
 * Abgrenzung: Segmentierung seitenfüllenden Contents (Kategorie 1, z. B.
 * Feed-/Board-Segmente, optional "Alle") → SegmentedControl. Navigation
 * zwischen Bereichen (Kategorie 2) → TabNav.
 */
declare function FilterBar({ filters, onChange, fieldConfigs, defaultType, systemBadges, labels: labelsProp, sectionAriaLabel, }: Props): react_jsx_runtime.JSX.Element;

export { FilterBar, type SystemBadge };
