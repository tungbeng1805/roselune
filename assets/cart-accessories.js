import { CartLinesUpdateEvent } from '@shopify/events';
import { fetchConfig } from '@theme/utilities';
import { sectionRenderer } from '@theme/section-renderer';

let pending = false;

document.addEventListener('change', async (event) => {
  const input = event.target;
  if (!(input instanceof HTMLInputElement) || !input.matches('[data-accessory-id]')) return;

  const drawer = input.closest('cart-items-component[data-drawer]');
  const group = input.closest('.cart-accessories');
  const id = input.dataset.accessoryId;
  const key = input.dataset.lineKey;
  // Keep the last confirmed state until the drawer receives Shopify's HTML.
  input.checked = Boolean(key);
  if (!drawer || !group || pending || drawer.classList.contains('cart-items-disabled')) return;

  pending = true;
  drawer.inert = true;
  drawer.setAttribute('aria-busy', 'true');
  const alert = group.querySelector('[role="alert"]');
  alert.textContent = '';
  const update = CartLinesUpdateEvent.createPromise();
  input.dispatchEvent(new CartLinesUpdateEvent({
    action: key ? 'remove' : 'add',
    context: 'cart',
    lines: key ? [{ id: key, quantity: 0 }] : [{ merchandiseId: id, quantity: 1 }],
    promise: update.promise,
  }));

  try {
    const sections = new Set([drawer.dataset.sectionId]);
    document.querySelectorAll('cart-items-component[data-section-id]').forEach((item) => {
      sections.add(item.dataset.sectionId);
    });
    const body = JSON.stringify({
      ...(key ? { id: key, quantity: 0 } : { items: [{ id, quantity: 1 }] }),
      sections: [...sections].join(','),
      sections_url: window.location.pathname,
    });
    const url = key ? Theme.routes.cart_change_url : Theme.routes.cart_add_url;
    const response = await fetch(url, fetchConfig('json', { body }));
    const result = await response.json();
    if (!response.ok || result.errors || result.status >= 400) {
      alert.textContent = result.description || result.message || group.dataset.error;
      throw new Error(alert.textContent);
    }

    // Add returns only the added lines. Change already returns the whole cart.
    const cart = key ? result : await drawer.fetchCartData().catch(() => null);
    const html = result.sections ?? {};
    const sectionId = drawer.dataset.sectionId;
    if (!html[sectionId]) {
      html[sectionId] = await sectionRenderer.getSectionHTML(sectionId, false).catch(() => null);
    }
    const count = cart?.item_count ?? Number(
      new DOMParser().parseFromString(html[sectionId] ?? '', 'text/html').querySelector('[ref="cartItemCount"]')?.textContent
    );
    update.resolve({
      cart: cart ? CartLinesUpdateEvent.createCartFromAjaxResponse(cart) : undefined,
      detail: { source: 'cart-accessories', items: cart?.items, itemCount: count, sections: html },
    });
    await new Promise((resolve) => requestAnimationFrame(resolve));
  } catch (error) {
    alert.textContent ||= group.dataset.error;
    update.reject(error);
  } finally {
    pending = false;
    drawer.inert = false;
    drawer.removeAttribute('aria-busy');
    if (document.activeElement === document.body) {
      drawer.querySelector(`[data-accessory-id="${id}"]`)?.focus({ preventScroll: true });
    }
  }
});
