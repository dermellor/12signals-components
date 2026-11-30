import * as react_jsx_runtime from 'react/jsx-runtime';
import * as React from 'react';

type SegmentedControlRootProps = {
    value?: string;
    defaultValue?: string;
    onValueChange?: (value: string) => void;
    children?: React.ReactNode;
} & React.HTMLAttributes<HTMLDivElement>;
declare function SegmentedControlRoot({ value, defaultValue, onValueChange, children, className, ...rest }: SegmentedControlRootProps): react_jsx_runtime.JSX.Element;
type SegmentedControlListProps = React.HTMLAttributes<HTMLDivElement>;
declare function SegmentedControlList({ children, className, ...rest }: SegmentedControlListProps): react_jsx_runtime.JSX.Element;
type SegmentedControlTriggerProps = {
    value: string;
    children?: React.ReactNode;
} & React.ButtonHTMLAttributes<HTMLButtonElement>;
declare function SegmentedControlTrigger({ value, children, className, ...rest }: SegmentedControlTriggerProps): react_jsx_runtime.JSX.Element;
type SegmentedControlContentProps = {
    value: string;
    children?: React.ReactNode;
} & React.HTMLAttributes<HTMLDivElement>;
declare function SegmentedControlContent({ value, children, className, ...rest }: SegmentedControlContentProps): react_jsx_runtime.JSX.Element | null;
declare const SegmentedControl: typeof SegmentedControlRoot & {
    List: typeof SegmentedControlList;
    Trigger: typeof SegmentedControlTrigger;
    Content: typeof SegmentedControlContent;
};
/** @deprecated Alias für SegmentedControl (Übergangsname, wird entfernt). */
declare const Tabs: typeof SegmentedControlRoot & {
    List: typeof SegmentedControlList;
    Trigger: typeof SegmentedControlTrigger;
    Content: typeof SegmentedControlContent;
};

export { SegmentedControl, Tabs };
