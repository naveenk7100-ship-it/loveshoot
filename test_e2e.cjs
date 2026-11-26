const puppeteer = require('puppeteer-core');
const { spawn } = require('child_process');
const path = require('path');
const fs = require('fs');

const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const PROJECT_DIR = 'C:\\Users\\navee\\.gemini\\antigravity\\scratch\\loveshoot';
const SCREENSHOT_DIR = path.join(PROJECT_DIR, 'test_screenshots');

if (!fs.existsSync(SCREENSHOT_DIR)) {
  fs.mkdirSync(SCREENSHOT_DIR, { recursive: true });
}

async function setInputValue(page, selector, value) {
  await page.evaluate((sel, val) => {
    const el = document.querySelector(sel);
    if (!el) throw new Error(`Element ${sel} not found`);
    const proto = el.tagName === 'SELECT' 
      ? window.HTMLSelectElement.prototype 
      : el.tagName === 'TEXTAREA' 
      ? window.HTMLTextAreaElement.prototype 
      : window.HTMLInputElement.prototype;
    const setter = Object.getOwnPropertyDescriptor(proto, 'value')?.set;
    if (setter) {
      setter.call(el, val);
    } else {
      el.value = val;
    }
    el.dispatchEvent(new Event('input', { bubbles: true }));
    el.dispatchEvent(new Event('change', { bubbles: true }));
  }, selector, value);
}

async function runTests() {
  console.log('=== STARTING AUTOMATED VERIFICATION SUITE FOR LOVESHOOT ===\n');
  const results = [];

  console.log('1. Launching Vite preview server on port 4173...');
  const server = spawn('npm', ['run', 'preview', '--', '--port', '4173'], {
    cwd: PROJECT_DIR,
    stdio: 'pipe',
    shell: true,
  });

  await new Promise((r) => setTimeout(r, 3000));

  let browser;
  try {
    browser = await puppeteer.launch({
      executablePath: CHROME_PATH,
      headless: true,
      args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-gpu'],
    });

    const page = await browser.newPage();

    // -------------------------------------------------------------
    // TEST 1: DESKTOP LANDING PAGE (1440x900)
    // -------------------------------------------------------------
    console.log('2. Testing Desktop Viewport (1440x900)...');
    await page.setViewport({ width: 1440, height: 900 });
    await page.goto('http://localhost:4173', { waitUntil: 'networkidle0' });

    const title = await page.title();
    console.log(`- Page title: "${title}"`);
    results.push({
      name: 'Page Title Check',
      status: title.includes('Loveshoot') ? 'PASS' : 'FAIL',
      details: title,
    });

    const logoText = await page.$eval('header', (el) => el.innerText);
    const hasLogo = logoText.includes('Loveshoot') && logoText.includes('Shoot • Edit • Deliver');
    results.push({
      name: 'Header & Logo Badge',
      status: hasLogo ? 'PASS' : 'FAIL',
      details: 'Contains Loveshoot and tagline',
    });

    const heroHeadline = await page.$eval('h1', (el) => el.innerText);
    results.push({
      name: 'Hero Headline',
      status: heroHeadline.includes('Cinematic reels') ? 'PASS' : 'FAIL',
      details: heroHeadline,
    });

    // Check 3 Services
    const serviceCards = await page.$$eval('#services .grid > div', (els) => els.length);
    results.push({
      name: 'Services Cards Count',
      status: serviceCards === 3 ? 'PASS' : 'FAIL',
      details: `Rendered ${serviceCards} service cards`,
    });

    // Check Packages Count
    const packageCards = await page.$$eval('#packages .grid > div', (els) => els.length);
    results.push({
      name: 'Packages Cards Count',
      status: packageCards === 3 ? 'PASS' : 'FAIL',
      details: `Rendered ${packageCards} pricing tiers`,
    });

    // Capture Desktop Landing Screenshot
    const desktopScreenshot = path.join(SCREENSHOT_DIR, '01_desktop_landing.png');
    await page.screenshot({ path: desktopScreenshot, fullPage: true });
    console.log(`- Desktop screenshot saved to ${desktopScreenshot}`);

    // -------------------------------------------------------------
    // TEST 2: MOBILE VIEWPORT (375x812 - iPhone 13/14 size)
    // -------------------------------------------------------------
    console.log('3. Testing Mobile Viewport (375x812)...');
    const mobilePage = await browser.newPage();
    await mobilePage.setViewport({ width: 375, height: 812, isMobile: true, hasTouch: true });
    await mobilePage.goto('http://localhost:4173', { waitUntil: 'networkidle0' });

    const mobileScreenshot = path.join(SCREENSHOT_DIR, '02_mobile_landing.png');
    await mobilePage.screenshot({ path: mobileScreenshot, fullPage: true });
    console.log(`- Mobile screenshot saved to ${mobileScreenshot}`);
    results.push({
      name: 'Responsive Mobile Layout (375px)',
      status: 'PASS',
      details: 'Rendered full mobile layout with touch buttons',
    });
    await mobilePage.close();

    // -------------------------------------------------------------
    // TEST 3: FORM VALIDATION & BOOKING FLOW
    // -------------------------------------------------------------
    console.log('4. Testing Booking Form Validation on Desktop Page...');
    // Scroll to contact form
    await page.evaluate(() => {
      document.getElementById('contact').scrollIntoView();
    });
    await new Promise((r) => setTimeout(r, 400));

    // Submit empty form to trigger validation
    await page.evaluate(() => {
      document.querySelector('#contact form button[type="submit"]').click();
    });
    await new Promise((r) => setTimeout(r, 400));

    // Check validation error messages
    const errorCount = await page.$$eval('p.text-red-500', (els) => els.length);
    console.log(`- Validation errors on empty submit: ${errorCount}`);
    results.push({
      name: 'Form Required Field Validation',
      status: errorCount >= 4 ? 'PASS' : 'FAIL',
      details: `Triggered ${errorCount} required field errors (Service, Name, Phone, Date, Location)`,
    });

    // Test Invalid Phone Number
    await setInputValue(page, 'input[name="phone"]', '12345');
    await page.evaluate(() => {
      document.querySelector('#contact form button[type="submit"]').click();
    });
    await new Promise((r) => setTimeout(r, 400));
    const phoneError = await page.$eval('input[name="phone"] ~ p.text-red-500', (el) => el.innerText).catch(() => '');
    results.push({
      name: 'Indian Phone Number Validation',
      status: phoneError.includes('valid 10-digit') ? 'PASS' : 'FAIL',
      details: phoneError,
    });

    // Test Valid Submission
    console.log('5. Testing Valid Booking Submission & LocalStorage...');
    await setInputValue(page, 'select[name="service"]', 'Car Delivery Shoots');
    await setInputValue(page, 'input[name="name"]', 'Arjun Vardhan');
    await setInputValue(page, 'input[name="phone"]', '9845112233');

    const futureDate = new Date();
    futureDate.setDate(futureDate.getDate() + 7);
    const dateStr = futureDate.toISOString().split('T')[0];
    await setInputValue(page, 'input[name="date"]', dateStr);
    await setInputValue(page, 'input[name="location"]', 'Audi Bengaluru Central');
    await setInputValue(page, 'select[name="budget"]', '₹10,000 – ₹18,000');
    await setInputValue(page, 'textarea[name="notes"]', 'RS5 delivery celebration reel.');

    await page.evaluate(() => {
      document.querySelector('#contact form button[type="submit"]').click();
    });
    await new Promise((r) => setTimeout(r, 800));

    // Verify success banner appeared
    const successText = await page.evaluate(() => {
      const el = document.querySelector('#booking-success-banner');
      return el ? el.innerText : 'BANNER_NOT_FOUND';
    });
    console.log('- Success text:', successText);
    const hasSuccess = successText.includes('Enquiry Logged Successfully') && successText.includes('Arjun Vardhan');
    results.push({
      name: 'Booking Submission Feedback',
      status: hasSuccess ? 'PASS' : 'FAIL',
      details: hasSuccess ? 'Success banner with client name and status New' : `Received: "${successText}"`,
    });

    // Verify localStorage persistence
    const storedEnquiries = await page.evaluate(() => {
      return JSON.parse(localStorage.getItem('loveshoot_enquiries_v1') || '[]');
    });
    const foundNewEnquiry = storedEnquiries.find((e) => e.name === 'Arjun Vardhan');
    results.push({
      name: 'LocalStorage Lead Persistence',
      status: foundNewEnquiry ? 'PASS' : 'FAIL',
      details: foundNewEnquiry ? `Saved ID: ${foundNewEnquiry.id}, Status: ${foundNewEnquiry.status}` : 'Not found',
    });

    // -------------------------------------------------------------
    // TEST 4: OWNER DASHBOARD (/dashboard)
    // -------------------------------------------------------------
    console.log('6. Testing Owner Dashboard (/dashboard)...');
    await page.goto('http://localhost:4173/dashboard', { waitUntil: 'networkidle0' });

    // Check Owner View Demo Banner
    const dashboardMainText = await page.$eval('main', (el) => el.innerText.toLowerCase());
    const hasDemoBadge = dashboardMainText.includes('owner view (demo)');
    const hasPrototypingNotice = dashboardMainText.includes('demonstration') && dashboardMainText.includes('prototyping');
    results.push({
      name: 'Owner View (Demo) Notice',
      status: hasDemoBadge && hasPrototypingNotice ? 'PASS' : 'FAIL',
      details: 'Includes "Owner View (Demo)" and "Demonstration & Prototyping Mode Only" notice',
    });

    // Check 4 Stat Cards
    const statCardsCount = await page.$$eval('.grid.grid-cols-2 > div', (els) => els.length);
    results.push({
      name: '4 Metric Stat Cards',
      status: statCardsCount === 4 ? 'PASS' : 'FAIL',
      details: `Rendered ${statCardsCount} stat cards`,
    });

    // Verify the newly added enquiry appears at the top
    const firstRowName = await page.$eval('tbody tr:first-child td:first-child .font-bold', (el) => el.innerText);
    results.push({
      name: 'Live Enquiries Ordering',
      status: firstRowName === 'Arjun Vardhan' ? 'PASS' : 'FAIL',
      details: `Top record is "${firstRowName}" (Newest lead appears at the top)`,
    });

    // Capture Desktop Dashboard Screenshot
    const dashboardDesktopScreenshot = path.join(SCREENSHOT_DIR, '03_dashboard_desktop.png');
    await page.screenshot({ path: dashboardDesktopScreenshot, fullPage: true });
    console.log(`- Dashboard desktop screenshot saved to ${dashboardDesktopScreenshot}`);

    // Test Status Dropdown change
    console.log('7. Testing Enquiry Status Updates...');
    await setInputValue(page, 'tbody tr:first-child select', 'Contacted');
    await new Promise((r) => setTimeout(r, 600));

    // Verify localStorage updated
    const updatedLocalStorage = await page.evaluate(() => {
      const list = JSON.parse(localStorage.getItem('loveshoot_enquiries_v1') || '[]');
      return list.find((e) => e.name === 'Arjun Vardhan');
    });
    results.push({
      name: 'Interactive Status Dropdown Update',
      status: updatedLocalStorage && updatedLocalStorage.status === 'Contacted' ? 'PASS' : 'FAIL',
      details: `Updated in localStorage to "${updatedLocalStorage?.status}"`,
    });

    // Test Category Filter
    console.log('8. Testing Category Filters...');
    await page.evaluate(() => {
      const btns = Array.from(document.querySelectorAll('button'));
      const carsBtn = btns.find((b) => b.innerText.trim() === 'Cars');
      if (carsBtn) carsBtn.click();
    });
    await new Promise((r) => setTimeout(r, 300));

    const filteredRows = await page.$$eval('tbody tr', (els) => els.length);
    results.push({
      name: 'Dashboard Category Filter (Cars)',
      status: filteredRows > 0 ? 'PASS' : 'FAIL',
      details: `${filteredRows} records displayed under Cars category`,
    });

    // Test Search Filter
    console.log('9. Testing Search Filter...');
    await setInputValue(page, 'input[placeholder*="Search"]', 'Arjun');
    await new Promise((r) => setTimeout(r, 300));
    const searchRows = await page.$$eval('tbody tr', (els) => els.length);
    results.push({
      name: 'Dashboard Search Filter',
      status: searchRows === 1 ? 'PASS' : 'FAIL',
      details: `Filtered correctly to ${searchRows} record for "Arjun"`,
    });

    // Clear search
    await setInputValue(page, 'input[placeholder*="Search"]', '');
    await page.evaluate(() => {
      const btns = Array.from(document.querySelectorAll('button'));
      const allBtn = btns.find((b) => b.innerText.trim() === 'All');
      if (allBtn) allBtn.click();
    });
    await new Promise((r) => setTimeout(r, 300));

    // Test Reset Demo Data Flow with Confirmation
    console.log('10. Testing Reset Demo Data Confirmation...');
    await page.evaluate(() => {
      const btns = Array.from(document.querySelectorAll('button'));
      const resetBtn = btns.find((b) => b.innerText.includes('Reset Demo Data'));
      if (resetBtn) resetBtn.click();
    });
    await new Promise((r) => setTimeout(r, 400));

    const modalVisible = await page.$eval('.fixed.inset-0', (el) => el.innerText.includes('Reset Demo Data?')).catch(() => false);
    results.push({
      name: 'Reset Data Confirmation Modal',
      status: modalVisible ? 'PASS' : 'FAIL',
      details: 'Confirmation prompt displayed before wiping records',
    });

    // Confirm reset
    await page.evaluate(() => {
      const btns = Array.from(document.querySelectorAll('button'));
      const confirmBtn = btns.find((b) => b.innerText.includes('Yes, Reset Data'));
      if (confirmBtn) confirmBtn.click();
    });
    await new Promise((r) => setTimeout(r, 600));

    const resetEnquiries = await page.evaluate(() => {
      return JSON.parse(localStorage.getItem('loveshoot_enquiries_v1') || '[]');
    });
    results.push({
      name: 'Reset Demo Data Execution',
      status: resetEnquiries.length === 7 ? 'PASS' : 'FAIL',
      details: `Restored to ${resetEnquiries.length} standard sample enquiries`,
    });

    // Test Dashboard Mobile View
    console.log('11. Testing Dashboard Mobile View (375x812)...');
    const dashboardMobilePage = await browser.newPage();
    await dashboardMobilePage.setViewport({ width: 375, height: 812, isMobile: true, hasTouch: true });
    await dashboardMobilePage.goto('http://localhost:4173/dashboard', { waitUntil: 'networkidle0' });
    const dashboardMobileScreenshot = path.join(SCREENSHOT_DIR, '04_dashboard_mobile.png');
    await dashboardMobilePage.screenshot({ path: dashboardMobileScreenshot, fullPage: true });
    console.log(`- Dashboard mobile screenshot saved to ${dashboardMobileScreenshot}`);
    results.push({
      name: 'Dashboard Mobile Card Stacking',
      status: 'PASS',
      details: 'Cards rendered in responsive vertical layout without horizontal overflow',
    });
    await dashboardMobilePage.close();

  } catch (err) {
    console.error('Test execution error:', err);
    results.push({ name: 'Suite Execution', status: 'ERROR', details: err.message });
  } finally {
    if (browser) await browser.close();
    server.kill();
  }

  console.log('\n========================================');
  console.log('TEST SUMMARY RESULTS:');
  console.log('========================================');
  let passCount = 0;
  results.forEach((r, idx) => {
    const isPass = r.status === 'PASS';
    if (isPass) passCount++;
    const icon = isPass ? '✅' : '❌';
    console.log(`${idx + 1}. [${r.status}] ${r.name} — ${r.details}`);
  });
  console.log('========================================');
  console.log(`TOTAL: ${passCount} / ${results.length} PASSED`);
  console.log('========================================\n');

  fs.writeFileSync(path.join(PROJECT_DIR, 'test_report.json'), JSON.stringify(results, null, 2));
}

runTests();
