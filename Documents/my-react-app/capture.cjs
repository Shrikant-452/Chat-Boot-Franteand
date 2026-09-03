const puppeteer = require('puppeteer');

(async () => {
  const browser = await puppeteer.launch({
    headless: "new",
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });
  const page = await browser.newPage();
  
  // Set viewport to a good desktop size
  await page.setViewport({ width: 1440, height: 900 });

  try {
    console.log("Navigating to https://www.solapurgurukulam.com/ ...");
    await page.goto('https://www.solapurgurukulam.com/', { waitUntil: 'networkidle2', timeout: 30000 });
    
    // Wait a bit for animations or images to load fully
    await new Promise(resolve => setTimeout(resolve, 3000));

    console.log("Taking screenshot...");
    await page.screenshot({ path: 'public/solapur.png', fullPage: false });
    
    console.log("Screenshot saved successfully to public/solapur.png");
  } catch (error) {
    console.error("Failed to capture screenshot:", error);
  } finally {
    await browser.close();
  }
})();
