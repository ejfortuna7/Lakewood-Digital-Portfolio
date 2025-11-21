function createPortfolioDoc() {
  // ==== BRAND SETTINGS (edit as needed) ====
  const DISTRICT_NAME = "Lakewood City Schools (Ohio)";
  const OWNER = "Eric Fortuna, Principal";
  const TITLE = "Technology & AI Integration Portfolio – 2025";
  const SUBTITLE = DISTRICT_NAME + " • " + OWNER;
  const STATUS = "Status: ~80% Complete";

  // Option A: Public logo URL (PNG/SVG recommended; must be publicly accessible)
  const LOGO_URL = ""; // e.g., "https://www.lakewoodcityschools.org/path/to/logo.png"

  // Option B: Google Drive file ID (share at least “Anyone with link: Viewer”)
  const LOGO_FILE_ID = ""; // e.g., "1AbcDEF...xyz"

  // Optional brand colors (hex). If blank, neutral theme is used.
  const BRAND_PRIMARY_HEX = ""; // e.g., "#0B4F8A"
  const BRAND_ACCENT_HEX  = ""; // e.g., "#FDB913"

  // ==== CREATE DOC ====
  const doc = DocumentApp.create(TITLE);
  const body = doc.getBody();
  body.clear();

  // Branding header block (table with name left, logo right)
  addBrandingHeader(body, DISTRICT_NAME, LOGO_URL, LOGO_FILE_ID);

  // Title + meta
  addTitle(body, TITLE, BRAND_PRIMARY_HEX || "#0F172A");
  addSubtitle(body, SUBTITLE);
  addStatus(body, STATUS);
  body.appendHorizontalRule();

  // Sections
  addSection(body, "Executive Summary", [
    "Coordinator role and portal framework defined; proposal ~80% complete",
    "Parent AI safety slide prepared",
    "Website/portal framework ready for Factory handoff",
    "Strategic rollout and research compiled",
    "Book‑style master doc: needs final formatting"
  ]);

  addSection(body, "Core Project Vision (Solidified)", [
    "Support teachers with AI-integrated instructional practice",
    "Lead PD, especially Google’s AI features",
    "Manage districtwide AI rollout, policy alignment, and safety",
    "Support STEM, SEL, Library/Media, and K–5 initiatives",
    "Track future careers/skills; align student tech/AI competencies",
    "Bridge Teaching & Learning and Technology teams"
  ]);

  addSection(body, "Proposal (Mostly Built)", [
    "Job purpose and justification",
    "Responsibilities and reporting structure",
    "PD and teacher support emphasis",
    "Parent outreach and AI safety communication",
    "STEM / SEL / Library connections",
    "K–5‑first rollout strategy",
    "Careers & Future Skills section added"
  ], "Ready for polish and final review before submission.");

  addSection(body, "Parent AI Safety (In Progress)", [
    "Single slide prepared with key safety points",
    "Companion code created for rendering in external program",
    "Action: insert finalized parent slide into this document (or the Slides deck)"
  ]);

  addSection(body, "AI Integration Portal / Website Framework", [
    "Full framework: Policy, Classroom Uses, PD, STEM, SEL, Library, Parent Resources, Student Skills, Safety, Future Careers",
    "Designed to align with Factory’s aesthetic and build process",
    "Token‑efficient for JetGPT‑5; ready for implementation handoff"
  ]);

  addSection(body, "Strategic Rollout Plan (Partially Drafted)", [
    "District AI vision articulated",
    "Coordinator‑aligned rollout strategy",
    "PD cycles and policy direction outlined",
    "Student skills progression: K–5 first, then MS/HS",
    "Integration pathway to future online tools"
  ]);

  addSection(body, "Supporting Research (Completed)", [
    "Research‑backed summary of AI in education",
    "Articles: benefits, concerns, national trends, district approaches",
    "Citations support proposal, website, and PD messaging"
  ]);

  addSection(body, "Book‑Style Master Document", [
    "Combines: job description, justification, rollout, policy plan, portal framework, parent safety, Factory integration roadmap",
    "Status: nearly compiled — needs clean formatting and packaging"
  ]);

  addSection(body, "Overall Status & Assets", [
    "Proposal: nearly complete",
    "Parent safety materials: prepared",
    "Website framework: ready for Factory",
    "Research summaries: compiled",
    "Rollout plan: drafted",
    "Connections: STEM / SEL / Library",
    "Future careers: included"
  ]);

  addSection(body, "What’s Needed to Finish", [
    "Finalize formatting/packaging of book‑style document",
    "Final review of proposal before distribution",
    "Optional visuals: timeline, org chart, PD calendar"
  ]);

  // Optional visuals (simple placeholders)
  addSubheading(body, "Optional Visual: Rollout Timeline (Placeholder)");
  addTimelineTable(body, ["Plan","Pilot K–5","PD Cycle 1","Policy Align","MS/HS Expansion","Review & Iterate"]);

  addSubheading(body, "Optional Visual: Org/Reporting (Placeholder)");
  addOrgTable(body, [
    ["Assistant Superintendent"],
    ["Technology Integration Coordinator (AI)"],
    ["T&L Team","Technology Team","School‑based Leads"]
  ]);

  addSubheading(body, "Optional Visual: PD Calendar (Placeholder)");
  addGridTable(body, [
    ["Aug Kickoff", "Sept Classroom Labs", "Oct Safety/Policy"],
    ["Nov Google AI Deep Dive", "Jan Refresh", "Mar Showcase"]
  ]);

  // Footer (date)
  addFooter(body, DISTRICT_NAME);

  doc.saveAndClose();
  const url = doc.getUrl();
  Logger.log("Created: " + url);
  try { DocumentApp.openById(doc.getId()); } catch (e) {}
}

function addBrandingHeader(body, districtName, logoUrl, logoFileId) {
  const table = body.insertTable(0, [["", ""]]);
  table.setBorderWidth(0);
  table.getRow(0).setMinimumHeight(24);

  const left = table.getCell(0,0);
  left.setPaddingTop(2).setPaddingBottom(2).setPaddingLeft(0).setPaddingRight(0);
  const p = left.appendParagraph(districtName);
  p.setAlignment(DocumentApp.HorizontalAlignment.LEFT).setHeading(DocumentApp.ParagraphHeading.NORMAL);
  p.editAsText().setFontSize(10).setForegroundColor("#475569");

  const right = table.getCell(0,1);
  right.setPaddingTop(0).setPaddingBottom(0).setPaddingLeft(0).setPaddingRight(0);
  right.setWidth(180);
  let img = null;
  try {
    if (logoUrl) {
      const blob = UrlFetchApp.fetch(logoUrl).getBlob();
      img = right.insertImage(blob);
    } else if (logoFileId) {
      const blob = DriveApp.getFileById(logoFileId).getBlob();
      img = right.insertImage(blob);
    }
    if (img) {
      const targetH = 28;
      const ratio = img.getWidth() / img.getHeight();
      img.setHeight(targetH).setWidth(Math.round(targetH * ratio));
      right.getChild(0).asParagraph().setAlignment(DocumentApp.HorizontalAlignment.RIGHT);
    }
  } catch (e) {
    // ignore logo errors
  }
}

function addTitle(body, text, colorHex) {
  const h1 = body.appendParagraph(text);
  h1.setHeading(DocumentApp.ParagraphHeading.HEADING1)
    .setAlignment(DocumentApp.HorizontalAlignment.LEFT);
  h1.editAsText().setForegroundColor(colorHex);
}

function addSubtitle(body, text) {
  const p = body.appendParagraph(text);
  p.setHeading(DocumentApp.ParagraphHeading.HEADING3)
   .setAlignment(DocumentApp.HorizontalAlignment.LEFT);
  p.editAsText().setForegroundColor("#334155");
}

function addStatus(body, text) {
  const p = body.appendParagraph(text);
  p.setHeading(DocumentApp.ParagraphHeading.NORMAL);
  p.editAsText().setForegroundColor("#475569").setFontSize(11);
}

function addSection(body, heading, bullets, note) {
  addSubheading(body, heading);
  bullets.forEach(item => {
    const li = body.appendListItem(item);
    li.setGlyphType(DocumentApp.GlyphType.BULLET);
    li.editAsText().setFontSize(12).setForegroundColor("#111827");
  });
  if (note) {
    const n = body.appendParagraph(note);
    n.editAsText().setForegroundColor("#6B7280").setItalic(true).setFontSize(10);
  }
  body.appendParagraph("");
}

function addSubheading(body, text) {
  const h = body.appendParagraph(text);
  h.setHeading(DocumentApp.ParagraphHeading.HEADING2);
  return h;
}

function addTimelineTable(body, stages) {
  const row = [stages.map(s => s)];
  const table = body.appendTable(row);
  styleTable(table, "#E8F0FE", "#2563EB");
}

function addOrgTable(body, rows) {
  const table = body.appendTable(rows);
  styleTable(table, "#F1F5F9", "#94A3B8");
}

function addGridTable(body, rows) {
  const table = body.appendTable(rows);
  styleTable(table, "#FFF7ED", "#FB923C");
}

function styleTable(table, fillHex, borderHex) {
  table.setBorderWidth(0.75).setBorderColor(borderHex);
  for (let r = 0; r < table.getNumRows(); r++) {
    const row = table.getRow(r);
    for (let c = 0; c < row.getNumCells(); c++) {
      const cell = row.getCell(c);
      cell.setBackgroundColor(fillHex);
      cell.setPaddingTop(6).setPaddingBottom(6).setPaddingLeft(8).setPaddingRight(8);
      row.getCell(c).editAsText().setBold(true).setForegroundColor("#0F172A").setFontSize(11);
      row.getCell(c).getChild(0).asParagraph().setAlignment(DocumentApp.HorizontalAlignment.CENTER);
    }
  }
}

function addFooter(body, districtName) {
  body.appendHorizontalRule();
  const p = body.appendParagraph(`${districtName} • ${Utilities.formatDate(new Date(), Session.getScriptTimeZone(), "MMM d, yyyy")}`);
  p.setAlignment(DocumentApp.HorizontalAlignment.RIGHT);
  p.editAsText().setFontSize(9).setForegroundColor("#64748B");
}