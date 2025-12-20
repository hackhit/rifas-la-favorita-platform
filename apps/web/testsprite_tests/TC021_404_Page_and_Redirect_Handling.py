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
        # -> Navigate to a random non-existing URL to check 404 page.
        await page.goto('http://localhost:5173/nonexistentpage12345', timeout=10000)
        await asyncio.sleep(3)
        

        # -> Verify navigation options back to homepage or other sections on the 404 page.
        frame = context.pages[-1]
        # Click 'Volver al Inicio' link to verify navigation back to homepage
        elem = frame.locator('xpath=html/body/div[2]/div/a').nth(0)
        await page.wait_for_timeout(3000); await elem.click(timeout=5000)
        

        # -> Manually navigate back to the homepage to verify navigation options on the 404 page.
        await page.goto('http://localhost:5173', timeout=10000)
        await asyncio.sleep(3)
        

        # -> Test other navigation options on the 404 page to verify they work correctly without errors.
        await page.goto('http://localhost:5173/nonexistentpage12345', timeout=10000)
        await asyncio.sleep(3)
        

        # -> Test navigation options on the 404 page by clicking the 'Inicio' link in the top menu to verify it navigates back to the homepage without errors.
        frame = context.pages[-1]
        # Click 'Inicio' link in the top menu on the 404 page to verify navigation back to homepage
        elem = frame.locator('xpath=html/body/header/div/nav/a').nth(0)
        await page.wait_for_timeout(3000); await elem.click(timeout=5000)
        

        # -> Test another navigation option on the 404 page, such as 'Nosotros' or 'Sorteos', to verify they navigate correctly without errors.
        await page.goto('http://localhost:5173/nonexistentpage12345', timeout=10000)
        await asyncio.sleep(3)
        

        # -> Click the 'Nosotros' link in the top menu on the 404 page to verify navigation to the 'Nosotros' section without errors.
        frame = context.pages[-1]
        # Click 'Nosotros' link in the top menu on the 404 page
        elem = frame.locator('xpath=html/body/header/div/nav/a[2]').nth(0)
        await page.wait_for_timeout(3000); await elem.click(timeout=5000)
        

        # --> Assertions to verify final state
        frame = context.pages[-1]
        await expect(frame.locator('text=INICIO').first).to_be_visible(timeout=30000)
        await expect(frame.locator('text=NOSOTROS').first).to_be_visible(timeout=30000)
        await expect(frame.locator('text=SORTEOS').first).to_be_visible(timeout=30000)
        await expect(frame.locator('text=RESULTADOS').first).to_be_visible(timeout=30000)
        await expect(frame.locator('text=CONTACTO').first).to_be_visible(timeout=30000)
        await expect(frame.locator('text=¿Necesitas ayuda?').first).to_be_visible(timeout=30000)
        await expect(frame.locator('text=Contáctanos directamente por WhatsApp para soporte inmediato.').first).to_be_visible(timeout=30000)
        await expect(frame.locator('text=CHAT SOPORTE').first).to_be_visible(timeout=30000)
        await expect(frame.locator('text=NUESTRA ESENCIA').first).to_be_visible(timeout=30000)
        await expect(frame.locator('text=NUESTRA HISTORIA').first).to_be_visible(timeout=30000)
        await expect(frame.locator('text=Más que una empresa de sorteos, somos una familia dedicada a cambiar vidas. Desde Socopó para toda Venezuela.').first).to_be_visible(timeout=30000)
        await expect(frame.locator('text=EL COMIENZO DE UN SUEÑO').first).to_be_visible(timeout=30000)
        await expect(frame.locator('text=Rifas La Favorita nació con una misión simple pero poderosa: brindar oportunidades reales y transparentes de ganar premios que transforman vidas. Lo que comenzó como un pequeño emprendimiento local en Socopó, hoy es un referente de seriedad en todo el estado Barinas.').first).to_be_visible(timeout=30000)
        await expect(frame.locator('text=A lo largo de los años, hemos entregado cientos de vehículos, motos y premios en efectivo, siempre con la garantía de pago inmediato que nos caracteriza.').first).to_be_visible(timeout=30000)
        await expect(frame.locator('text=10+').first).to_be_visible(timeout=30000)
        await expect(frame.locator('text=AÑOS DE EXPERIENCIA').first).to_be_visible(timeout=30000)
        await expect(frame.locator('text=100+').first).to_be_visible(timeout=30000)
        await expect(frame.locator('text=GANADORES FELICES').first).to_be_visible(timeout=30000)
        await expect(frame.locator('text="La transparencia no es una opción, es nuestra única forma de trabajar."').first).to_be_visible(timeout=30000)
        await expect(frame.locator('text=— GERENCIA GENERAL').first).to_be_visible(timeout=30000)
        await expect(frame.locator('text=MISIÓN').first).to_be_visible(timeout=30000)
        await expect(frame.locator('text=Ser la plataforma de sorteos más confiable de Venezuela, innovando constantemente para ofrecer las mejores probabilidades y premios del mercado.').first).to_be_visible(timeout=30000)
        await expect(frame.locator('text=VALORES').first).to_be_visible(timeout=30000)
        await expect(frame.locator('text=Honestidad').first).to_be_visible(timeout=30000)
        await expect(frame.locator('text=Responsabilidad').first).to_be_visible(timeout=30000)
        await expect(frame.locator('text=Transparencia').first).to_be_visible(timeout=30000)
        await expect(frame.locator('text=Compromiso Social').first).to_be_visible(timeout=30000)
        await expect(frame.locator('text=¿LISTO PARA SER EL PRÓXIMO GANADOR?').first).to_be_visible(timeout=30000)
        await expect(frame.locator('text=VER SORTEOS DISPONIBLES').first).to_be_visible(timeout=30000)
        await expect(frame.locator('text=RIFAS LA FAVORITA').first).to_be_visible(timeout=30000)
        await expect(frame.locator('text=La empresa de sorteos líder en Barinas. Llevando alegría, confianza y premios reales a nuestra comunidad desde hace más de 10 años.').first).to_be_visible(timeout=30000)
        await expect(frame.locator('text=+58 426-2750225').first).to_be_visible(timeout=30000)
        await expect(frame.locator('text=+58 416-5424374ATENCIÓN INMEDIATA').first).to_be_visible(timeout=30000)
        await expect(frame.locator('text=+58 416-7452305').first).to_be_visible(timeout=30000)
        await expect(frame.locator('text=contacto@lafavoritarifas.com').first).to_be_visible(timeout=30000)
        await expect(frame.locator('text=Socopó, Estado Barinas, Venezuela').first).to_be_visible(timeout=30000)
        await expect(frame.locator('text=Lun - Sáb: 8:00 AM - 6:00 PM').first).to_be_visible(timeout=30000)
        await expect(frame.locator('text=NAVEGACIÓN').first).to_be_visible(timeout=30000)
        await expect(frame.locator('text=Inicio').first).to_be_visible(timeout=30000)
        await expect(frame.locator('text=Sorteos').first).to_be_visible(timeout=30000)
        await expect(frame.locator('text=Resultados').first).to_be_visible(timeout=30000)
        await expect(frame.locator('text=Ganadores').first).to_be_visible(timeout=30000)
        await expect(frame.locator('text=Nosotros').first).to_be_visible(timeout=30000)
        await expect(frame.locator('text=Contacto').first).to_be_visible(timeout=30000)
        await expect(frame.locator('text=MI CUENTA').first).to_be_visible(timeout=30000)
        await expect(frame.locator('text=Iniciar Sesión').first).to_be_visible(timeout=30000)
        await expect(frame.locator('text=Registrarme').first).to_be_visible(timeout=30000)
        await expect(frame.locator('text=Mis Tickets').first).to_be_visible(timeout=30000)
        await expect(frame.locator('text=Mi Perfil').first).to_be_visible(timeout=30000)
        await expect(frame.locator('text=SOPORTE').first).to_be_visible(timeout=30000)
        await expect(frame.locator('text=Centro de Ayuda').first).to_be_visible(timeout=30000)
        await expect(frame.locator('text=Preguntas Frecuentes').first).to_be_visible(timeout=30000)
        await expect(frame.locator('text=Contacto').first).to_be_visible(timeout=30000)
        await expect(frame.locator('text=LEGAL').first).to_be_visible(timeout=30000)
        await expect(frame.locator('text=Términos y Condiciones').first).to_be_visible(timeout=30000)
        await expect(frame.locator('text=Política de Privacidad').first).to_be_visible(timeout=30000)
        await expect(frame.locator('text=Juego Responsable').first).to_be_visible(timeout=30000)
        await expect(frame.locator('text=© 2025 RIFAS LA FAVORITA. TODOS LOS DERECHOS RESERVADOS.').first).to_be_visible(timeout=30000)
        await expect(frame.locator('text=🎮 Juega con responsabilidad. Los sorteos son para mayores de 18 años.Más información sobre juego responsable').first).to_be_visible(timeout=30000)
        await asyncio.sleep(5)
    
    finally:
        if context:
            await context.close()
        if browser:
            await browser.close()
        if pw:
            await pw.stop()
            
asyncio.run(run_test())
    