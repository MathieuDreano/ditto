import { createContext, useContext } from 'react';
import type { DittoController } from './useDitto';

export const DittoContext = createContext<DittoController | null>(null);

/** Element (inside the themed root) where popovers and dialogs are rendered. */
export const PortalContext = createContext<HTMLElement | null>(null);

export function useDittoContext(): DittoController {
  const controller = useContext(DittoContext);
  if (!controller)
    throw new Error('Ditto components must be rendered inside <DittoProvider> or <DittoTable>.');
  return controller;
}
