
# TestSprite AI Testing Report(MCP)

---

## 1️⃣ Document Metadata
- **Project Name:** web
- **Date:** 2025-12-19
- **Prepared by:** TestSprite AI Team

---

## 2️⃣ Requirement Validation Summary

#### Test TC001
- **Test Name:** Homepage Featured Raffles Display
- **Test Code:** [TC001_Homepage_Featured_Raffles_Display.py](./TC001_Homepage_Featured_Raffles_Display.py)
- **Test Visualization and Result:** https://www.testsprite.com/dashboard/mcp/tests/b7df10f9-f5b6-44b8-95b8-4165dc2d6cc5/2865b7ce-c489-45a6-99d7-da73f81b2e43
- **Status:** ✅ Passed
- **Analysis / Findings:** {{TODO:AI_ANALYSIS}}.
---

#### Test TC002
- **Test Name:** Raffle Details Display
- **Test Code:** [TC002_Raffle_Details_Display.py](./TC002_Raffle_Details_Display.py)
- **Test Visualization and Result:** https://www.testsprite.com/dashboard/mcp/tests/b7df10f9-f5b6-44b8-95b8-4165dc2d6cc5/9bcb4349-af7e-4550-b5d9-5ca512469f13
- **Status:** ✅ Passed
- **Analysis / Findings:** {{TODO:AI_ANALYSIS}}.
---

#### Test TC003
- **Test Name:** User Registration with Email and Password
- **Test Code:** [TC003_User_Registration_with_Email_and_Password.py](./TC003_User_Registration_with_Email_and_Password.py)
- **Test Error:** Tested user registration flow with email and password. The form accepts empty required fields without validation feedback and shows a generic error message on valid submissions, preventing successful account creation. Client-side validation is inconsistent. Reporting these issues for improvement.
Browser Console Logs:
[ERROR] Accessing element.ref was removed in React 19. ref is now a regular prop. It will be removed from the JSX Element type in a future release. (at http://localhost:5173/node_modules/.vite/deps/chunk-L67IFW26.js?v=e9ce212a:159:104)
[ERROR] Accessing element.ref was removed in React 19. ref is now a regular prop. It will be removed from the JSX Element type in a future release. (at http://localhost:5173/node_modules/.vite/deps/chunk-L67IFW26.js?v=e9ce212a:159:104)
[WARNING] InstagramService: Using MOCK data (No token provided or Mock mode enabled) (at http://localhost:5173/src/services/instagramService.ts:53:14)
[ERROR] ApiError: Request timeout
    at request (http://localhost:5173/src/lib/api.ts:105:15)
    at async Object.onSubmit (http://localhost:5173/src/routes/registro.tsx?tsr-split=component:48:11)
    at async FormApi._handleSubmit (http://localhost:5173/node_modules/.vite/deps/@tanstack_react-form.js?v=f7de33e3:1699:9) (at http://localhost:5173/src/routes/registro.tsx?tsr-split=component:58:18)
[ERROR] ApiError: Request timeout
    at request (http://localhost:5173/src/lib/api.ts:105:15)
    at async Object.onSubmit (http://localhost:5173/src/routes/registro.tsx?tsr-split=component:48:11)
    at async FormApi._handleSubmit (http://localhost:5173/node_modules/.vite/deps/@tanstack_react-form.js?v=f7de33e3:1699:9) (at http://localhost:5173/src/routes/registro.tsx?tsr-split=component:58:18)
[ERROR] Failed to load resource: net::ERR_EMPTY_RESPONSE (at https://analytics.google.com/g/collect?v=2&tid=G-70L533PN0F&gtm=45je5ca1v9231854523za200zd9231854523&_p=1766195205062&em=tv.1~ec.e3&_gaz=1&gcs=G1--&gcd=13l3l3R3l5l1&npa=0&dma=0&cid=1361053533.1766195142&ecid=1158848086&ul=en-us%40posix&sr=1280x1100&uaa=x64&uab=64&uafvl=Chromium%3B134.0.6998.35%7CNot%253AA-Brand%3B24.0.0.0%7CHeadlessChrome%3B134.0.6998.35&uamb=0&uam=&uap=Windows&uapv=10.0&uaw=0&are=1&frm=0&pscdl=noapi&ec_mode=a&_eu=AEEAAAQ&_s=6&tag_exp=103116026~103200004~104527906~104528501~104573694~104684208~104684211~105391252~115583767~115938466~115938469~116184927~116184929~116251938~116251940~116682876&sid=1766195141&sct=1&seg=1&dl=http%3A%2F%2Flocalhost%2Fregistro&dr=http%3A%2F%2Flocalhost%3A5173%2Fregistro&dt=Rifas%20La%20Favorita%20%7C%20Sorteos%20y%20Premios%20de%20Barinas%20para%20el%20Mundo&_tu=QA&en=form_submit&ep.debug_mode=true&ep.form_id=&ep.form_name=&ep.form_destination=http%3A%2F%2Flocalhost%3A5173%2Fregistro&epn.form_length=5&_et=44660&tfd=85285:0:0)
[ERROR] A tree hydrated but some attributes of the server rendered HTML didn't match the client properties. This won't be patched up. This can happen if a SSR-ed Client Component used:

- A server/client branch `if (typeof window !== 'undefined')`.
- Variable input such as `Date.now()` or `Math.random()` which changes each time it's called.
- Date formatting in a user's locale which doesn't match the server.
- External changing data without sending a snapshot of it along with the HTML.
- Invalid HTML tag nesting.

It can also happen if the client has a browser extension installed which messes with the HTML before React loaded.

%s%s https://react.dev/link/hydration-mismatch 

  ...
    <SafeFragment>
      <SafeFragment fallback={null}>
        <SafeFragment getResetKey={function getResetKey} errorComponent={function ErrorComponent} ...>
          <SafeFragment fallback={function fallback}>
            <MatchInnerImpl matchId="/registro/...">
              <Lazy>
                <SplitComponent>
                  <div className="flex flex-...">
                    <div className="flex-1 max...">
                      <section className="bg-[#0a0a0...">
                        <h1>
                        <form onSubmit={function t3} className="space-y-4">
                          <div className="space-y-2">
                            <label>
                            <APIField name="username">
                              <Field name="username" form={{options:{...}, ...}}>
                                <input
                                  name="username"
                                  value=""
                                  onBlur={function}
                                  onChange={function onChange}
                                  className="w-full bg-white/5 border border-white/10 rounded p-2 text-white"
-                                 style={{}}
                                >
                          <div className="space-y-2">
                            <label>
                            <APIField name="email">
                              <Field name="email" form={{options:{...}, ...}}>
                                <input
                                  name="email"
                                  value=""
                                  onBlur={function}
                                  onChange={function onChange}
                                  type="email"
                                  className="w-full bg-white/5 border border-white/10 rounded p-2 text-white"
-                                 style={{}}
                                >
                          <div className="space-y-2">
                            <label>
                            <APIField name="password">
                              <Field name="password" form={{options:{...}, ...}}>
                                <input
                                  name="password"
                                  value=""
                                  onBlur={function}
                                  onChange={function onChange}
                                  type="password"
                                  className="w-full bg-white/5 border border-white/10 rounded p-2 text-white"
-                                 style={{}}
                                >
                          <div className="space-y-2">
                            <label>
                            <APIField name="confirmPas...">
                              <Field name="confirmPas..." form={{options:{...}, ...}}>
                                <input
                                  name="confirmPassword"
                                  value=""
                                  onBlur={function}
                                  onChange={function onChange}
                                  type="password"
                                  className="w-full bg-white/5 border border-white/10 rounded p-2 text-white"
-                                 style={{}}
                                >
                          ...
                        ...
                    ...
 (at http://localhost:5173/node_modules/.vite/deps/react-dom_client.js?v=8fef54d2:4072:20)
- **Test Visualization and Result:** https://www.testsprite.com/dashboard/mcp/tests/b7df10f9-f5b6-44b8-95b8-4165dc2d6cc5/44a39ee4-44d4-42ca-98d4-52916f78c6bf
- **Status:** ❌ Failed
- **Analysis / Findings:** {{TODO:AI_ANALYSIS}}.
---

#### Test TC004
- **Test Name:** User Login with Correct Credentials
- **Test Code:** [TC004_User_Login_with_Correct_Credentials.py](./TC004_User_Login_with_Correct_Credentials.py)
- **Test Error:** Login attempt with valid credentials failed due to connection error message displayed on the login page. No JWT token was issued and session was not established. Task stopped as login was not successful.
Browser Console Logs:
[ERROR] Accessing element.ref was removed in React 19. ref is now a regular prop. It will be removed from the JSX Element type in a future release. (at http://localhost:5173/node_modules/.vite/deps/chunk-L67IFW26.js?v=e9ce212a:159:104)
[ERROR] Accessing element.ref was removed in React 19. ref is now a regular prop. It will be removed from the JSX Element type in a future release. (at http://localhost:5173/node_modules/.vite/deps/chunk-L67IFW26.js?v=e9ce212a:159:104)
[WARNING] InstagramService: Using MOCK data (No token provided or Mock mode enabled) (at http://localhost:5173/src/services/instagramService.ts:53:14)
[ERROR] Failed to load resource: the server responded with a status of 522 () (at https://cms.lafavoritarifas.com/api/auth/local:0:0)
- **Test Visualization and Result:** https://www.testsprite.com/dashboard/mcp/tests/b7df10f9-f5b6-44b8-95b8-4165dc2d6cc5/09cd8960-1db3-4b4a-a1f4-f1b94274f60a
- **Status:** ❌ Failed
- **Analysis / Findings:** {{TODO:AI_ANALYSIS}}.
---

#### Test TC005
- **Test Name:** User Login with Invalid Credentials
- **Test Code:** [TC005_User_Login_with_Invalid_Credentials.py](./TC005_User_Login_with_Invalid_Credentials.py)
- **Test Error:** Login attempt with invalid email and password did not show the expected error message for incorrect credentials. Instead, a connection error message was displayed. This indicates the system does not properly handle or display error messages for invalid login attempts. Task is considered failed.
Browser Console Logs:
[ERROR] Accessing element.ref was removed in React 19. ref is now a regular prop. It will be removed from the JSX Element type in a future release. (at http://localhost:5173/node_modules/.vite/deps/chunk-L67IFW26.js?v=e9ce212a:159:104)
[ERROR] Accessing element.ref was removed in React 19. ref is now a regular prop. It will be removed from the JSX Element type in a future release. (at http://localhost:5173/node_modules/.vite/deps/chunk-L67IFW26.js?v=e9ce212a:159:104)
[WARNING] InstagramService: Using MOCK data (No token provided or Mock mode enabled) (at http://localhost:5173/src/services/instagramService.ts:53:14)
[ERROR] Failed to load resource: the server responded with a status of 522 () (at https://cms.lafavoritarifas.com/api/auth/local:0:0)
- **Test Visualization and Result:** https://www.testsprite.com/dashboard/mcp/tests/b7df10f9-f5b6-44b8-95b8-4165dc2d6cc5/06699990-995b-4ca7-bb19-803bb1bd2c32
- **Status:** ❌ Failed
- **Analysis / Findings:** {{TODO:AI_ANALYSIS}}.
---

#### Test TC006
- **Test Name:** Secure Login with CSRF and Token Handling
- **Test Code:** [TC006_Secure_Login_with_CSRF_and_Token_Handling.py](./TC006_Secure_Login_with_CSRF_and_Token_Handling.py)
- **Test Visualization and Result:** https://www.testsprite.com/dashboard/mcp/tests/b7df10f9-f5b6-44b8-95b8-4165dc2d6cc5/56912528-a28d-4663-b161-5a28a3d996e2
- **Status:** ✅ Passed
- **Analysis / Findings:** {{TODO:AI_ANALYSIS}}.
---

#### Test TC007
- **Test Name:** Streamlined Checkout - Ticket Selection and Payment Upload
- **Test Code:** [TC007_Streamlined_Checkout___Ticket_Selection_and_Payment_Upload.py](./TC007_Streamlined_Checkout___Ticket_Selection_and_Payment_Upload.py)
- **Test Error:** The checkout flow test cannot proceed because the 'Comprar Ticket' button does not navigate to the raffle checkout page. This is a critical issue preventing further testing. Please fix the navigation issue to continue.
Browser Console Logs:
[ERROR] Accessing element.ref was removed in React 19. ref is now a regular prop. It will be removed from the JSX Element type in a future release. (at http://localhost:5173/node_modules/.vite/deps/chunk-L67IFW26.js?v=e9ce212a:159:104)
[ERROR] Accessing element.ref was removed in React 19. ref is now a regular prop. It will be removed from the JSX Element type in a future release. (at http://localhost:5173/node_modules/.vite/deps/chunk-L67IFW26.js?v=e9ce212a:159:104)
[WARNING] InstagramService: Using MOCK data (No token provided or Mock mode enabled) (at http://localhost:5173/src/services/instagramService.ts:53:14)
[ERROR] Accessing element.ref was removed in React 19. ref is now a regular prop. It will be removed from the JSX Element type in a future release. (at http://localhost:5173/node_modules/.vite/deps/chunk-L67IFW26.js?v=e9ce212a:159:104)
[ERROR] Accessing element.ref was removed in React 19. ref is now a regular prop. It will be removed from the JSX Element type in a future release. (at http://localhost:5173/node_modules/.vite/deps/chunk-L67IFW26.js?v=e9ce212a:159:104)
[WARNING] InstagramService: Using MOCK data (No token provided or Mock mode enabled) (at http://localhost:5173/src/services/instagramService.ts:53:14)
[ERROR] Accessing element.ref was removed in React 19. ref is now a regular prop. It will be removed from the JSX Element type in a future release. (at http://localhost:5173/node_modules/.vite/deps/chunk-L67IFW26.js?v=e9ce212a:159:104)
[ERROR] Accessing element.ref was removed in React 19. ref is now a regular prop. It will be removed from the JSX Element type in a future release. (at http://localhost:5173/node_modules/.vite/deps/chunk-L67IFW26.js?v=e9ce212a:159:104)
[WARNING] InstagramService: Using MOCK data (No token provided or Mock mode enabled) (at http://localhost:5173/src/services/instagramService.ts:53:14)
[ERROR] Failed to load resource: net::ERR_EMPTY_RESPONSE (at http://localhost:5173/logo-new.jpg:0:0)
[ERROR] Accessing element.ref was removed in React 19. ref is now a regular prop. It will be removed from the JSX Element type in a future release. (at http://localhost:5173/node_modules/.vite/deps/chunk-L67IFW26.js?v=e9ce212a:159:104)
[ERROR] Accessing element.ref was removed in React 19. ref is now a regular prop. It will be removed from the JSX Element type in a future release. (at http://localhost:5173/node_modules/.vite/deps/chunk-L67IFW26.js?v=e9ce212a:159:104)
[WARNING] InstagramService: Using MOCK data (No token provided or Mock mode enabled) (at http://localhost:5173/src/services/instagramService.ts:53:14)
[ERROR] Accessing element.ref was removed in React 19. ref is now a regular prop. It will be removed from the JSX Element type in a future release. (at http://localhost:5173/node_modules/.vite/deps/chunk-L67IFW26.js?v=e9ce212a:159:104)
[ERROR] Accessing element.ref was removed in React 19. ref is now a regular prop. It will be removed from the JSX Element type in a future release. (at http://localhost:5173/node_modules/.vite/deps/chunk-L67IFW26.js?v=e9ce212a:159:104)
[WARNING] InstagramService: Using MOCK data (No token provided or Mock mode enabled) (at http://localhost:5173/src/services/instagramService.ts:53:14)
[ERROR] Accessing element.ref was removed in React 19. ref is now a regular prop. It will be removed from the JSX Element type in a future release. (at http://localhost:5173/node_modules/.vite/deps/chunk-L67IFW26.js?v=e9ce212a:159:104)
[ERROR] Accessing element.ref was removed in React 19. ref is now a regular prop. It will be removed from the JSX Element type in a future release. (at http://localhost:5173/node_modules/.vite/deps/chunk-L67IFW26.js?v=e9ce212a:159:104)
[WARNING] InstagramService: Using MOCK data (No token provided or Mock mode enabled) (at http://localhost:5173/src/services/instagramService.ts:53:14)
[ERROR] Accessing element.ref was removed in React 19. ref is now a regular prop. It will be removed from the JSX Element type in a future release. (at http://localhost:5173/node_modules/.vite/deps/chunk-L67IFW26.js?v=e9ce212a:159:104)
- **Test Visualization and Result:** https://www.testsprite.com/dashboard/mcp/tests/b7df10f9-f5b6-44b8-95b8-4165dc2d6cc5/01fa3989-981e-45b0-a67d-5c4e857dec27
- **Status:** ❌ Failed
- **Analysis / Findings:** {{TODO:AI_ANALYSIS}}.
---

#### Test TC008
- **Test Name:** Checkout Payment Confirmation Validation - Invalid Upload
- **Test Code:** [TC008_Checkout_Payment_Confirmation_Validation___Invalid_Upload.py](./TC008_Checkout_Payment_Confirmation_Validation___Invalid_Upload.py)
- **Test Error:** Stopped testing due to navigation issue preventing access to checkout page. Cannot proceed with file upload validation tests.
Browser Console Logs:
[ERROR] Accessing element.ref was removed in React 19. ref is now a regular prop. It will be removed from the JSX Element type in a future release. (at http://localhost:5173/node_modules/.vite/deps/chunk-L67IFW26.js?v=e9ce212a:159:104)
[ERROR] Accessing element.ref was removed in React 19. ref is now a regular prop. It will be removed from the JSX Element type in a future release. (at http://localhost:5173/node_modules/.vite/deps/chunk-L67IFW26.js?v=e9ce212a:159:104)
[WARNING] InstagramService: Using MOCK data (No token provided or Mock mode enabled) (at http://localhost:5173/src/services/instagramService.ts:53:14)
[ERROR] Accessing element.ref was removed in React 19. ref is now a regular prop. It will be removed from the JSX Element type in a future release. (at http://localhost:5173/node_modules/.vite/deps/chunk-L67IFW26.js?v=e9ce212a:159:104)
[ERROR] Accessing element.ref was removed in React 19. ref is now a regular prop. It will be removed from the JSX Element type in a future release. (at http://localhost:5173/node_modules/.vite/deps/chunk-L67IFW26.js?v=e9ce212a:159:104)
[WARNING] InstagramService: Using MOCK data (No token provided or Mock mode enabled) (at http://localhost:5173/src/services/instagramService.ts:53:14)
[ERROR] Accessing element.ref was removed in React 19. ref is now a regular prop. It will be removed from the JSX Element type in a future release. (at http://localhost:5173/node_modules/.vite/deps/chunk-L67IFW26.js?v=e9ce212a:159:104)
[ERROR] Accessing element.ref was removed in React 19. ref is now a regular prop. It will be removed from the JSX Element type in a future release. (at http://localhost:5173/node_modules/.vite/deps/chunk-L67IFW26.js?v=e9ce212a:159:104)
[WARNING] InstagramService: Using MOCK data (No token provided or Mock mode enabled) (at http://localhost:5173/src/services/instagramService.ts:53:14)
[ERROR] Accessing element.ref was removed in React 19. ref is now a regular prop. It will be removed from the JSX Element type in a future release. (at http://localhost:5173/node_modules/.vite/deps/chunk-L67IFW26.js?v=e9ce212a:159:104)
[ERROR] Accessing element.ref was removed in React 19. ref is now a regular prop. It will be removed from the JSX Element type in a future release. (at http://localhost:5173/node_modules/.vite/deps/chunk-L67IFW26.js?v=e9ce212a:159:104)
[WARNING] InstagramService: Using MOCK data (No token provided or Mock mode enabled) (at http://localhost:5173/src/services/instagramService.ts:53:14)
[ERROR] Accessing element.ref was removed in React 19. ref is now a regular prop. It will be removed from the JSX Element type in a future release. (at http://localhost:5173/node_modules/.vite/deps/chunk-L67IFW26.js?v=e9ce212a:159:104)
[ERROR] Accessing element.ref was removed in React 19. ref is now a regular prop. It will be removed from the JSX Element type in a future release. (at http://localhost:5173/node_modules/.vite/deps/chunk-L67IFW26.js?v=e9ce212a:159:104)
[WARNING] InstagramService: Using MOCK data (No token provided or Mock mode enabled) (at http://localhost:5173/src/services/instagramService.ts:53:14)
[ERROR] Accessing element.ref was removed in React 19. ref is now a regular prop. It will be removed from the JSX Element type in a future release. (at http://localhost:5173/node_modules/.vite/deps/chunk-L67IFW26.js?v=e9ce212a:159:104)
[ERROR] Accessing element.ref was removed in React 19. ref is now a regular prop. It will be removed from the JSX Element type in a future release. (at http://localhost:5173/node_modules/.vite/deps/chunk-L67IFW26.js?v=e9ce212a:159:104)
[WARNING] InstagramService: Using MOCK data (No token provided or Mock mode enabled) (at http://localhost:5173/src/services/instagramService.ts:53:14)
[ERROR] Accessing element.ref was removed in React 19. ref is now a regular prop. It will be removed from the JSX Element type in a future release. (at http://localhost:5173/node_modules/.vite/deps/chunk-L67IFW26.js?v=e9ce212a:159:104)
[ERROR] Accessing element.ref was removed in React 19. ref is now a regular prop. It will be removed from the JSX Element type in a future release. (at http://localhost:5173/node_modules/.vite/deps/chunk-L67IFW26.js?v=e9ce212a:159:104)
- **Test Visualization and Result:** https://www.testsprite.com/dashboard/mcp/tests/b7df10f9-f5b6-44b8-95b8-4165dc2d6cc5/b531ce21-7c3a-4450-b2a5-66820df17b75
- **Status:** ❌ Failed
- **Analysis / Findings:** {{TODO:AI_ANALYSIS}}.
---

#### Test TC009
- **Test Name:** Ticket History Access Post Payment
- **Test Code:** [TC009_Ticket_History_Access_Post_Payment.py](./TC009_Ticket_History_Access_Post_Payment.py)
- **Test Error:** Login attempts with completed payment account failed due to connection errors. Unable to verify access to ticket history after payment verification. Task cannot be completed successfully due to login issues.
Browser Console Logs:
[ERROR] Accessing element.ref was removed in React 19. ref is now a regular prop. It will be removed from the JSX Element type in a future release. (at http://localhost:5173/node_modules/.vite/deps/chunk-L67IFW26.js?v=e9ce212a:159:104)
[ERROR] Accessing element.ref was removed in React 19. ref is now a regular prop. It will be removed from the JSX Element type in a future release. (at http://localhost:5173/node_modules/.vite/deps/chunk-L67IFW26.js?v=e9ce212a:159:104)
[WARNING] InstagramService: Using MOCK data (No token provided or Mock mode enabled) (at http://localhost:5173/src/services/instagramService.ts:53:14)
[ERROR] Failed to load resource: net::ERR_EMPTY_RESPONSE (at https://cms.lafavoritarifas.com/api/auth/local:0:0)
[ERROR] Failed to load resource: net::ERR_EMPTY_RESPONSE (at https://cms.lafavoritarifas.com/api/auth/local:0:0)
- **Test Visualization and Result:** https://www.testsprite.com/dashboard/mcp/tests/b7df10f9-f5b6-44b8-95b8-4165dc2d6cc5/a5970b74-368c-4b6c-b141-7a203fe5fd21
- **Status:** ❌ Failed
- **Analysis / Findings:** {{TODO:AI_ANALYSIS}}.
---

#### Test TC010
- **Test Name:** Winner Verification Tool - Valid Input
- **Test Code:** [TC010_Winner_Verification_Tool___Valid_Input.py](./TC010_Winner_Verification_Tool___Valid_Input.py)
- **Test Error:** The website does not provide the input field or page to enter and verify valid ticket or ID numbers. The 'Resultados' page is blank, so the winner verification functionality cannot be tested. Task stopped due to missing feature.
Browser Console Logs:
[ERROR] Accessing element.ref was removed in React 19. ref is now a regular prop. It will be removed from the JSX Element type in a future release. (at http://localhost:5173/node_modules/.vite/deps/chunk-L67IFW26.js?v=e9ce212a:159:104)
[ERROR] Accessing element.ref was removed in React 19. ref is now a regular prop. It will be removed from the JSX Element type in a future release. (at http://localhost:5173/node_modules/.vite/deps/chunk-L67IFW26.js?v=e9ce212a:159:104)
[WARNING] InstagramService: Using MOCK data (No token provided or Mock mode enabled) (at http://localhost:5173/src/services/instagramService.ts:53:14)
[ERROR] Accessing element.ref was removed in React 19. ref is now a regular prop. It will be removed from the JSX Element type in a future release. (at http://localhost:5173/node_modules/.vite/deps/chunk-L67IFW26.js?v=e9ce212a:159:104)
[ERROR] Accessing element.ref was removed in React 19. ref is now a regular prop. It will be removed from the JSX Element type in a future release. (at http://localhost:5173/node_modules/.vite/deps/chunk-L67IFW26.js?v=e9ce212a:159:104)
[WARNING] InstagramService: Using MOCK data (No token provided or Mock mode enabled) (at http://localhost:5173/src/services/instagramService.ts:53:14)
[ERROR] Failed to load resource: net::ERR_EMPTY_RESPONSE (at http://localhost:5173/src/routes/resultados.tsx?tsr-split=component:0:0)
- **Test Visualization and Result:** https://www.testsprite.com/dashboard/mcp/tests/b7df10f9-f5b6-44b8-95b8-4165dc2d6cc5/81aadcbb-c697-4dac-b38c-b2286c165445
- **Status:** ❌ Failed
- **Analysis / Findings:** {{TODO:AI_ANALYSIS}}.
---

#### Test TC011
- **Test Name:** Winner Verification Tool - Invalid Input Handling
- **Test Code:** [TC011_Winner_Verification_Tool___Invalid_Input_Handling.py](./TC011_Winner_Verification_Tool___Invalid_Input_Handling.py)
- **Test Error:** The ticket verification input interface is missing on the website. Neither the 'Nuestros Ganadores' nor the 'Resultados' pages contain an input field or error message area for ticket or ID verification. Therefore, it is not possible to test the tool's handling of incorrect ticket or ID inputs with informative messages. Please implement or fix the ticket verification input interface to enable this testing.
Browser Console Logs:
[ERROR] Accessing element.ref was removed in React 19. ref is now a regular prop. It will be removed from the JSX Element type in a future release. (at http://localhost:5173/node_modules/.vite/deps/chunk-L67IFW26.js?v=e9ce212a:159:104)
[ERROR] Accessing element.ref was removed in React 19. ref is now a regular prop. It will be removed from the JSX Element type in a future release. (at http://localhost:5173/node_modules/.vite/deps/chunk-L67IFW26.js?v=e9ce212a:159:104)
[WARNING] InstagramService: Using MOCK data (No token provided or Mock mode enabled) (at http://localhost:5173/src/services/instagramService.ts:53:14)
[ERROR] Accessing element.ref was removed in React 19. ref is now a regular prop. It will be removed from the JSX Element type in a future release. (at http://localhost:5173/node_modules/.vite/deps/chunk-L67IFW26.js?v=e9ce212a:159:104)
[ERROR] Accessing element.ref was removed in React 19. ref is now a regular prop. It will be removed from the JSX Element type in a future release. (at http://localhost:5173/node_modules/.vite/deps/chunk-L67IFW26.js?v=e9ce212a:159:104)
[WARNING] InstagramService: Using MOCK data (No token provided or Mock mode enabled) (at http://localhost:5173/src/services/instagramService.ts:53:14)
[ERROR] Failed to load resource: net::ERR_EMPTY_RESPONSE (at http://localhost:5173/src/routes/resultados.tsx?tsr-split=component:0:0)
- **Test Visualization and Result:** https://www.testsprite.com/dashboard/mcp/tests/b7df10f9-f5b6-44b8-95b8-4165dc2d6cc5/116c4c34-bfa8-4281-8c01-955e82b34fc8
- **Status:** ❌ Failed
- **Analysis / Findings:** {{TODO:AI_ANALYSIS}}.
---

#### Test TC012
- **Test Name:** Admin Panel Raffle CRUD Operations
- **Test Code:** [null](./null)
- **Test Error:** Test execution timed out after 15 minutes
- **Test Visualization and Result:** https://www.testsprite.com/dashboard/mcp/tests/b7df10f9-f5b6-44b8-95b8-4165dc2d6cc5/19e742eb-6b72-4873-a57b-1d99a748540c
- **Status:** ❌ Failed
- **Analysis / Findings:** {{TODO:AI_ANALYSIS}}.
---

#### Test TC013
- **Test Name:** Performance Verification - Web Vitals
- **Test Code:** [TC013_Performance_Verification___Web_Vitals.py](./TC013_Performance_Verification___Web_Vitals.py)
- **Test Error:** The website has a critical issue: clicking the 'Comprar Ticket' button leads to a blank error page, preventing further interaction and performance measurement. The Web Vitals audit cannot proceed until this issue is resolved.
Browser Console Logs:
[ERROR] Accessing element.ref was removed in React 19. ref is now a regular prop. It will be removed from the JSX Element type in a future release. (at http://localhost:5173/node_modules/.vite/deps/chunk-L67IFW26.js?v=e9ce212a:159:104)
[ERROR] Accessing element.ref was removed in React 19. ref is now a regular prop. It will be removed from the JSX Element type in a future release. (at http://localhost:5173/node_modules/.vite/deps/chunk-L67IFW26.js?v=e9ce212a:159:104)
[WARNING] InstagramService: Using MOCK data (No token provided or Mock mode enabled) (at http://localhost:5173/src/services/instagramService.ts:53:14)
- **Test Visualization and Result:** https://www.testsprite.com/dashboard/mcp/tests/b7df10f9-f5b6-44b8-95b8-4165dc2d6cc5/0a6e3834-caf6-4938-a2f5-09d8921110a8
- **Status:** ❌ Failed
- **Analysis / Findings:** {{TODO:AI_ANALYSIS}}.
---

#### Test TC014
- **Test Name:** Real-time Ticket Inventory Update Under Load
- **Test Code:** [TC014_Real_time_Ticket_Inventory_Update_Under_Load.py](./TC014_Real_time_Ticket_Inventory_Update_Under_Load.py)
- **Test Visualization and Result:** https://www.testsprite.com/dashboard/mcp/tests/b7df10f9-f5b6-44b8-95b8-4165dc2d6cc5/a5d40b51-864a-41a3-80a6-1675e2f409d3
- **Status:** ✅ Passed
- **Analysis / Findings:** {{TODO:AI_ANALYSIS}}.
---

#### Test TC015
- **Test Name:** Offline Mode Behavior
- **Test Code:** [TC015_Offline_Mode_Behavior.py](./TC015_Offline_Mode_Behavior.py)
- **Test Visualization and Result:** https://www.testsprite.com/dashboard/mcp/tests/b7df10f9-f5b6-44b8-95b8-4165dc2d6cc5/fae64097-e8f8-47c6-bc61-59927b5dd055
- **Status:** ✅ Passed
- **Analysis / Findings:** {{TODO:AI_ANALYSIS}}.
---

#### Test TC016
- **Test Name:** SEO Metadata Dynamic Update
- **Test Code:** [TC016_SEO_Metadata_Dynamic_Update.py](./TC016_SEO_Metadata_Dynamic_Update.py)
- **Test Error:** Task partially completed. Verified dynamic meta tags and OpenGraph tags on the Sorteos page, and verified sitemap.xml includes all public and raffle pages. However, navigation to the Sorteos page from the Contacto page is blocked due to missing or disabled link, preventing schema.org structured data validation. Recommend developer investigation to fix navigation links or routing issues.
Browser Console Logs:
[ERROR] Accessing element.ref was removed in React 19. ref is now a regular prop. It will be removed from the JSX Element type in a future release. (at http://localhost:5173/node_modules/.vite/deps/chunk-L67IFW26.js?v=e9ce212a:159:104)
[ERROR] Accessing element.ref was removed in React 19. ref is now a regular prop. It will be removed from the JSX Element type in a future release. (at http://localhost:5173/node_modules/.vite/deps/chunk-L67IFW26.js?v=e9ce212a:159:104)
[WARNING] InstagramService: Using MOCK data (No token provided or Mock mode enabled) (at http://localhost:5173/src/services/instagramService.ts:53:14)
[ERROR] In HTML, %s cannot be a descendant of <%s>.
This will cause a hydration error.%s <div> p 

  ...
    <Lazy>
      <ContactPage>
        <div className="min-h-scre...">
          <ContactSection>
            <section id="contacto" className="relative p...">
              <div>
              <div className="max-w-7xl ...">
                <div className="space-y-8">
                  <div>
                  <div className="relative b...">
                    <Scrollbar variant="minimal" autoHide={true} autoHideTimeout={1500} style={{height:320}}>
                      <Scrollbars2 autoHide={true} autoHideTimeout={1500} autoHideDuration={200} ...>
                        <div className="" style={{position:"...", ...}} ref={function ref}>
                          <div style={{position:"...", ...}} ref={function ref}>
                            <div className="space-y-4 ...">
                              <div>
                              <div className="flex items...">
                                <div>
                                <div>
                                  <h4>
>                                 <p className="text-gray-300 text-sm">
>                                   <div className="flex flex-col gap-1">
                                  ...
                              ...
                          ...
                ...
          ...
 (at http://localhost:5173/node_modules/.vite/deps/react-dom_client.js?v=8fef54d2:2155:21)
[ERROR] In HTML, %s cannot be a descendant of <%s>.
This will cause a hydration error.%s <div> p 

  ...
    <Lazy>
      <ContactPage>
        <div className="min-h-scre...">
          <ContactSection>
            <section id="contacto" className="relative p...">
              <div>
              <div className="max-w-7xl ...">
                <div className="space-y-8">
                  <div>
                  <div className="relative b...">
                    <Scrollbar variant="minimal" autoHide={true} autoHideTimeout={1500} style={{height:320}}>
                      <Scrollbars2 autoHide={true} autoHideTimeout={1500} autoHideDuration={200} ...>
                        <div className="" style={{position:"...", ...}} ref={function ref}>
                          <div style={{position:"...", ...}} ref={function ref}>
                            <div className="space-y-4 ...">
                              <div>
                              <div className="flex items...">
                                <div>
                                <div>
                                  <h4>
>                                 <p className="text-gray-300 text-sm">
>                                   <div className="flex flex-col gap-1">
                                  ...
                              ...
                          ...
                ...
          ...
 (at http://localhost:5173/node_modules/.vite/deps/react-dom_client.js?v=8fef54d2:2155:21)
- **Test Visualization and Result:** https://www.testsprite.com/dashboard/mcp/tests/b7df10f9-f5b6-44b8-95b8-4165dc2d6cc5/6ab9d1e3-ea5a-4d8b-b690-a197fdddcef4
- **Status:** ❌ Failed
- **Analysis / Findings:** {{TODO:AI_ANALYSIS}}.
---

#### Test TC017
- **Test Name:** Social Media Integration Verification
- **Test Code:** [TC017_Social_Media_Integration_Verification.py](./TC017_Social_Media_Integration_Verification.py)
- **Test Error:** Instagram feed page failed to load, showing a blank error page, so Instagram feed content could not be verified. WhatsApp chat widget is present, interactive, and initiates chat properly on the homepage. Task partially completed with Instagram feed issue reported.
Browser Console Logs:
[ERROR] Accessing element.ref was removed in React 19. ref is now a regular prop. It will be removed from the JSX Element type in a future release. (at http://localhost:5173/node_modules/.vite/deps/chunk-L67IFW26.js?v=e9ce212a:159:104)
[ERROR] Accessing element.ref was removed in React 19. ref is now a regular prop. It will be removed from the JSX Element type in a future release. (at http://localhost:5173/node_modules/.vite/deps/chunk-L67IFW26.js?v=e9ce212a:159:104)
[WARNING] InstagramService: Using MOCK data (No token provided or Mock mode enabled) (at http://localhost:5173/src/services/instagramService.ts:53:14)
[ERROR] Failed to load resource: net::ERR_EMPTY_RESPONSE (at https://analytics.google.com/g/collect?v=2&tid=G-70L533PN0F&gtm=45je5ca1h1v9231854523za20gzb9231832530zd9231832530&_p=1766195215071&_gaz=1&gcs=G1--&gcd=13l3l3R3l5l1&npa=0&dma=0&cid=233489861.1766195216&ecid=45007145&ul=en-us%40posix&sr=1280x1100&uaa=x64&uab=64&uafvl=Chromium%3B134.0.6998.35%7CNot%253AA-Brand%3B24.0.0.0%7CHeadlessChrome%3B134.0.6998.35&uamb=0&uam=&uap=Windows&uapv=10.0&uaw=0&are=1&frm=0&pscdl=noapi&_eu=AEAAAAQ&_s=2&tag_exp=103116026~103200004~104527906~104528501~104684208~104684211~105391252~115583767~115938465~115938468~116184927~116184929~116251938~116251940&sid=1766195216&sct=1&seg=1&dl=http%3A%2F%2Flocalhost%2F&dt=Rifas%20La%20Favorita%20%7C%20Sorteos%20y%20Premios%20de%20Barinas%20para%20el%20Mundo&en=scroll&epn.percent_scrolled=90&_et=65659&tfd=69730:0:0)
[ERROR] Failed to load resource: net::ERR_EMPTY_RESPONSE (at https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?q=80&w=400&fm=webp&auto=format&fit=crop:0:0)
[ERROR] Failed to load resource: net::ERR_EMPTY_RESPONSE (at https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=400&fm=webp&auto=format&fit=crop:0:0)
[ERROR] Failed to load resource: net::ERR_EMPTY_RESPONSE (at https://images.unsplash.com/photo-1596526131083-e8c633c948d2?q=80&w=400&fm=webp&auto=format&fit=crop:0:0)
[ERROR] Failed to load resource: net::ERR_EMPTY_RESPONSE (at https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=400&fm=webp&auto=format&fit=crop:0:0)
[ERROR] Failed to load resource: net::ERR_EMPTY_RESPONSE (at https://images.unsplash.com/photo-1552566626-52f8b828add9?q=80&w=400&fm=webp&auto=format&fit=crop:0:0)
[ERROR] Failed to load resource: net::ERR_EMPTY_RESPONSE (at https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=400&fm=webp&auto=format&fit=crop:0:0)
[ERROR] Failed to load resource: net::ERR_EMPTY_RESPONSE (at https://analytics.google.com/g/collect?v=2&tid=G-70L533PN0F&gtm=45je5ca1h1v9231854523za20gzb9231832530zd9231832530&_p=1766195215071&gcs=G1--&gcd=13l3l3R3l5l1&npa=0&dma=0&cid=233489861.1766195216&ecid=45007145&ul=en-us%40posix&sr=1280x1100&uaa=x64&uab=64&uafvl=Chromium%3B134.0.6998.35%7CNot%253AA-Brand%3B24.0.0.0%7CHeadlessChrome%3B134.0.6998.35&uamb=0&uam=&uap=Windows&uapv=10.0&uaw=0&are=1&frm=0&pscdl=noapi&_eu=AEAAAAQ&_s=3&tag_exp=103116026~103200004~104527906~104528501~104684208~104684211~105391252~115583767~115938465~115938468~116184927~116184929~116251938~116251940&sid=1766195216&sct=1&seg=1&dl=http%3A%2F%2Flocalhost%2F&dt=Rifas%20La%20Favorita%20%7C%20Sorteos%20y%20Premios%20de%20Barinas%20para%20el%20Mundo&en=click&ep.link_id=&ep.link_classes=w-10%20h-10%20bg-white%2F5%20border%20border-white%2F10%20rounded-lg%20flex%20items-center%20justify-center%20text-gray-400%20hover%3Atext-amber-500%20hover%3Aborder-amber-500%2F50%20transition-all&ep.link_url=https%3A%2F%2Finstagram.com%2Frifaslafavorita&ep.link_domain=instagram.com&ep.outbound=true&_et=1059&tfd=75826:0:0)
[ERROR] Accessing element.ref was removed in React 19. ref is now a regular prop. It will be removed from the JSX Element type in a future release. (at http://localhost:5173/node_modules/.vite/deps/chunk-L67IFW26.js?v=e9ce212a:159:104)
[ERROR] Accessing element.ref was removed in React 19. ref is now a regular prop. It will be removed from the JSX Element type in a future release. (at http://localhost:5173/node_modules/.vite/deps/chunk-L67IFW26.js?v=e9ce212a:159:104)
[WARNING] InstagramService: Using MOCK data (No token provided or Mock mode enabled) (at http://localhost:5173/src/services/instagramService.ts:53:14)
[ERROR] Accessing element.ref was removed in React 19. ref is now a regular prop. It will be removed from the JSX Element type in a future release. (at http://localhost:5173/node_modules/.vite/deps/chunk-L67IFW26.js?v=e9ce212a:159:104)
[ERROR] Accessing element.ref was removed in React 19. ref is now a regular prop. It will be removed from the JSX Element type in a future release. (at http://localhost:5173/node_modules/.vite/deps/chunk-L67IFW26.js?v=e9ce212a:159:104)
[WARNING] InstagramService: Using MOCK data (No token provided or Mock mode enabled) (at http://localhost:5173/src/services/instagramService.ts:53:14)
[ERROR] Accessing element.ref was removed in React 19. ref is now a regular prop. It will be removed from the JSX Element type in a future release. (at http://localhost:5173/node_modules/.vite/deps/chunk-L67IFW26.js?v=e9ce212a:159:104)
[ERROR] Accessing element.ref was removed in React 19. ref is now a regular prop. It will be removed from the JSX Element type in a future release. (at http://localhost:5173/node_modules/.vite/deps/chunk-L67IFW26.js?v=e9ce212a:159:104)
[WARNING] InstagramService: Using MOCK data (No token provided or Mock mode enabled) (at http://localhost:5173/src/services/instagramService.ts:53:14)
- **Test Visualization and Result:** https://www.testsprite.com/dashboard/mcp/tests/b7df10f9-f5b6-44b8-95b8-4165dc2d6cc5/7f4f6b25-a04e-4df8-a3fa-6c925107fc24
- **Status:** ❌ Failed
- **Analysis / Findings:** {{TODO:AI_ANALYSIS}}.
---

#### Test TC018
- **Test Name:** Contact Form Submission
- **Test Code:** [TC018_Contact_Form_Submission.py](./TC018_Contact_Form_Submission.py)
- **Test Visualization and Result:** https://www.testsprite.com/dashboard/mcp/tests/b7df10f9-f5b6-44b8-95b8-4165dc2d6cc5/830846e2-8b0b-44da-8bdc-0ee1c3dd42a9
- **Status:** ✅ Passed
- **Analysis / Findings:** {{TODO:AI_ANALYSIS}}.
---

#### Test TC019
- **Test Name:** Security - Rate Limiting on Critical Endpoints
- **Test Code:** [null](./null)
- **Test Error:** Test execution timed out after 15 minutes
- **Test Visualization and Result:** https://www.testsprite.com/dashboard/mcp/tests/b7df10f9-f5b6-44b8-95b8-4165dc2d6cc5/a9839e71-8468-4c63-9d53-1c983270bea7
- **Status:** ❌ Failed
- **Analysis / Findings:** {{TODO:AI_ANALYSIS}}.
---

#### Test TC020
- **Test Name:** Input Sanitization on User Inputs
- **Test Code:** [TC020_Input_Sanitization_on_User_Inputs.py](./TC020_Input_Sanitization_on_User_Inputs.py)
- **Test Visualization and Result:** https://www.testsprite.com/dashboard/mcp/tests/b7df10f9-f5b6-44b8-95b8-4165dc2d6cc5/1adc92f5-8ec7-484c-937d-226e8e9d22ff
- **Status:** ✅ Passed
- **Analysis / Findings:** {{TODO:AI_ANALYSIS}}.
---

#### Test TC021
- **Test Name:** 404 Page and Redirect Handling
- **Test Code:** [TC021_404_Page_and_Redirect_Handling.py](./TC021_404_Page_and_Redirect_Handling.py)
- **Test Visualization and Result:** https://www.testsprite.com/dashboard/mcp/tests/b7df10f9-f5b6-44b8-95b8-4165dc2d6cc5/4a98192d-14bc-4e41-b853-4bdf60423f6d
- **Status:** ✅ Passed
- **Analysis / Findings:** {{TODO:AI_ANALYSIS}}.
---

#### Test TC022
- **Test Name:** Responsive Image Carousel Functionality
- **Test Code:** [TC022_Responsive_Image_Carousel_Functionality.py](./TC022_Responsive_Image_Carousel_Functionality.py)
- **Test Error:** The prize showcase and other carousels render and respond correctly on desktop viewport. Carousel controls and navigation were tested successfully. However, the viewport was not resized to mobile dimensions, and carousel functionality on mobile was not tested yet. Therefore, the task is partially completed but not fully finished.
Browser Console Logs:
[ERROR] Accessing element.ref was removed in React 19. ref is now a regular prop. It will be removed from the JSX Element type in a future release. (at http://localhost:5173/node_modules/.vite/deps/chunk-L67IFW26.js?v=e9ce212a:159:104)
[ERROR] Accessing element.ref was removed in React 19. ref is now a regular prop. It will be removed from the JSX Element type in a future release. (at http://localhost:5173/node_modules/.vite/deps/chunk-L67IFW26.js?v=e9ce212a:159:104)
[WARNING] InstagramService: Using MOCK data (No token provided or Mock mode enabled) (at http://localhost:5173/src/services/instagramService.ts:53:14)
[ERROR] Accessing element.ref was removed in React 19. ref is now a regular prop. It will be removed from the JSX Element type in a future release. (at http://localhost:5173/node_modules/.vite/deps/chunk-L67IFW26.js?v=e9ce212a:159:104)
[ERROR] Accessing element.ref was removed in React 19. ref is now a regular prop. It will be removed from the JSX Element type in a future release. (at http://localhost:5173/node_modules/.vite/deps/chunk-L67IFW26.js?v=e9ce212a:159:104)
[WARNING] InstagramService: Using MOCK data (No token provided or Mock mode enabled) (at http://localhost:5173/src/services/instagramService.ts:53:14)
[ERROR] Accessing element.ref was removed in React 19. ref is now a regular prop. It will be removed from the JSX Element type in a future release. (at http://localhost:5173/node_modules/.vite/deps/chunk-L67IFW26.js?v=e9ce212a:159:104)
[ERROR] Accessing element.ref was removed in React 19. ref is now a regular prop. It will be removed from the JSX Element type in a future release. (at http://localhost:5173/node_modules/.vite/deps/chunk-L67IFW26.js?v=e9ce212a:159:104)
[WARNING] InstagramService: Using MOCK data (No token provided or Mock mode enabled) (at http://localhost:5173/src/services/instagramService.ts:53:14)
[ERROR] Accessing element.ref was removed in React 19. ref is now a regular prop. It will be removed from the JSX Element type in a future release. (at http://localhost:5173/node_modules/.vite/deps/chunk-L67IFW26.js?v=e9ce212a:159:104)
[ERROR] Accessing element.ref was removed in React 19. ref is now a regular prop. It will be removed from the JSX Element type in a future release. (at http://localhost:5173/node_modules/.vite/deps/chunk-L67IFW26.js?v=e9ce212a:159:104)
[WARNING] InstagramService: Using MOCK data (No token provided or Mock mode enabled) (at http://localhost:5173/src/services/instagramService.ts:53:14)
[ERROR] Accessing element.ref was removed in React 19. ref is now a regular prop. It will be removed from the JSX Element type in a future release. (at http://localhost:5173/node_modules/.vite/deps/chunk-L67IFW26.js?v=e9ce212a:159:104)
[ERROR] Accessing element.ref was removed in React 19. ref is now a regular prop. It will be removed from the JSX Element type in a future release. (at http://localhost:5173/node_modules/.vite/deps/chunk-L67IFW26.js?v=e9ce212a:159:104)
[WARNING] InstagramService: Using MOCK data (No token provided or Mock mode enabled) (at http://localhost:5173/src/services/instagramService.ts:53:14)
[ERROR] Accessing element.ref was removed in React 19. ref is now a regular prop. It will be removed from the JSX Element type in a future release. (at http://localhost:5173/node_modules/.vite/deps/chunk-L67IFW26.js?v=e9ce212a:159:104)
[ERROR] Accessing element.ref was removed in React 19. ref is now a regular prop. It will be removed from the JSX Element type in a future release. (at http://localhost:5173/node_modules/.vite/deps/chunk-L67IFW26.js?v=e9ce212a:159:104)
[WARNING] InstagramService: Using MOCK data (No token provided or Mock mode enabled) (at http://localhost:5173/src/services/instagramService.ts:53:14)
[ERROR] Accessing element.ref was removed in React 19. ref is now a regular prop. It will be removed from the JSX Element type in a future release. (at http://localhost:5173/node_modules/.vite/deps/chunk-L67IFW26.js?v=e9ce212a:159:104)
[ERROR] Accessing element.ref was removed in React 19. ref is now a regular prop. It will be removed from the JSX Element type in a future release. (at http://localhost:5173/node_modules/.vite/deps/chunk-L67IFW26.js?v=e9ce212a:159:104)
- **Test Visualization and Result:** https://www.testsprite.com/dashboard/mcp/tests/b7df10f9-f5b6-44b8-95b8-4165dc2d6cc5/75f38b5a-043e-4d27-8c2e-005910e24381
- **Status:** ❌ Failed
- **Analysis / Findings:** {{TODO:AI_ANALYSIS}}.
---

#### Test TC023
- **Test Name:** Smoke Test - End-to-End User Purchase Flow for Guest User
- **Test Code:** [TC023_Smoke_Test___End_to_End_User_Purchase_Flow_for_Guest_User.py](./TC023_Smoke_Test___End_to_End_User_Purchase_Flow_for_Guest_User.py)
- **Test Error:** Test stopped due to navigation failure after clicking 'Comprar Ticket'. The page redirected to a chrome error page, blocking further progress in the purchase flow. Please fix the navigation issue to continue testing.
Browser Console Logs:
[ERROR] Accessing element.ref was removed in React 19. ref is now a regular prop. It will be removed from the JSX Element type in a future release. (at http://localhost:5173/node_modules/.vite/deps/chunk-L67IFW26.js?v=e9ce212a:159:104)
[ERROR] Accessing element.ref was removed in React 19. ref is now a regular prop. It will be removed from the JSX Element type in a future release. (at http://localhost:5173/node_modules/.vite/deps/chunk-L67IFW26.js?v=e9ce212a:159:104)
[WARNING] InstagramService: Using MOCK data (No token provided or Mock mode enabled) (at http://localhost:5173/src/services/instagramService.ts:53:14)
- **Test Visualization and Result:** https://www.testsprite.com/dashboard/mcp/tests/b7df10f9-f5b6-44b8-95b8-4165dc2d6cc5/449eeab5-344f-408c-a05d-4312d5280f60
- **Status:** ❌ Failed
- **Analysis / Findings:** {{TODO:AI_ANALYSIS}}.
---

#### Test TC024
- **Test Name:** Smoke Test - End-to-End User Purchase Flow for Registered User
- **Test Code:** [null](./null)
- **Test Error:** Test execution timed out after 15 minutes
- **Test Visualization and Result:** https://www.testsprite.com/dashboard/mcp/tests/b7df10f9-f5b6-44b8-95b8-4165dc2d6cc5/661fddba-10b1-4243-bf48-1e04503e3e41
- **Status:** ❌ Failed
- **Analysis / Findings:** {{TODO:AI_ANALYSIS}}.
---

#### Test TC025
- **Test Name:** Automated Unit Test Coverage Check for Helpers and Security Functions
- **Test Code:** [TC025_Automated_Unit_Test_Coverage_Check_for_Helpers_and_Security_Functions.py](./TC025_Automated_Unit_Test_Coverage_Check_for_Helpers_and_Security_Functions.py)
- **Test Error:** Unable to access the test suite or run automated unit tests due to browser error pages at the provided URLs. Please provide the correct URL or an alternative method to run the tests and verify coverage and pass rates for the critical helper utilities and security-related code.
Browser Console Logs:
[ERROR] Accessing element.ref was removed in React 19. ref is now a regular prop. It will be removed from the JSX Element type in a future release. (at http://localhost:5173/node_modules/.vite/deps/chunk-L67IFW26.js?v=e9ce212a:159:104)
[ERROR] Accessing element.ref was removed in React 19. ref is now a regular prop. It will be removed from the JSX Element type in a future release. (at http://localhost:5173/node_modules/.vite/deps/chunk-L67IFW26.js?v=e9ce212a:159:104)
[WARNING] InstagramService: Using MOCK data (No token provided or Mock mode enabled) (at http://localhost:5173/src/services/instagramService.ts:53:14)
- **Test Visualization and Result:** https://www.testsprite.com/dashboard/mcp/tests/b7df10f9-f5b6-44b8-95b8-4165dc2d6cc5/e718e3b4-7a6c-4256-8079-701ae09cdc5d
- **Status:** ❌ Failed
- **Analysis / Findings:** {{TODO:AI_ANALYSIS}}.
---


## 3️⃣ Coverage & Matching Metrics

- **32.00** of tests passed

| Requirement        | Total Tests | ✅ Passed | ❌ Failed  |
|--------------------|-------------|-----------|------------|
| ...                | ...         | ...       | ...        |
---


## 4️⃣ Key Gaps / Risks
{AI_GNERATED_KET_GAPS_AND_RISKS}
---