import type { SVGProps } from 'react';

type IconProps = SVGProps<SVGSVGElement> & { size?: number };

function make(paths: string[], name: string) {
  const Icon = ({ size = 16, ...props }: IconProps) => (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      {paths.map((d) => (
        <path key={d} d={d} />
      ))}
    </svg>
  );
  Icon.displayName = name;
  return Icon;
}

export const ChevronRight = make(['M6 4l4 4-4 4'], 'ChevronRight');
export const ChevronDown = make(['M4 6l4 4 4-4'], 'ChevronDown');
export const ChevronUp = make(['M4 10l4-4 4 4'], 'ChevronUp');
export const Close = make(['M4 4l8 8', 'M12 4l-8 8'], 'Close');
export const Search = make(['M7 12A5 5 0 1 0 7 2a5 5 0 0 0 0 10z', 'M10.5 10.5L14 14'], 'Search');
export const Fields = make(
  ['M2 3h12', 'M2 8h12', 'M2 13h12', 'M5 1.5v3', 'M10 6.5v3', 'M7 11.5v3'],
  'Fields',
);
export const Inspector = make(
  ['M2 2.5h12v11H2z', 'M10 2.5v11', 'M11.5 5h1', 'M11.5 7h1'],
  'Inspector',
);
export const Undo = make(['M5 3L2 6l3 3', 'M2 6h8a4 4 0 0 1 0 8H7'], 'Undo');
export const Redo = make(['M11 3l3 3-3 3', 'M14 6H6a4 4 0 0 0 0 8h3'], 'Redo');
export const Download = make(['M8 2v8', 'M4.5 6.5L8 10l3.5-3.5', 'M2.5 13.5h11'], 'Download');
export const More = make(['M3.5 8h.01', 'M8 8h.01', 'M12.5 8h.01'], 'More');
export const ArrowUp = make(['M8 13V3', 'M4 7l4-4 4 4'], 'ArrowUp');
export const ArrowDown = make(['M8 3v10', 'M4 9l4 4 4-4'], 'ArrowDown');
export const Filter = make(['M2 3h12L9.5 8.5V13l-3 1.5V8.5z'], 'Filter');
export const Group = make(['M2 3h5', 'M2 3v10', 'M4.5 6.5h9', 'M4.5 10h9', 'M4.5 13.5h9'], 'Group');
export const Split = make(
  ['M3 3h4', 'M3 8h10', 'M3 13h10', 'M9 3h4', 'M5 5v1', 'M11 5v1'],
  'Split',
);
export const Pin = make(['M6 2h4', 'M7 2v4l-2.5 3h7L9 6V2', 'M8 9v5'], 'Pin');
export const Eye = make(
  [
    'M1.5 8S4 3.5 8 3.5 14.5 8 14.5 8 12 12.5 8 12.5 1.5 8 1.5 8z',
    'M8 10a2 2 0 1 0 0-4 2 2 0 0 0 0 4z',
  ],
  'Eye',
);
export const EyeOff = make(
  [
    'M2 2l12 12',
    'M6.5 3.8A6.7 6.7 0 0 1 8 3.5C12 3.5 14.5 8 14.5 8a12 12 0 0 1-1.9 2.5',
    'M10.7 11.6A6 6 0 0 1 8 12.5C4 12.5 1.5 8 1.5 8a11.5 11.5 0 0 1 2.7-3.1',
  ],
  'EyeOff',
);
export const Plus = make(['M8 3v10', 'M3 8h10'], 'Plus');
export const Minus = make(['M3 8h10'], 'Minus');
export const Copy = make(['M5.5 5.5h8v8h-8z', 'M10.5 5.5v-3h-8v8h3'], 'Copy');
export const Command = make(
  [
    'M6 6h4v4H6z',
    'M6 6V4.5A1.5 1.5 0 1 0 4.5 6H6',
    'M10 6V4.5A1.5 1.5 0 1 1 11.5 6H10',
    'M6 10v1.5A1.5 1.5 0 1 1 4.5 10H6',
    'M10 10v1.5a1.5 1.5 0 1 0 1.5-1.5H10',
  ],
  'Command',
);
export const Expand = make(
  ['M2.5 6V2.5H6', 'M13.5 6V2.5H10', 'M2.5 10v3.5H6', 'M13.5 10v3.5H10'],
  'Expand',
);
export const Collapse = make(
  ['M6 2.5V6H2.5', 'M10 2.5V6h3.5', 'M6 13.5V10H2.5', 'M10 13.5V10h3.5'],
  'Collapse',
);
export const Compare = make(['M5.5 2v12', 'M10.5 2v12', 'M2 5h3.5', 'M10.5 11H14'], 'Compare');
export const Reset = make(['M2.5 8a5.5 5.5 0 1 0 1.7-4', 'M2.5 2.5v3h3'], 'Reset');
export const Check = make(['M3 8.5l3 3 7-7'], 'Check');
export const Grip = make(
  ['M6 4h.01', 'M10 4h.01', 'M6 8h.01', 'M10 8h.01', 'M6 12h.01', 'M10 12h.01'],
  'Grip',
);
export const Sun = make(
  [
    'M8 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6z',
    'M8 1v1.5',
    'M8 13.5V15',
    'M1 8h1.5',
    'M13.5 8H15',
    'M3 3l1 1',
    'M12 12l1 1',
    'M3 13l1-1',
    'M12 4l1-1',
  ],
  'Sun',
);
export const Moon = make(['M13.5 9.5A6 6 0 1 1 6.5 2.5a4.5 4.5 0 0 0 7 7z'], 'Moon');
