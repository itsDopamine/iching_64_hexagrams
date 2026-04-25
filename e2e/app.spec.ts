import { test, expect } from '@playwright/test'

test.describe('I Ching 64 Hexagrams App', () => {
  test('should display the home page with all 64 hexagrams', async ({ page }) => {
    await page.goto('/')
    await expect(page.locator('h1')).toContainText('周易64卦解读')
    await expect(page.locator('.card-hover')).toHaveCount(64)
  })

  test('should navigate to hexagram detail page', async ({ page }) => {
    await page.goto('/')
    await page.locator('.card-hover').first().click()
    await expect(page.locator('h2')).toBeVisible()
    await expect(page.locator('text=卦辞')).toBeVisible()
    await expect(page.locator('text=六爻爻辞')).toBeVisible()
    await expect(page.locator('text=现代解读')).toBeVisible()
  })

  test('should navigate back to home from detail page', async ({ page }) => {
    await page.goto('/hexagram/1')
    await page.locator('text=返回卦象列表').click()
    await expect(page).toHaveURL('/')
    await expect(page.locator('.card-hover')).toHaveCount(64)
  })

  test('should filter hexagrams by search', async ({ page }) => {
    await page.goto('/')
    await page.locator('input[placeholder="搜索卦名..."]').fill('乾')
    await expect(page.locator('.card-hover')).toHaveCount(1)
  })
})
