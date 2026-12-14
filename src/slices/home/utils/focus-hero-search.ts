// SPDX-License-Identifier: LicenseRef-Blockscout

// SPDX-License-Identifier: LicenseRef-Blockscout

/** Like tjrscan `data-go="focus"`: scroll to hero and focus the visible search field. */
export function focusHeroSearch() {
  const hero = document.getElementById('hero-search');
  if (!hero) {
    return;
  }

  hero.scrollIntoView({ block: 'center', behavior: 'smooth' });

  window.setTimeout(() => {
    const desktopSlot = hero.querySelector<HTMLElement>('[data-hero-search-slot="desktop"]');
    const mobileSlot = hero.querySelector<HTMLElement>('[data-hero-search-slot="mobile"]');

    const desktopVisible = Boolean(desktopSlot && desktopSlot.getClientRects().length > 0);
    if (desktopVisible && desktopSlot) {
      const input = desktopSlot.querySelector<HTMLInputElement>('input');
      if (input) {
        input.focus({ preventScroll: true });
        input.dispatchEvent(new FocusEvent('focus', { bubbles: true }));
      }
      return;
    }

    const mobileVisible = Boolean(mobileSlot && mobileSlot.getClientRects().length > 0);
    if (mobileVisible && mobileSlot) {
      const overlay = mobileSlot.querySelector<HTMLElement>('[aria-label="Search"]');
      if (overlay) {
        overlay.click();
        return;
      }
      mobileSlot.querySelector<HTMLElement>('input, button')?.click();
    }
  }, 320);
}
