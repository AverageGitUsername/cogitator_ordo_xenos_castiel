import { expect, test } from '@playwright/test';

test('legal footer trigger sits in document flow without overlap or overflow, and modal works on desktop and mobile', async ({ page, viewport }) => {
  await page.addInitScript(() => {
    sessionStorage.setItem('boot_terminal_shown', '1');
  });

  await page.goto('/', { waitUntil: 'domcontentloaded' });
  await expect(page.locator('#tab-bio')).toHaveClass(/\bactive\b/);

  const footer = page.locator('footer.terminal-footer');
  const trigger = page.locator('#legal-credits-btn');
  await expect(footer).toBeVisible();
  await expect(trigger).toBeVisible();
  await expect(trigger).toHaveText('[ © LEGAL // CREDITS ]');

  // Must NOT be position: fixed — must stay in document flow below active tab content
  expect(await trigger.evaluate(el => getComputedStyle(el).position)).not.toBe('fixed');
  expect(await footer.evaluate(el => getComputedStyle(el).position)).not.toBe('fixed');

  // Must sit below the active tab without overlapping its lower cards
  const bioBox = await page.locator('#tab-bio').boundingBox();
  const triggerBox = await trigger.boundingBox();
  expect(triggerBox.y).toBeGreaterThanOrEqual(bioBox.y + bioBox.height - 1);

  // Must align flush with the left content edge of .content-inner
  const innerContentLeft = await page.locator('.content-inner').evaluate(el => {
    const rect = el.getBoundingClientRect();
    const padLeft = parseFloat(getComputedStyle(el).paddingLeft) || 0;
    return rect.left + padLeft;
  });
  expect(Math.abs(triggerBox.x - innerContentLeft)).toBeLessThanOrEqual(2);
  expect(triggerBox.x + triggerBox.width).toBeLessThanOrEqual(viewport.width);

  // No horizontal scroll on document or main.content
  const overflow = await page.evaluate(() => ({
    doc: document.documentElement.scrollWidth - document.documentElement.clientWidth,
    main: document.querySelector('main.content').scrollWidth - document.querySelector('main.content').clientWidth,
  }));
  expect(overflow.doc).toBeLessThanOrEqual(0);
  expect(overflow.main).toBeLessThanOrEqual(0);

  // Open modal by clicking the trigger
  await trigger.scrollIntoViewIfNeeded();
  await trigger.click();

  const modal = page.locator('#legal-modal');
  await expect(modal).toHaveClass(/\bactive\b/);

  // Verify all 3 blocks (RU + EN), external link attributes, and clickable mailto
  await expect(modal).toContainText('01 //');
  await expect(modal).toContainText('Games Workshop Limited');
  await expect(modal).toContainText('02 //');
  await expect(modal).toContainText('Vitalezzz — Claimed by the Void');
  await expect(modal.locator('a[href="https://www.youtube.com/watch?v=prUfBBMUIvQ"]').first()).toBeVisible();
  await expect(modal).toContainText('claimed_by_the_void_loop.mp3');
  await expect(modal).toContainText('Tektur');
  await expect(modal).toContainText('IBM Plex Mono');
  await expect(modal).toContainText('Ponomar');
  await expect(modal).toContainText('Brahms Gotisch Cyr');
  await expect(modal).toContainText('03 //');

  const externalLinks = modal.locator('a[href^="https://"]');
  const extCount = await externalLinks.count();
  expect(extCount).toBeGreaterThanOrEqual(5);
  for (let i = 0; i < extCount; i += 1) {
    await expect(externalLinks.nth(i)).toHaveAttribute('target', '_blank');
    await expect(externalLinks.nth(i)).toHaveAttribute('rel', /noopener/);
    await expect(externalLinks.nth(i)).toHaveAttribute('rel', /noreferrer/);
  }

  const mailLink = modal.locator('a[href="mailto:ashleyhbridgerb@gmail.com"]');
  await expect(mailLink).toBeVisible();
  await expect(mailLink).toHaveText('ashleyhbridgerb@gmail.com');

  // Verify modal fits viewport without horizontal overflow and scrolls internally on short screens
  await page.setViewportSize({ width: viewport.width, height: 520 });
  const modalMetrics = await modal.evaluate(el => {
    const box = el.querySelector('.legal-modal-box');
    const body = el.querySelector('.legal-modal-body');
    body.scrollTop = 120;
    return {
      boxRight: box.getBoundingClientRect().right,
      vw: window.innerWidth,
      boxScrollX: box.scrollWidth - box.clientWidth,
      bodyScrollable: body.scrollHeight > body.clientHeight,
      bodyScrollTop: body.scrollTop,
    };
  });
  expect(modalMetrics.boxRight).toBeLessThanOrEqual(modalMetrics.vw + 1);
  expect(modalMetrics.boxScrollX).toBeLessThanOrEqual(0);
  expect(modalMetrics.bodyScrollable).toBe(true);
  expect(modalMetrics.bodyScrollTop).toBeGreaterThan(0);

  // Restore original viewport height
  await page.setViewportSize(viewport);

  // Close 1: [X] ЗАКРЫТЬ button
  const closeBtn = modal.locator('.modal-close');
  await expect(closeBtn).toContainText('[X] ЗАКРЫТЬ');
  await closeBtn.click();
  await expect(modal).not.toHaveClass(/\bactive\b/);

  // Close 2: Escape key
  await trigger.click();
  await expect(modal).toHaveClass(/\bactive\b/);
  await page.keyboard.press('Escape');
  await expect(modal).not.toHaveClass(/\bactive\b/);

  // Close 3: Backdrop click
  await trigger.click();
  await expect(modal).toHaveClass(/\bactive\b/);
  await modal.click({ position: { x: 4, y: 4 } });
  await expect(modal).not.toHaveClass(/\bactive\b/);
});
