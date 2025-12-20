import asyncio
from playwright import async_api
from playwright.async_api import expect

async def run_test():
    pw = None
    browser = None
    context = None
    
    try:
        # Start a Playwright session in asynchronous mode
        pw = await async_api.async_playwright().start()
        
        # Launch a Chromium browser in headless mode with custom arguments
        browser = await pw.chromium.launch(
            headless=True,
            args=[
                "--window-size=1280,720",         # Set the browser window size
                "--disable-dev-shm-usage",        # Avoid using /dev/shm which can cause issues in containers
                "--ipc=host",                     # Use host-level IPC for better stability
                "--single-process"                # Run the browser in a single process mode
            ],
        )
        
        # Create a new browser context (like an incognito window)
        context = await browser.new_context()
        context.set_default_timeout(5000)
        
        # Open a new page in the browser context
        page = await context.new_page()
        
        # Navigate to your target URL and wait until the network request is committed
        await page.goto("http://localhost:5173", wait_until="commit", timeout=10000)
        
        # Wait for the main page to reach DOMContentLoaded state (optional for stability)
        try:
            await page.wait_for_load_state("domcontentloaded", timeout=3000)
        except async_api.Error:
            pass
        
        # Iterate through all iframes and wait for them to load as well
        for frame in page.frames:
            try:
                await frame.wait_for_load_state("domcontentloaded", timeout=3000)
            except async_api.Error:
                pass
        
        # Interact with the page elements to simulate user flow
        # -> Navigate to registration page by clicking the 'Registrarme' link.
        frame = context.pages[-1]
        # Click on 'Registrarme' link to go to registration page
        elem = frame.locator('xpath=html/body/div[2]/footer/div/div/div[3]/ul/li[2]/a').nth(0)
        await page.wait_for_timeout(3000); await elem.click(timeout=5000)
        

        # -> Input valid username, email, password, and confirm password in the registration form.
        frame = context.pages[-1]
        # Input valid username in the username field
        elem = frame.locator('xpath=html/body/div[2]/div/section/form/div/input').nth(0)
        await page.wait_for_timeout(3000); await elem.fill('testuser')
        

        frame = context.pages[-1]
        # Input valid email in the email field
        elem = frame.locator('xpath=html/body/div[2]/div/section/form/div[2]/input').nth(0)
        await page.wait_for_timeout(3000); await elem.fill('testuser@example.com')
        

        frame = context.pages[-1]
        # Input valid password in the password field
        elem = frame.locator('xpath=html/body/div[2]/div/section/form/div[3]/input').nth(0)
        await page.wait_for_timeout(3000); await elem.fill('TestPassword123!')
        

        frame = context.pages[-1]
        # Input matching password confirmation in the confirm password field
        elem = frame.locator('xpath=html/body/div[2]/div/section/form/div[4]/input').nth(0)
        await page.wait_for_timeout(3000); await elem.fill('TestPassword123!')
        

        # -> Click the 'Crear cuenta' button to submit the registration form.
        frame = context.pages[-1]
        # Click the 'Crear cuenta' button to submit the registration form
        elem = frame.locator('xpath=html/body/div[2]/div/section/form/button').nth(0)
        await page.wait_for_timeout(3000); await elem.click(timeout=5000)
        

        # -> Check for specific validation error messages near form fields or try submitting the form with a different email to rule out duplicate account issues.
        frame = context.pages[-1]
        # Change email to a different one to rule out duplicate email issue
        elem = frame.locator('xpath=html/body/div[2]/div/section/form/div[2]/input').nth(0)
        await page.wait_for_timeout(3000); await elem.fill('testuser2@example.com')
        

        frame = context.pages[-1]
        # Click 'Crear cuenta' button to resubmit the registration form with new email
        elem = frame.locator('xpath=html/body/div[2]/div/section/form/button').nth(0)
        await page.wait_for_timeout(3000); await elem.click(timeout=5000)
        

        # -> Test form validation by inputting invalid data (e.g., mismatched passwords) to verify client-side validation messages appear.
        frame = context.pages[-1]
        # Input mismatched password confirmation to test client-side validation
        elem = frame.locator('xpath=html/body/div[2]/div/section/form/div[4]/input').nth(0)
        await page.wait_for_timeout(3000); await elem.fill('Mismatch123!')
        

        frame = context.pages[-1]
        # Click 'Crear cuenta' button to submit form with mismatched passwords
        elem = frame.locator('xpath=html/body/div[2]/div/section/form/button').nth(0)
        await page.wait_for_timeout(3000); await elem.click(timeout=5000)
        

        # -> Test form validation by submitting the form with empty required fields to verify validation messages appear.
        frame = context.pages[-1]
        # Clear username field to test empty required field validation
        elem = frame.locator('xpath=html/body/div[2]/div/section/form/div/input').nth(0)
        await page.wait_for_timeout(3000); await elem.fill('')
        

        frame = context.pages[-1]
        # Clear email field to test empty required field validation
        elem = frame.locator('xpath=html/body/div[2]/div/section/form/div[2]/input').nth(0)
        await page.wait_for_timeout(3000); await elem.fill('')
        

        frame = context.pages[-1]
        # Clear password field to test empty required field validation
        elem = frame.locator('xpath=html/body/div[2]/div/section/form/div[3]/input').nth(0)
        await page.wait_for_timeout(3000); await elem.fill('')
        

        frame = context.pages[-1]
        # Clear confirm password field to test empty required field validation
        elem = frame.locator('xpath=html/body/div[2]/div/section/form/div[4]/input').nth(0)
        await page.wait_for_timeout(3000); await elem.fill('')
        

        frame = context.pages[-1]
        # Click 'Crear cuenta' button to submit form with empty required fields
        elem = frame.locator('xpath=html/body/div[2]/div/section/form/button').nth(0)
        await page.wait_for_timeout(3000); await elem.click(timeout=5000)
        

        # --> Assertions to verify final state
        frame = context.pages[-1]
        try:
            await expect(frame.locator('text=Account successfully created! Welcome!').first).to_be_visible(timeout=1000)
        except AssertionError:
            raise AssertionError("Test failed: User registration flow did not complete successfully. The account creation confirmation message was not found, indicating failure in form validation or account creation steps.")
        await asyncio.sleep(5)
    
    finally:
        if context:
            await context.close()
        if browser:
            await browser.close()
        if pw:
            await pw.stop()
            
asyncio.run(run_test())
    