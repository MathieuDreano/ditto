import '@testing-library/jest-dom/vitest';
import { cleanup } from '@testing-library/react';
import { afterEach } from 'vitest';

afterEach(() => cleanup());

// jsdom has no layout: give every element a size so the virtualizers render rows and columns.
class ResizeObserverStub {
  observe() {}
  unobserve() {}
  disconnect() {}
}
globalThis.ResizeObserver ??= ResizeObserverStub as unknown as typeof ResizeObserver;

Object.defineProperty(HTMLElement.prototype, 'offsetWidth', {
  configurable: true,
  get: () => 1024,
});
Object.defineProperty(HTMLElement.prototype, 'offsetHeight', {
  configurable: true,
  get: () => 768,
});
Object.defineProperty(Element.prototype, 'clientWidth', { configurable: true, get: () => 1024 });
Object.defineProperty(Element.prototype, 'clientHeight', { configurable: true, get: () => 768 });
Element.prototype.getBoundingClientRect = function getBoundingClientRect() {
  return {
    x: 0,
    y: 0,
    top: 0,
    left: 0,
    right: 1024,
    bottom: 768,
    width: 1024,
    height: 768,
    toJSON: () => ({}),
  } as DOMRect;
};
Element.prototype.scrollIntoView ??= function scrollIntoView() {};
HTMLElement.prototype.setPointerCapture ??= function setPointerCapture() {};
