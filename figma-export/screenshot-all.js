// Screenshots all 43 DeUS ATS mockup pages at 1440×900 and saves them to ./screenshots/
// Run: node screenshot-all.js
// Requires the local dev server on http://localhost:3333

const puppeteer = require('puppeteer');
const path = require('path');
const fs = require('fs');

const BASE_URL = 'http://localhost:3333';
const OUT_DIR = path.join(__dirname, 'screenshots');

const PAGES = [
  '01-login.html',
  '02-signup.html',
  '03-forgot-password.html',
  '04-dashboard.html',
  '05-jd-management.html',
  '06-candidate-list.html',
  '07-templates.html',
  '08-template-list.html',
  '09-customers.html',
  '10-partners.html',
  '11-trackers.html',
  '12-master-data.html',
  '13-admin-hub.html',
  '14-user-management.html',
  '15-jd-detail.html',
  'modal-01-create-jd.html',
  'modal-02-upload-jd.html',
  'modal-03-upload-cv.html',
  'modal-04-candidate-detail.html',
  'modal-05-edit-candidate.html',
  'modal-06-add-company.html',
  'modal-07-add-office.html',
  'modal-08-add-contact.html',
  'modal-09-add-partner.html',
  'modal-10-invite-user.html',
  'modal-11-edit-role.html',
  'modal-12-create-template.html',
  'modal-13-add-tracker.html',
  'modal-14-map-partners.html',
  'modal-15-delete-confirm.html',
  'modal-16-close-jd-confirm.html',
  'modal-17-template-preview.html',
  'modal-18-manage-company.html',
  'modal-19-manage-partner.html',
  'dropdown-01-notifications.html',
  'dropdown-02-profile-menu.html',
  'dropdown-03-more-actions.html',
  'empty-01-jd.html',
  'empty-02-candidates.html',
  'empty-03-templates.html',
  'login-error.html',
  'toast-notifications.html',
  'trackers-profile-tab.html',
];

async function run() {
  if (!fs.existsSync(OUT_DIR)) fs.mkdirSync(OUT_DIR, { recursive: true });

  console.log(`Launching browser...`);
  const browser = await puppeteer.launch({ headless: 'new' });
  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 2 });

  for (let i = 0; i < PAGES.length; i++) {
    const file = PAGES[i];
    const url = `${BASE_URL}/${file}`;
    const outFile = path.join(OUT_DIR, file.replace('.html', '.png'));
    process.stdout.write(`[${i + 1}/${PAGES.length}] ${file} ... `);
    try {
      await page.goto(url, { waitUntil: 'networkidle2', timeout: 15000 });
      // Wait a bit for any CSS animations / font loading
      await new Promise(r => setTimeout(r, 500));
      await page.screenshot({ path: outFile, fullPage: false });
      console.log('done');
    } catch (err) {
      console.log(`ERROR: ${err.message}`);
    }
  }

  await browser.close();
  console.log(`\nAll screenshots saved to ${OUT_DIR}`);
}

run().catch(err => {
  console.error(err);
  process.exit(1);
});
