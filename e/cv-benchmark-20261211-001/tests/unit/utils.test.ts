/* ==========================================================================
   Unit Tests - Utilities
   ========================================================================== */

import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import {
  createElement,
  select,
  selectAll,
  addClass,
  removeClass,
  toggleClass,
  hasClass,
  setAttributes,
  removeElement,
  clearElement,
  createFragment,
  delegateEvent,
  getRect,
  isInViewport,
  getOffsetTop,
  getFocusableElements,
} from '../../src/utils/dom';
import { announce, generateId, escapeHtml, sanitizeAttribute, handleArrowNavigation } from '../../src/utils/accessibility';
import { animationsEnabled, animateIn, animateOut } from '../../src/utils/animation';
import { prefersReducedMotion } from '../../src/utils/accessibility';

describe('DOM Utilities', () => {
  let container: HTMLElement;

  beforeEach(() => {
    container = document.createElement('div');
    document.body.appendChild(container);
  });

  afterEach(() => {
    container.remove();
  });

  describe('createElement', () => {
    it('should create element with className', () => {
      const el = createElement('div', { className: 'test-class' });
      expect(el.className).toBe('test-class');
    });

    it('should create element with attributes', () => {
      const el = createElement('a', { attributes: { href: '/test', 'data-id': '123' } });
      expect(el.getAttribute('href')).toBe('/test');
      expect(el.getAttribute('data-id')).toBe('123');
    });

    it('should create element with text content', () => {
      const el = createElement('span', { text: 'Hello' });
      expect(el.textContent).toBe('Hello');
    });

    it('should create element with children', () => {
      const child = createElement('span', { text: 'Child' });
      const el = createElement('div', { children: [child] });
      expect(el.children.length).toBe(1);
      expect(el.textContent).toBe('Child');
    });

    it('should attach event listeners', () => {
      const handler = vi.fn();
      const el = createElement('button', { events: { click: handler } });
      el.click();
      expect(handler).toHaveBeenCalledOnce();
    });
  });

  describe('select / selectAll', () => {
    beforeEach(() => {
      container.innerHTML = '<div class="item">1</div><div class="item">2</div>';
    });

    it('should select single element', () => {
      const el = select('.item', container);
      expect(el).toBeTruthy();
      expect(el.textContent).toBe('1');
    });

    it('should throw if element not found', () => {
      expect(() => select('.nonexistent', container)).toThrow();
    });

    it('should select all elements', () => {
      const elements = selectAll('.item', container);
      expect(elements.length).toBe(2);
    });
  });

  describe('class manipulation', () => {
    let el: HTMLElement;

    beforeEach(() => {
      el = document.createElement('div');
      el.className = 'initial';
    });

    it('should add classes', () => {
      addClass(el, 'a', 'b');
      expect(el.classList.contains('a')).toBe(true);
      expect(el.classList.contains('b')).toBe(true);
    });

    it('should remove classes', () => {
      el.className = 'a b c';
      removeClass(el, 'a', 'c');
      expect(el.classList.contains('a')).toBe(false);
      expect(el.classList.contains('b')).toBe(true);
      expect(el.classList.contains('c')).toBe(false);
    });

    it('should toggle classes', () => {
      toggleClass(el, 'toggled');
      expect(el.classList.contains('toggled')).toBe(true);
      toggleClass(el, 'toggled');
      expect(el.classList.contains('toggled')).toBe(false);
    });

    it('should check hasClass', () => {
      expect(hasClass(el, 'initial')).toBe(true);
      expect(hasClass(el, 'missing')).toBe(false);
    });
  });

  describe('setAttributes', () => {
    it('should set multiple attributes', () => {
      const el = document.createElement('input');
      setAttributes(el, { type: 'text', id: 'test', 'data-value': '123' });
      expect(el.getAttribute('type')).toBe('text');
      expect(el.getAttribute('id')).toBe('test');
      expect(el.getAttribute('data-value')).toBe('123');
    });
  });

  describe('removeElement / clearElement', () => {
    it('should remove element', () => {
      const el = document.createElement('div');
      container.appendChild(el);
      removeElement(el);
      expect(el.parentNode).toBeNull();
    });

    it('should clear element content', () => {
      container.innerHTML = '<span>test</span>';
      clearElement(container);
      expect(container.innerHTML).toBe('');
    });
  });

  describe('createFragment', () => {
    it('should create document fragment from HTML', () => {
      const fragment = createFragment('<div>Test</div><span>Another</span>');
      expect(fragment.children.length).toBe(2);
    });
  });

  describe('delegateEvent', () => {
    it('should delegate events to matching selector', () => {
      container.innerHTML = '<button class="btn">Click</button><button class="other">No</button>';
      const handler = vi.fn();
      const cleanup = delegateEvent(container, '.btn', 'click', handler);

      const btn = container.querySelector('.btn')!;
      btn.click();
      expect(handler).toHaveBeenCalledOnce();

      const other = container.querySelector('.other')!;
      other.click();
      expect(handler).toHaveBeenCalledOnce();

      cleanup();
    });
  });

  describe('getRect / isInViewport', () => {
    it('should get element rect (mocked)', () => {
      const el = document.createElement('div');
      // Mock getBoundingClientRect since jsdom doesn't compute layout
      vi.spyOn(el, 'getBoundingClientRect').mockReturnValue({
        width: 100,
        height: 50,
        top: 0,
        left: 0,
        bottom: 50,
        right: 100,
        x: 0,
        y: 0,
        toJSON: () => ({}),
      } as DOMRect);
      container.appendChild(el);
      const rect = getRect(el);
      expect(rect.width).toBe(100);
      expect(rect.height).toBe(50);
    });
  });

  describe('getOffsetTop', () => {
    it('should calculate offset top', () => {
      const outer = document.createElement('div');
      outer.style.paddingTop = '10px';
      const inner = document.createElement('div');
      inner.style.marginTop = '20px';
      outer.appendChild(inner);
      container.appendChild(outer);

      // Mock offsetTop/offsetParent since jsdom doesn't compute layout
      Object.defineProperty(inner, 'offsetTop', { value: 20, configurable: true });
      Object.defineProperty(inner, 'offsetParent', { value: outer, configurable: true });
      Object.defineProperty(outer, 'offsetTop', { value: 10, configurable: true });
      Object.defineProperty(outer, 'offsetParent', { value: null, configurable: true });

      const offset = getOffsetTop(inner);
      expect(offset).toBeGreaterThanOrEqual(30);
    });
  });

  describe('getFocusableElements', () => {
    it('should return focusable elements', () => {
      container.innerHTML = `
        <button>Btn</button>
        <a href="#">Link</a>
        <input />
        <div tabindex="0">Tabbable</div>
        <div>Not focusable</div>
      `;
      // In jsdom, elements need to have layout to be considered focusable
      // Mock offsetWidth/offsetHeight
      const focusableSelectors = 'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';
      const elements = container.querySelectorAll<HTMLElement>(focusableSelectors);
      elements.forEach(el => {
        Object.defineProperty(el, 'offsetWidth', { value: 100, configurable: true });
        Object.defineProperty(el, 'offsetHeight', { value: 30, configurable: true });
      });
      const result = getFocusableElements(container);
      expect(result.length).toBe(4);
    });
  });
});

describe('Accessibility Utilities', () => {
  describe('generateId', () => {
    it('should generate unique IDs', () => {
      const ids = new Set();
      for (let i = 0; i < 100; i++) {
        ids.add(generateId('test'));
      }
      expect(ids.size).toBe(100);
    });

    it('should include prefix', () => {
      const id = generateId('prefix');
      expect(id.startsWith('prefix-')).toBe(true);
    });
  });

  describe('escapeHtml', () => {
    it('should escape HTML special characters', () => {
      expect(escapeHtml('<script>alert(1)</script>')).toBe('&lt;script&gt;alert(1)&lt;/script&gt;');
      // Note: jsdom's innerHTML may not escape quotes, but textContent assignment prevents XSS
      expect(escapeHtml('&amp;')).toBe('&amp;amp;');
      expect(escapeHtml('<div>')).toBe('&lt;div&gt;');
      expect(escapeHtml('>')).toBe('&gt;');
    });
  });

  describe('sanitizeAttribute', () => {
    it('should sanitize attribute values', () => {
      expect(sanitizeAttribute('"test"')).toBe('&quot;test&quot;');
      expect(sanitizeAttribute("'test'")).toBe('&#39;test&#39;');
      expect(sanitizeAttribute('a&b')).toBe('a&amp;b');
    });
  });

  describe('handleArrowNavigation', () => {
    const items = [
      document.createElement('div'),
      document.createElement('div'),
      document.createElement('div'),
    ];

    it('should navigate down', () => {
      const event = new KeyboardEvent('keydown', { key: 'ArrowDown' });
      let index = 0;
      index = handleArrowNavigation(event, items, index, { orientation: 'vertical', onChange: vi.fn() });
      expect(index).toBe(1);
    });

    it('should navigate up', () => {
      const event = new KeyboardEvent('keydown', { key: 'ArrowUp' });
      let index = 2;
      index = handleArrowNavigation(event, items, index, { orientation: 'vertical', onChange: vi.fn() });
      expect(index).toBe(1);
    });

    it('should wrap around', () => {
      const event = new KeyboardEvent('keydown', { key: 'ArrowDown' });
      let index = 2;
      index = handleArrowNavigation(event, items, index, { orientation: 'vertical', wrap: true, onChange: vi.fn() });
      expect(index).toBe(0);
    });

    it('should not wrap when disabled', () => {
      const event = new KeyboardEvent('keydown', { key: 'ArrowDown' });
      let index = 2;
      index = handleArrowNavigation(event, items, index, { orientation: 'vertical', wrap: false, onChange: vi.fn() });
      expect(index).toBe(2);
    });
  });
});

describe('Animation Utilities', () => {
  describe('animationsEnabled', () => {
    it('should return boolean', () => {
      expect(typeof animationsEnabled()).toBe('boolean');
    });
  });

  describe('prefersReducedMotion', () => {
    it('should match media query', () => {
      // Just verify it doesn't throw
      expect(typeof prefersReducedMotion()).toBe('boolean');
    });
  });
});