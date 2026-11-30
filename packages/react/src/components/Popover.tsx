import { useContext, useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { PortalContext } from '../context';
import { cx } from '../utils';

export interface PopoverProps {
  anchor: DOMRect;
  onClose: () => void;
  children: ReactNode;
  className?: string;
  /** Align the popover with the left (default) or right edge of the anchor. */
  align?: 'start' | 'end';
  label?: string;
}

const MARGIN = 8;

/** A floating panel positioned next to an anchor rectangle, closed on Escape or outside click. */
export function Popover({
  anchor,
  onClose,
  children,
  className,
  align = 'start',
  label,
}: PopoverProps) {
  const container = useContext(PortalContext);
  const ref = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState<{ top: number; left: number } | null>(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;
  const anchorRef = useRef(anchor);
  anchorRef.current = anchor;

  useLayoutEffect(() => {
    const element = ref.current;
    if (!element) return;
    const { width, height } = element.getBoundingClientRect();
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    let left = align === 'end' ? anchor.right - width : anchor.left;
    left = Math.max(MARGIN, Math.min(left, vw - width - MARGIN));
    let top = anchor.bottom + 4;
    if (top + height > vh - MARGIN && anchor.top - height - 4 > MARGIN)
      top = anchor.top - height - 4;
    top = Math.max(MARGIN, Math.min(top, vh - height - MARGIN));
    setPosition({ top, left });
  }, [anchor, align]);

  useLayoutEffect(() => {
    const element = ref.current;
    const previous = document.activeElement as HTMLElement | null;
    const focusable = element?.querySelector<HTMLElement>(
      '[data-autofocus], input, button, [tabindex]',
    );
    focusable?.focus({ preventScroll: true });
    const onPointer = (event: PointerEvent) => {
      if (!element || element.contains(event.target as Node)) return;
      // a press on the toggle that opened the popover is left to its click handler
      const a = anchorRef.current;
      const onAnchor =
        a.width > 0 &&
        event.clientX >= a.left &&
        event.clientX <= a.right &&
        event.clientY >= a.top &&
        event.clientY <= a.bottom;
      if (!onAnchor) onCloseRef.current();
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.stopPropagation();
        onCloseRef.current();
      }
    };
    document.addEventListener('pointerdown', onPointer, true);
    document.addEventListener('keydown', onKey, true);
    return () => {
      document.removeEventListener('pointerdown', onPointer, true);
      document.removeEventListener('keydown', onKey, true);
      if (previous && document.contains(previous)) previous.focus({ preventScroll: true });
    };
  }, []);

  const content = (
    <div
      ref={ref}
      role="dialog"
      aria-label={label}
      className={cx('dt-popover', className)}
      style={{
        top: position?.top ?? anchor.bottom,
        left: position?.left ?? anchor.left,
        visibility: position ? 'visible' : 'hidden',
      }}
    >
      {children}
    </div>
  );
  return container ? createPortal(content, container) : content;
}
