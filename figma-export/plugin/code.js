// Figma plugin main thread — receives image bytes from ui.html and creates frames

figma.showUI(__html__, { width: 440, height: 560 });

const FRAME_W = 1440;
const FRAME_H = 900;
const GAP = 80;
const COLS = 4;

// Group names by category
const GROUPS = {
  'Auth': ['01-login.html','02-signup.html','03-forgot-password.html','login-error.html'],
  'Main Screens': ['04-dashboard.html','05-jd-management.html','06-candidate-list.html','07-templates.html','08-template-list.html','09-customers.html','10-partners.html','11-trackers.html','12-master-data.html','13-admin-hub.html','14-user-management.html','15-jd-detail.html'],
  'Modals': ['modal-01-create-jd.html','modal-02-upload-jd.html','modal-03-upload-cv.html','modal-04-candidate-detail.html','modal-05-edit-candidate.html','modal-06-add-company.html','modal-07-add-office.html','modal-08-add-contact.html','modal-09-add-partner.html','modal-10-invite-user.html','modal-11-edit-role.html','modal-12-create-template.html','modal-13-add-tracker.html','modal-14-map-partners.html','modal-15-delete-confirm.html','modal-16-close-jd-confirm.html','modal-17-template-preview.html'],
  'Dropdowns': ['dropdown-01-notifications.html','dropdown-02-profile-menu.html','dropdown-03-more-actions.html'],
  'Empty States': ['empty-01-jd.html','empty-02-candidates.html','empty-03-templates.html'],
  'Misc': ['trackers-profile-tab.html','toast-notifications.html'],
};

// Build an ordered list for positioning
function buildOrder() {
  const seen = new Set();
  const order = [];
  for (const [group, files] of Object.entries(GROUPS)) {
    for (const f of files) { order.push({ file: f, group }); seen.add(f); }
  }
  return order;
}

const ORDER = buildOrder();
const frameByName = {};  // file name → Frame node

// Calculate x/y for a frame by its index within its group
function positionForFrame(file) {
  // Find group and index within group
  let groupOffset = 0;
  for (const [group, files] of Object.entries(GROUPS)) {
    const idx = files.indexOf(file);
    if (idx !== -1) {
      // Group starts at a new row section
      const col = idx % COLS;
      const row = Math.floor(idx / COLS);
      const x = col * (FRAME_W + GAP);
      const y = groupOffset + row * (FRAME_H + GAP + 40); // 40 for label
      return { x, y };
    }
    const rows = Math.ceil(files.length / COLS);
    groupOffset += rows * (FRAME_H + GAP + 40) + 120; // 120 between groups
  }
  return { x: 0, y: 0 };
}

// Group header X is always 0; Y is the start of each group
function groupHeaderY(targetGroup) {
  let y = 0;
  for (const [group, files] of Object.entries(GROUPS)) {
    if (group === targetGroup) return y;
    const rows = Math.ceil(files.length / COLS);
    y += rows * (FRAME_H + GAP + 40) + 120;
  }
  return y;
}

figma.ui.onmessage = async function (msg) {
  if (msg.type === 'create-frame') {
    const { name, bytes } = msg;
    try {
      const image = figma.createImage(new Uint8Array(bytes));
      const frame = figma.createFrame();
      frame.name = name.replace('.html', '');
      frame.resize(FRAME_W, FRAME_H);
      frame.clipsContent = true;

      const fill = {
        type: 'IMAGE',
        scaleMode: 'FILL',
        imageHash: image.hash,
      };
      frame.fills = [fill];

      const pos = positionForFrame(name);
      frame.x = pos.x;
      frame.y = pos.y;

      frameByName[name] = frame;

      figma.ui.postMessage({ type: 'frame-created', name });
    } catch (err) {
      figma.ui.postMessage({ type: 'frame-error', name, error: err.message });
    }

  } else if (msg.type === 'add-group-labels') {
    // Add text labels above each group after all frames are placed
    try {
      await figma.loadFontAsync({ family: 'Inter', style: 'Bold' });
    } catch (_) {
      await figma.loadFontAsync({ family: 'Roboto', style: 'Bold' });
    }

    for (const [group] of Object.entries(GROUPS)) {
      const text = figma.createText();
      text.characters = group;
      text.fontSize = 36;
      text.fontName = { family: 'Inter', style: 'Bold' };
      text.fills = [{ type: 'SOLID', color: { r: 0.1, g: 0.15, b: 0.3 } }];
      text.x = 0;
      text.y = groupHeaderY(group) - 60;
    }

    figma.ui.postMessage({ type: 'labels-done' });

  } else if (msg.type === 'done') {
    // Zoom to fit all frames
    figma.viewport.scrollAndZoomIntoView(figma.currentPage.children);
    figma.closePlugin('✅ All mockup frames imported successfully!');
  } else if (msg.type === 'cancel') {
    figma.closePlugin();
  }
};
