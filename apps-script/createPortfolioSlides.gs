function createPortfolioSlides() {
  // ==== BRAND SETTINGS (edit these) ====
  const DISTRICT_NAME = "Lakewood City Schools (Ohio)";
  const OWNER = "Eric Fortuna, Principal";
  const TITLE = "Technology & AI Integration Portfolio – 2025";
  const SUBTITLE = DISTRICT_NAME + " • " + OWNER;

  // Option A: Public logo URL (PNG/SVG recommended; must be publicly accessible)
  const LOGO_URL = ""; // e.g., "https://www.lakewoodcityschools.org/path/to/logo.png"

  // Option B: Google Drive file ID (share at least to “Anyone with the link: Viewer”)
  const LOGO_FILE_ID = ""; // e.g., "1AbcDEF...xyz"

  // Optional brand colors (hex). If blank, a clean blue theme is used.
  const BRAND_PRIMARY_HEX = ""; // e.g., "#0B4F8A"
  const BRAND_ACCENT_HEX  = ""; // e.g., "#FDB913"

  // ==== THEME & PRESENTATION ====
  const THEME_COLOR = BRAND_PRIMARY_HEX ? hexToRgb01(BRAND_PRIMARY_HEX) : { r: 0.09, g: 0.43, b: 0.78 }; // default blue
  const pres = SlidesApp.create(TITLE);
  const pageW = pres.getPageWidth();

  // Cover
  const cover = pres.getSlides()[0];
  cover.getPageElements().forEach(e => e.remove());
  setSolidBg(cover, THEME_COLOR, 0.06);
  addTitle(cover, TITLE, 44, true, 80, 140, pageW - 160, 80);
  addText(cover, SUBTITLE, 20, false, 80, 230, pageW - 160, 40, {align: SlidesApp.ParagraphAlignment.LEFT});
  addText(cover, "Status: ~80% Complete", 16, false, 80, 280, pageW - 160, 28);
  addBranding(cover, pageW, { logoUrl: LOGO_URL, logoFileId: LOGO_FILE_ID, height: 48 });
  addFooter(cover, DISTRICT_NAME);

  // Helper to add slides quickly (branding applied to every slide)
  const add = (h, bullets, note) => {
    const s = pres.appendSlide(SlidesApp.PredefinedLayout.BLANK);
    setSolidBg(s, null, 0); // white
    addHeading(s, h);
    addBullets(s, bullets);
    if (note) s.getNotesPage().getSpeakerNotesShape().getText().setText(note);
    addBranding(s, pageW, { logoUrl: LOGO_URL, logoFileId: LOGO_FILE_ID, height: 34 });
    addFooter(s, DISTRICT_NAME);
    return s;
  };

  // Slides
  add("Executive Summary", [
    "Coordinator role and portal framework defined; proposal ~80% complete",
    "Parent AI safety slide prepared",
    "Website/portal framework ready for Factory handoff",
    "Strategic rollout and research compiled",
    "Book‑style master doc: needs final formatting"
  ]);

  add("Core Project Vision (Solidified)", [
    "Support teachers with AI-integrated instructional practice",
    "Lead PD, especially Google’s AI features",
    "Manage districtwide AI rollout, policy alignment, and safety",
    "Support STEM, SEL, Library/Media, and K–5 initiatives",
    "Track future careers/skills; align student tech/AI competencies",
    "Bridge Teaching & Learning and Technology teams"
  ]);

  add("Proposal (Mostly Built)", [
    "Job purpose and justification",
    "Responsibilities and reporting structure",
    "PD and teacher support emphasis",
    "Parent outreach and AI safety communication",
    "STEM / SEL / Library connections",
    "K–5‑first rollout strategy",
    "Careers & Future Skills section added"
  ], "Ready for polish and final review before submission");

  add("Parent AI Safety (In Progress)", [
    "Single slide prepared with key safety points",
    "Companion code created for rendering in external program",
    "Action: insert finalized parent slide into this deck"
  ]);

  add("AI Integration Portal / Website Framework", [
    "Full framework: Policy, Classroom Uses, PD, STEM, SEL, Library, Parent Resources, Student Skills, Safety, Future Careers",
    "Designed to align with Factory’s aesthetic and build process",
    "Token‑efficient for JetGPT‑5; ready for implementation handoff"
  ]);

  add("Strategic Rollout Plan (Partially Drafted)", [
    "District AI vision articulated",
    "Coordinator‑aligned rollout strategy",
    "PD cycles and policy direction outlined",
    "Student skills progression: K–5 first, then MS/HS",
    "Integration pathway to future online tools"
  ]);

  add("Supporting Research (Completed)", [
    "Research‑backed summary of AI in education",
    "Articles: benefits, concerns, national trends, district approaches",
    "Citations support proposal, website, and PD messaging"
  ]);

  add("Book‑Style Master Document", [
    "Combines: job description, justification, rollout, policy plan, portal framework, parent safety, Factory integration roadmap",
    "Status: nearly compiled — needs clean formatting and packaging"
  ]);

  add("Overall Status & Assets", [
    "Proposal: nearly complete",
    "Parent safety materials: prepared",
    "Website framework: ready for Factory",
    "Research summaries: compiled",
    "Rollout plan: drafted",
    "Connections: STEM / SEL / Library",
    "Future careers: included"
  ]);

  add("What’s Needed to Finish", [
    "Finalize formatting/packaging of book‑style document",
    "Final review of proposal before distribution",
    "Optional visuals: timeline, org chart, PD calendar"
  ]);

  // Optional visuals
  const timeline = pres.appendSlide(SlidesApp.PredefinedLayout.BLANK);
  addHeading(timeline, "Optional: Rollout Timeline (Placeholder)");
  addBranding(timeline, pageW, { logoUrl: LOGO_URL, logoFileId: LOGO_FILE_ID, height: 34 });
  addFooter(timeline, DISTRICT_NAME);
  drawTimeline(timeline, ["Plan", "Pilot K–5", "PD Cycle 1", "Policy Align", "MS/HS Expansion", "Review & Iterate"]);

  const org = pres.appendSlide(SlidesApp.PredefinedLayout.BLANK);
  addHeading(org, "Optional: Org/Reporting (Placeholder)");
  addBranding(org, pageW, { logoUrl: LOGO_URL, logoFileId: LOGO_FILE_ID, height: 34 });
  addFooter(org, DISTRICT_NAME);
  drawOrgPlaceholder(org, ["Assistant Superintendent", "Technology Integration Coordinator (AI)", "T&L Team", "Technology Team", "School‑based Leads"]);

  const pd = pres.appendSlide(SlidesApp.PredefinedLayout.BLANK);
  addHeading(pd, "Optional: PD Calendar (Placeholder)");
  addBranding(pd, pageW, { logoUrl: LOGO_URL, logoFileId: LOGO_FILE_ID, height: 34 });
  addFooter(pd, DISTRICT_NAME);
  drawPDCalendar(pd, ["Aug Kickoff", "Sept Classroom Labs", "Oct Safety/Policy", "Nov Google AI Deep Dive", "Jan Refresh", "Mar Showcase"]);

  SlidesApp.openById(pres.getId());
  Logger.log("Created: " + pres.getUrl());
}

function addTitle(slide, text, size, bold, x, y, w, h) {
  const box = slide.insertShape(SlidesApp.ShapeType.TEXT_BOX, x, y, w, h);
  const t = box.getText();
  t.setText(text);
  t.getTextStyle().setFontSize(size).setBold(bold).setForegroundColorRgb("#0F172A");
  t.getParagraphStyle().setParagraphAlignment(SlidesApp.ParagraphAlignment.LEFT);
  return box;
}
function addText(slide, text, size, bold, x, y, w, h, opts) {
  const box = slide.insertShape(SlidesApp.ShapeType.TEXT_BOX, x, y, w, h);
  const t = box.getText();
  t.setText(text);
  t.getTextStyle().setFontSize(size).setBold(bold).setForegroundColorRgb("#0B1220");
  t.getParagraphStyle().setParagraphAlignment(opts?.align || SlidesApp.ParagraphAlignment.LEFT);
  return box;
}
function addHeading(slide, heading) {
  return addText(slide, heading, 28, true, 60, 40, 860, 44, {align: SlidesApp.ParagraphAlignment.LEFT});
}
function addBullets(slide, items) {
  const box = slide.insertShape(SlidesApp.ShapeType.TEXT_BOX, 60, 110, 860, 380);
  const t = box.getText();
  t.setText(items.join("\n"));
  t.getTextStyle().setFontSize(18).setForegroundColorRgb("#111827");
  t.getListStyle().applyListPreset(SlidesApp.ListPreset.BULLET_DISC_CIRCLE_SQUARE);
  return box;
}
function addFooter(slide, leftText) {
  const w = SlidesApp.getActivePresentation().getPageWidth();
  const y = 680;
  addText(slide, leftText, 10, false, 60, y, 600, 16, {});
  const date = Utilities.formatDate(new Date(), Session.getScriptTimeZone(), "MMM d, yyyy");
  addText(slide, date, 10, false, w - 160, y, 100, 16, {align: SlidesApp.ParagraphAlignment.RIGHT});
}
function setSolidBg(slide, colorRGB, alpha) {
  const fill = slide.getBackground().getFill();
  if (!colorRGB) {
    fill.setSolidFill("#FFFFFF");
  } else {
    const hex = rgb01ToHex(colorRGB.r, colorRGB.g, colorRGB.b);
    fill.setSolidFill(hex, alpha || 1.0);
  }
}
function rgb01ToHex(r, g, b) {
  const to255 = v => Math.max(0, Math.min(255, Math.round(v * 255)));
  const h = (n) => to255(n).toString(16).padStart(2, '0');
  return "#" + h(r) + h(g) + h(b);
}
function hexToRgb01(hex) {
  const m = hex.replace('#','');
  const r = parseInt(m.substring(0,2), 16)/255;
  const g = parseInt(m.substring(2,4), 16)/255;
  const b = parseInt(m.substring(4,6), 16)/255;
  return { r, g, b };
}
function addBranding(slide, pageW, opts) {
  const m = 24;
  let image = null;
  if (opts.logoUrl) {
    image = slide.insertImage(opts.logoUrl);
  } else if (opts.logoFileId) {
    const blob = DriveApp.getFileById(opts.logoFileId).getBlob();
    image = slide.insertImage(blob);
  }
  if (image) {
    const targetH = opts.height || 34;
    const ratio = image.getWidth() / image.getHeight();
    image.setHeight(targetH).setWidth(targetH * ratio)
         .setLeft(pageW - image.getWidth() - m)
         .setTop(m);
  }
}

// Simple visuals
function drawTimeline(slide, stages) {
  const x0 = 80, y = 240, step = 150, boxW = 130, boxH = 36;
  for (let i = 0; i < stages.length; i++) {
    const x = x0 + i * step;
    const shape = slide.insertShape(SlidesApp.ShapeType.ROUNDED_RECTANGLE, x, y, boxW, boxH);
    shape.getFill().setSolidFill("#E8F0FE");
    shape.getLine().getLineFill().setSolidFill("#2563EB");
    const t = shape.getText(); t.setText(stages[i]); t.getTextStyle().setFontSize(12).setBold(true);
    if (i < stages.length - 1) {
      const line = slide.insertLine(SlidesApp.LineCategory.STRAIGHT, x + boxW, y + boxH / 2, x + step, y + boxH / 2);
      line.getLineFill().setSolidFill("#94A3B8");
    }
  }
}
function drawOrgPlaceholder(slide, roles) {
  const centerX = 500, topY = 160;
  const root = addNode(slide, roles[0], centerX - 180, topY - 60, 360, 40, "#F1F5F9", "#0F172A");
  const mid = addNode(slide, roles[1], centerX - 220, topY + 20, 440, 44, "#E8F0FE", "#1F2937");
  slide.insertLine(SlidesApp.LineCategory.STRAIGHT, root.getLeft() + root.getWidth()/2, root.getTop() + root.getHeight(), mid.getLeft() + mid.getWidth()/2, mid.getTop());
  const leafY = topY + 120;
  const leaves = roles.slice(2);
  const spacing = 260;
  for (let i = 0; i < leaves.length; i++) {
    const x = centerX - ((leaves.length - 1) * spacing)/2 + i * spacing - 160/2;
    const leaf = addNode(slide, leaves[i], x, leafY, 320, 36, "#F8FAFC", "#111827");
    slide.insertLine(SlidesApp.LineCategory.STRAIGHT, mid.getLeft() + mid.getWidth()/2, mid.getTop() + mid.getHeight(), leaf.getLeft() + leaf.getWidth()/2, leaf.getTop());
  }
}
function addNode(slide, text, x, y, w, h, fill, fg) {
  const shape = slide.insertShape(SlidesApp.ShapeType.ROUNDED_RECTANGLE, x, y, w, h);
  shape.getFill().setSolidFill(fill);
  shape.getLine().getLineFill().setSolidFill("#CBD5E1");
  const t = shape.getText(); t.setText(text); t.getTextStyle().setFontSize(12).setBold(true).setForegroundColorRgb(fg);
  t.getParagraphStyle().setParagraphAlignment(SlidesApp.ParagraphAlignment.CENTER);
  return shape;
}
function drawPDCalendar(slide, items) {
  const cols = 3, cellW = 280, cellH = 80, startX = 60, startY = 160, gapX = 40, gapY = 30;
  for (let i = 0; i < items.length; i++) {
    const row = Math.floor(i / cols);
    const col = i % cols;
    const x = startX + col * (cellW + gapX);
    const y = startY + row * (cellH + gapY);
    const shape = slide.insertShape(SlidesApp.ShapeType.RECTANGLE, x, y, cellW, cellH);
    shape.getFill().setSolidFill("#FFF7ED");
    shape.getLine().getLineFill().setSolidFill("#FB923C");
    const t = shape.getText(); t.setText(items[i]); t.getTextStyle().setFontSize(12).setBold(true).setForegroundColorRgb("#7C2D12");
    t.getParagraphStyle().setParagraphAlignment(SlidesApp.ParagraphAlignment.CENTER);
  }
}