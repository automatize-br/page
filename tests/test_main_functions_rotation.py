"""Run with python3 tests/test_main_functions_rotation.py (dev preview running)."""
import asyncio
from playwright.async_api import async_playwright, expect


async def check_rotation():
    async with async_playwright() as playwright:
        browser = await playwright.chromium.launch(headless=True)
        page = await browser.new_page()
        await page.clock.install()
        await page.clock.pause_at(await page.evaluate("Date.now()"))
        await page.goto("http://localhost:8080", wait_until="domcontentloaded")
        tabs = page.locator('#principais-funcoes [role="tab"]')
        await tabs.first.wait_for()

        async def selected():
            return await page.locator('#principais-funcoes [aria-selected="true"]').get_attribute("data-tab")

        # Exactly four seconds per tab, including the last-to-first loop.
        await tabs.nth(1).click()
        await expect(tabs.nth(1)).to_have_attribute("aria-selected", "true")
        await tabs.first.click()
        await expect(tabs.first).to_have_attribute("aria-selected", "true")
        order = ["shopee", "automaticas", "copiador", "cupons", "analise", "enquetes", "shopee"]
        for current, following in zip(order, order[1:]):
            assert await selected() == current
            await page.clock.run_for(3999)
            assert await selected() == current, "Changed before four seconds"
            await page.clock.run_for(1)
            await expect(page.locator(f'[data-tab="{following}"]')).to_have_attribute("aria-selected", "true")

        # A manual choice starts a fresh four-second interval.
        await page.clock.run_for(2000)
        await tabs.nth(3).click()
        assert await selected() == "cupons"
        await page.clock.run_for(3999)
        assert await selected() == "cupons"
        await page.clock.run_for(1)
        await expect(page.locator('[data-tab="analise"]')).to_have_attribute("aria-selected", "true")
        await browser.close()
        print("Passed: four-second rotation, full loop and manual selection.")


if __name__ == "__main__":
    asyncio.run(check_rotation())