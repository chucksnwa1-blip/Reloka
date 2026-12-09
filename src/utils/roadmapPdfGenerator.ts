import { jsPDF } from 'jspdf';
import { PersonalRoadmapData } from './roadmapBuilder';

const DEEP_BLUE: [number, number, number] = [15, 61, 94]; // #0f3d5e
const TEAL: [number, number, number] = [13, 92, 99]; // #0d5c63
const WARM_AMBER: [number, number, number] = [180, 118, 22]; // gentle accent
const INK: [number, number, number] = [30, 41, 59];
const MUTED: [number, number, number] = [100, 116, 139];
const SURFACE: [number, number, number] = [248, 250, 252];
const BORDER: [number, number, number] = [218, 226, 236];

/**
 * Strip unsupported Unicode symbols (emojis, special currency glyphs like ₦/₹)
 * so jsPDF Helvetica never prints garbled boxes or symbols on any phone or laptop.
 */
function safePdfText(input: string): string {
  if (!input) return '';
  return input
    .replace(/₦/g, 'NGN ')
    .replace(/₵/g, 'GHS ')
    .replace(/₹/g, 'INR ')
    .replace(/[•]/g, '-')
    .replace(/[’‘]/g, "'")
    .replace(/[“”]/g, '"')
    .replace(/[—–]/g, '-')
    .replace(/[^\x20-\x7E£€\n]/g, '')
    .replace(/\s{2,}/g, ' ')
    .trim();
}

export interface GeneratedRoadmapPdf {
  fileName: string;
  blob: Blob;
  blobUrl: string;
}

export function generatePersonalRoadmapPDF(data: PersonalRoadmapData): GeneratedRoadmapPdf {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4'
  });

  const pageWidth = doc.internal.pageSize.getWidth(); // 210mm
  const pageHeight = doc.internal.pageSize.getHeight(); // 297mm
  const margin = 16;
  const contentWidth = pageWidth - margin * 2; // 178mm
  const headerBottomY = 24;
  const footerTopY = pageHeight - 18;
  let y = 28;

  const drawContentPageChrome = () => {
    // Top clean Reloka bar
    doc.setFillColor(...DEEP_BLUE);
    doc.rect(0, 0, pageWidth, 16, 'F');
    doc.setFillColor(...TEAL);
    doc.rect(0, 16, pageWidth, 1.8, 'F');

    doc.setTextColor(255, 255, 255);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10.5);
    doc.text('RELOKA  |  MY RELOKA ROADMAP', margin, 10.5);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.setTextColor(220, 235, 245);
    doc.text(safePdfText(`Prepared for ${data.firstName}`), pageWidth - margin, 10.5, { align: 'right' });
  };

  const ensureSpace = (neededHeight: number) => {
    if (y + neededHeight > footerTopY) {
      doc.addPage();
      drawContentPageChrome();
      y = headerBottomY + 4;
    }
  };

  const drawSectionHeading = (numLabel: string, title: string) => {
    ensureSpace(18);
    y += 2;
    doc.setFillColor(...TEAL);
    doc.roundedRect(margin, y, 8, 8, 1.5, 1.5, 'F');
    doc.setTextColor(255, 255, 255);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    doc.text(numLabel, margin + 4, y + 5.6, { align: 'center' });

    doc.setTextColor(...DEEP_BLUE);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(14);
    doc.text(safePdfText(title), margin + 11.5, y + 5.8);

    y += 10.5;
    doc.setDrawColor(...BORDER);
    doc.setLineWidth(0.35);
    doc.line(margin, y, pageWidth - margin, y);
    y += 5;
  };

  const writeParagraph = (
    text: string,
    opts?: { fontSize?: number; bold?: boolean; color?: [number, number, number]; x?: number; maxWidth?: number; lineHeight?: number }
  ) => {
    const fontSize = opts?.fontSize ?? 10.5;
    const lineHeight = opts?.lineHeight ?? 5.1;
    const x = opts?.x ?? margin;
    const maxWidth = opts?.maxWidth ?? contentWidth;
    doc.setFont('helvetica', opts?.bold ? 'bold' : 'normal');
    doc.setFontSize(fontSize);
    doc.setTextColor(...(opts?.color ?? INK));

    const lines: string[] = doc.splitTextToSize(safePdfText(text), maxWidth);
    lines.forEach((line) => {
      ensureSpace(lineHeight + 2);
      doc.text(line, x, y);
      y += lineHeight;
    });
  };

  const drawTickBox = (x: number, boxY: number, checked: boolean) => {
    doc.setDrawColor(...DEEP_BLUE);
    doc.setLineWidth(0.45);
    if (checked) {
      doc.setFillColor(...TEAL);
      doc.roundedRect(x, boxY, 4.4, 4.4, 0.8, 0.8, 'FD');
      doc.setDrawColor(255, 255, 255);
      doc.setLineWidth(0.6);
      doc.line(x + 1.0, boxY + 2.3, x + 1.9, boxY + 3.3);
      doc.line(x + 1.9, boxY + 3.3, x + 3.5, boxY + 1.2);
    } else {
      doc.setFillColor(255, 255, 255);
      doc.roundedRect(x, boxY, 4.4, 4.4, 0.8, 0.8, 'FD');
    }
  };

  // =========================================================
  // 1. COVER PAGE
  // =========================================================
  doc.setFillColor(...DEEP_BLUE);
  doc.rect(0, 0, pageWidth, 88, 'F');
  doc.setFillColor(...TEAL);
  doc.rect(0, 88, pageWidth, 3.5, 'F');

  // Subtle vector geometric accent graphic on right side of cover banner
  doc.setDrawColor(45, 138, 148);
  doc.setLineWidth(0.5);
  doc.circle(pageWidth - 26, 36, 26, 'D');
  doc.circle(pageWidth - 26, 36, 17, 'D');
  // Route journey path inside emblem
  doc.setDrawColor(245, 158, 11);
  doc.setLineWidth(1.1);
  doc.line(pageWidth - 46, 46, pageWidth - 28, 34);
  doc.line(pageWidth - 28, 34, pageWidth - 11, 24);
  doc.setFillColor(255, 255, 255);
  doc.circle(pageWidth - 46, 46, 2.2, 'F');
  doc.setFillColor(94, 234, 212);
  doc.circle(pageWidth - 28, 34, 2.2, 'F');
  doc.setFillColor(245, 158, 11);
  doc.circle(pageWidth - 11, 24, 2.8, 'F');

  // Reloka Logo Emblem
  doc.setFillColor(255, 255, 255);
  doc.roundedRect(margin, 20, 14, 14, 3, 3, 'F');
  doc.setTextColor(...DEEP_BLUE);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(16);
  doc.text('R', margin + 7, 29.8, { align: 'center' });

  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(14);
  doc.text('RELOKA', margin + 18, 26.5);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.setTextColor(200, 224, 240);
  doc.text('Simple Immigration Guide', margin + 18, 32);

  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(26);
  doc.text('My Reloka Roadmap', margin, 54);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(13);
  doc.setTextColor(224, 242, 254);
  doc.text(safePdfText(`Prepared for ${data.firstName}`), margin, 65);
  doc.setFontSize(10.5);
  doc.text(safePdfText(`Date made: ${data.generatedDate}`), margin, 74);

  // Thin warm gold accent underline under cover subtitle
  doc.setDrawColor(245, 158, 11);
  doc.setLineWidth(0.9);
  doc.line(margin, 79, margin + 42, 79);

  // Summary card on cover
  y = 104;
  doc.setFillColor(...SURFACE);
  doc.setDrawColor(...BORDER);
  doc.setLineWidth(0.4);
  doc.roundedRect(margin, y, contentWidth, 56, 3, 3, 'FD');

  doc.setTextColor(...TEAL);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.text('YOUR PERSONAL ROUTE FOCUS', margin + 7, y + 10);

  doc.setTextColor(...DEEP_BLUE);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(16);
  const routeLines: string[] = doc.splitTextToSize(
    safePdfText(`${data.primaryRoute.countryName}: ${data.primaryRoute.pathwayName}`),
    contentWidth - 14
  );
  doc.text(routeLines, margin + 7, y + 19);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(11);
  doc.setTextColor(...INK);
  doc.text(safePdfText(`Match level: ${data.primaryRoute.matchLabel}`), margin + 7, y + 32);
  doc.text(safePdfText(`Starting from: ${data.originName}`), margin + 7, y + 39);
  doc.text(
    safePdfText(
      `Guide status: ${data.primaryRoute.guideStatusLabel}`
    ),
    margin + 7,
    y + 46
  );
  y += 66;

  if (data.isShorterPreviewForComingSoon) {
    doc.setFillColor(254, 243, 199);
    doc.setDrawColor(217, 119, 6);
    doc.roundedRect(margin, y, contentWidth, 24, 2.5, 2.5, 'FD');
    doc.setTextColor(120, 53, 15);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10.5);
    doc.text('Honest Note About This Route:', margin + 5, y + 8);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(10);
    const noteLines = doc.splitTextToSize(
      'This route is currently marked "Basic information. Full guide coming soon." This PDF gives a shorter verified overview. Always check the official government website before taking action.',
      contentWidth - 10
    );
    doc.text(noteLines, margin + 5, y + 14);
    y += 30;
  }

  // What is inside overview on cover
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11.5);
  doc.setTextColor(...DEEP_BLUE);
  doc.text('What you will find inside this roadmap:', margin, y);
  y += 7;
  const coverContents = [
    '1. Where you are starting (your real entered details)',
    '2. Your best 1 to 3 visa routes and what could make your match stronger',
    '3. Your step-by-step road from today to arrival',
    '4. Your personal document checklist with local home-country steps',
    '5. Your clear money plan (fees, savings to show, and monthly income)',
    '6. Visual timeline, scam warnings, next 3 actions, and official links'
  ];
  coverContents.forEach((line) => {
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(10.5);
    doc.setTextColor(...INK);
    doc.text(safePdfText(`- ${line}`), margin + 2, y);
    y += 6.2;
  });

  // Honest footer note on cover
  doc.setFillColor(240, 249, 255);
  doc.setDrawColor(186, 230, 253);
  doc.roundedRect(margin, pageHeight - 46, contentWidth, 22, 2.5, 2.5, 'FD');
  doc.setTextColor(...DEEP_BLUE);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  const coverDisc = doc.splitTextToSize(
    safePdfText(`Made from your own details and official government websites. ${data.disclaimer}`),
    contentWidth - 10
  );
  doc.text(coverDisc, margin + 5, pageHeight - 39);

  // =========================================================
  // CONTENT PAGES START (Page 2)
  // =========================================================
  doc.addPage();
  drawContentPageChrome();
  y = headerBottomY + 2;

  // SECTION 2: WHERE YOU ARE STARTING
  drawSectionHeading('2', 'Where You Are Starting');
  const startingRows: Array<[string, string]> = [
    ['Home country', data.startingPoint.homeCountry],
    ['Age', data.startingPoint.age],
    ['Education', data.startingPoint.education],
    ['Work experience', data.startingPoint.workExperience],
    ['Money / savings entered', data.startingPoint.savings],
    ['Language test score', data.startingPoint.language],
    ['Job offer already in hand', data.startingPoint.jobOffer]
  ];

  const boxHeight = startingRows.length * 8.2 + 6;
  ensureSpace(boxHeight + 6);
  doc.setFillColor(...SURFACE);
  doc.setDrawColor(...BORDER);
  doc.roundedRect(margin, y, contentWidth, boxHeight, 2.5, 2.5, 'FD');
  let rowY = y + 7;
  startingRows.forEach(([label, val], idx) => {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.setTextColor(...MUTED);
    doc.text(safePdfText(label), margin + 5, rowY);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(10.5);
    doc.setTextColor(...INK);
    const valLines = doc.splitTextToSize(safePdfText(val), 108);
    doc.text(valLines[0] || '', margin + 64, rowY);

    if (idx < startingRows.length - 1) {
      doc.setDrawColor(235, 240, 245);
      doc.line(margin + 4, rowY + 2.6, pageWidth - margin - 4, rowY + 2.6);
    }
    rowY += 8.2;
  });
  y += boxHeight + 8;

  // SECTION 3: YOUR BEST ROUTES
  drawSectionHeading('3', 'Your Best Routes (Top 1 to 3)');
  writeParagraph('All match levels below come from the exact details you entered:', {
    fontSize: 10,
    color: MUTED
  });
  y += 2;

  data.topRoutes.forEach((rt, idx) => {
    const reasonLines = doc.splitTextToSize(safePdfText(rt.simpleReason), contentWidth - 12);
    const gapLines = doc.splitTextToSize(
      safePdfText(`What stops a stronger match: ${rt.whatStopsStrongerMatch}`),
      contentWidth - 12
    );
    const cardH = 19 + reasonLines.length * 4.8 + gapLines.length * 4.8;
    ensureSpace(cardH + 5);

    doc.setFillColor(idx === 0 ? 240 : 248, idx === 0 ? 249 : 250, idx === 0 ? 255 : 252);
    doc.setDrawColor(idx === 0 ? 14 : 218, idx === 0 ? 116 : 226, idx === 0 ? 144 : 236);
    doc.roundedRect(margin, y, contentWidth, cardH, 2.5, 2.5, 'FD');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11.5);
    doc.setTextColor(...DEEP_BLUE);
    doc.text(safePdfText(`${idx + 1}. ${rt.countryName} - ${rt.pathwayName}`), margin + 5, y + 7.5);

    // Match badge
    const badgeColor: [number, number, number] =
      rt.matchLabel === 'Strong Match'
        ? [5, 150, 105]
        : rt.matchLabel === 'Possible Match'
        ? [13, 92, 99]
        : rt.matchLabel === 'Needs a job offer first'
        ? WARM_AMBER
        : [100, 116, 139];
    doc.setFillColor(...badgeColor);
    doc.roundedRect(margin + 5, y + 10.2, 46, 5.8, 1.2, 1.2, 'F');
    doc.setTextColor(255, 255, 255);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.text(safePdfText(rt.matchLabel), margin + 28, y + 14.1, { align: 'center' });

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9.5);
    doc.setTextColor(...MUTED);
    doc.text(safePdfText(rt.guideStatusLabel), margin + 55, y + 14.1);

    let innerY = y + 21;
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(10);
    doc.setTextColor(...INK);
    doc.text(reasonLines, margin + 5, innerY);
    innerY += reasonLines.length * 4.8 + 1.5;

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    doc.setTextColor(...WARM_AMBER);
    doc.text(gapLines, margin + 5, innerY);

    y += cardH + 4.5;
  });

  // SECTION 4: YOUR STEP-BY-STEP ROAD
  drawSectionHeading('4', `Your Step-by-Step Road (${data.primaryRoute.pathwayName})`);
  if (data.isShorterPreviewForComingSoon) {
    writeParagraph(
      'Shorter overview shown below because the full 12-step guide for this route is coming soon.',
      { fontSize: 10, bold: true, color: WARM_AMBER }
    );
    y += 2;
  }

  data.steps.forEach((step) => {
    const todoText = step.whatToDo.map((t) => `- ${t}`).join('\n');
    const todoLines: string[] = doc.splitTextToSize(safePdfText(todoText), contentWidth - 14);
    const metaLines = doc.splitTextToSize(
      safePdfText(`Time: ${step.howLongItTakes}   |   Cost: ${step.officialCost} (${step.approxHomeCost})`),
      contentWidth - 14
    );
    const blockH = 19 + todoLines.length * 4.6 + metaLines.length * 4.6;
    ensureSpace(blockH + 5);

    doc.setFillColor(...SURFACE);
    doc.setDrawColor(...BORDER);
    doc.roundedRect(margin, y, contentWidth, blockH, 2.5, 2.5, 'FD');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11);
    doc.setTextColor(...DEEP_BLUE);
    doc.text(safePdfText(`Step ${step.stepNumber}: ${step.title}`), margin + 5, y + 7);

    let sy = y + 12.5;
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9.8);
    doc.setTextColor(...INK);
    doc.text(todoLines, margin + 6, sy);
    sy += todoLines.length * 4.6 + 1.5;

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.2);
    doc.setTextColor(...TEAL);
    doc.text(metaLines, margin + 6, sy);
    sy += metaLines.length * 4.6 + 1;

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.8);
    doc.setTextColor(37, 99, 235);
    const shortUrl = step.officialUrl.length > 76 ? `${step.officialUrl.slice(0, 73)}...` : step.officialUrl;
    doc.textWithLink(safePdfText(`Official website: ${shortUrl}`), margin + 6, sy, { url: step.officialUrl });

    y += blockH + 4;
  });

  // SECTION 5: YOUR DOCUMENT CHECKLIST
  drawSectionHeading('5', `Your Document Checklist (${data.originName})`);
  writeParagraph(
    `Tick each box as you gather your papers in ${data.originName}. Always double-check local steps with official offices.`,
    { fontSize: 10, color: MUTED }
  );
  y += 2;

  data.documentChecklist.forEach((item) => {
    const titleLines = doc.splitTextToSize(safePdfText(item.title), contentWidth - 18);
    const localLines = doc.splitTextToSize(
      safePdfText(`Where to get it: ${item.whereToGetLocally} (${item.statusLabel})`),
      contentWidth - 18
    );
    const rowH = 6 + titleLines.length * 4.7 + localLines.length * 4.5;
    ensureSpace(rowH + 3.5);

    doc.setFillColor(255, 255, 255);
    doc.setDrawColor(...BORDER);
    doc.roundedRect(margin, y, contentWidth, rowH, 2, 2, 'FD');

    drawTickBox(margin + 4, y + 4, item.isChecked);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10.2);
    doc.setTextColor(...DEEP_BLUE);
    doc.text(titleLines, margin + 11.5, y + 6.5);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9.5);
    doc.setTextColor(...MUTED);
    doc.text(localLines, margin + 11.5, y + 6.5 + titleLines.length * 4.7);

    y += rowH + 3;
  });

  // SECTION 6: YOUR MONEY PLAN
  drawSectionHeading('6', 'Your Money Plan');
  writeParagraph(
    `All amounts separate Fees Only (what you pay), Savings to Show (kept in your account), and Monthly Income to Prove. Reference rate date: ${data.moneyPlan.rateDate}.`,
    { fontSize: 10, color: MUTED }
  );
  y += 2;

  // Table header
  ensureSpace(14);
  doc.setFillColor(...DEEP_BLUE);
  doc.rect(margin, y, contentWidth, 8.5, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.2);
  doc.text('Item', margin + 3, y + 5.7);
  doc.text('Type', margin + 68, y + 5.7);
  doc.text('Official Amount', margin + 108, y + 5.7);
  doc.text('Your Currency', margin + 145, y + 5.7);
  y += 8.5;

  data.moneyPlan.items.forEach((row, idx) => {
    const labelLines = doc.splitTextToSize(safePdfText(row.label), 61);
    const officialLines = doc.splitTextToSize(safePdfText(row.officialAmount), 34);
    const homeLines = doc.splitTextToSize(safePdfText(row.approxHomeAmount), 31);
    const maxL = Math.max(labelLines.length, officialLines.length, homeLines.length);
    const rH = Math.max(10, maxL * 4.5 + 4);
    ensureSpace(rH);

    doc.setFillColor(idx % 2 === 0 ? 248 : 255, idx % 2 === 0 ? 250 : 255, idx % 2 === 0 ? 252 : 255);
    doc.setDrawColor(...BORDER);
    doc.rect(margin, y, contentWidth, rH, 'FD');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.2);
    doc.setTextColor(...INK);
    doc.text(labelLines, margin + 3, y + 5);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.setTextColor(...TEAL);
    doc.text(safePdfText(row.categoryTag), margin + 68, y + 5);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.setTextColor(...INK);
    doc.text(officialLines, margin + 108, y + 5);
    doc.text(homeLines, margin + 145, y + 5);

    y += rH;
  });

  // Totals summary box
  ensureSpace(28);
  doc.setFillColor(240, 249, 255);
  doc.setDrawColor(...TEAL);
  doc.roundedRect(margin, y + 3, contentWidth, 23, 2, 2, 'FD');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.8);
  doc.setTextColor(...DEEP_BLUE);
  doc.text(
    safePdfText(`Total fees only: ${data.moneyPlan.totalFeesOnlyOfficial} (${data.moneyPlan.totalFeesOnlyHomeApprox})`),
    margin + 4,
    y + 9.5
  );
  doc.text(
    safePdfText(`Total savings to show: ${data.moneyPlan.totalSavingsToShowOfficial} (${data.moneyPlan.totalSavingsToShowHomeApprox})`),
    margin + 4,
    y + 15.8
  );
  doc.text(
    safePdfText(`Monthly income to prove: ${data.moneyPlan.monthlyIncomeToProveOfficial} (${data.moneyPlan.monthlyIncomeToProveHomeApprox})`),
    margin + 4,
    y + 22.1
  );
  y += 30;

  // SECTION 7: YOUR TIMELINE
  drawSectionHeading('7', 'Your Timeline (From Today to Arrival)');
  ensureSpace(data.timelineStages.length * 18 + 6);
  const lineX = margin + 6;

  data.timelineStages.forEach((stage, idx) => {
    const sumLines = doc.splitTextToSize(safePdfText(stage.summary), contentWidth - 18);
    const stageH = 10 + sumLines.length * 4.5;
    ensureSpace(stageH + 3);

    if (idx < data.timelineStages.length - 1) {
      doc.setDrawColor(...TEAL);
      doc.setLineWidth(0.7);
      doc.line(lineX, y + 4, lineX, y + stageH + 3);
    }

    doc.setFillColor(...DEEP_BLUE);
    doc.circle(lineX, y + 4, 2.8, 'F');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10.5);
    doc.setTextColor(...DEEP_BLUE);
    doc.text(safePdfText(`${stage.stageLabel}: ${stage.title}`), margin + 13, y + 4.8);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    doc.setTextColor(...WARM_AMBER);
    doc.text(safePdfText(stage.waitEstimate), pageWidth - margin, y + 4.8, { align: 'right' });

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9.6);
    doc.setTextColor(...INK);
    doc.text(sumLines, margin + 13, y + 10.2);

    y += stageH + 2;
  });

  // SECTION 8: MISTAKES TO AVOID & SCAMS
  drawSectionHeading('8', 'Mistakes to Avoid & Spotting Fake Agents');
  data.mistakesAndScams.forEach((tip) => {
    writeParagraph(`- ${tip}`, { fontSize: 10.2, lineHeight: 5 });
    y += 1.5;
  });

  // SECTION 9: NEXT 3 ACTIONS THIS WEEK
  drawSectionHeading('9', 'Your Next 3 Actions This Week');
  data.next3ActionsThisWeek.forEach((act) => {
    const lines = doc.splitTextToSize(safePdfText(act), contentWidth - 10);
    const boxH = lines.length * 5 + 5;
    ensureSpace(boxH + 3);
    doc.setFillColor(240, 253, 250);
    doc.setDrawColor(153, 246, 228);
    doc.roundedRect(margin, y, contentWidth, boxH, 2, 2, 'FD');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10.2);
    doc.setTextColor(...DEEP_BLUE);
    doc.text(lines, margin + 4, y + 5.8);
    y += boxH + 3;
  });

  // SECTION 10: OFFICIAL SOURCES
  drawSectionHeading('10', 'Official Sources & Checking Outdated Info');
  data.sources.forEach((src) => {
    const titleLines = doc.splitTextToSize(safePdfText(`${src.title} (Checked on: ${src.checkedOn})`), contentWidth - 4);
    ensureSpace(titleLines.length * 4.8 + 7);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    doc.setTextColor(...INK);
    doc.text(titleLines, margin, y);
    y += titleLines.length * 4.8;

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.8);
    doc.setTextColor(37, 99, 235);
    const displayUrl = src.url.length > 82 ? `${src.url.slice(0, 79)}...` : src.url;
    doc.textWithLink(safePdfText(displayUrl), margin, y, { url: src.url });
    y += 6;
  });

  ensureSpace(16);
  doc.setFillColor(254, 243, 199);
  doc.setDrawColor(252, 211, 77);
  doc.roundedRect(margin, y, contentWidth, 14, 2, 2, 'FD');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.setTextColor(120, 53, 15);
  doc.text('See an old fee or broken link?', margin + 4, y + 5.5);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(37, 99, 235);
  doc.textWithLink(
    'Report outdated information (email chucksnwa1@gmail.com)',
    margin + 4,
    y + 10.8,
    { url: 'mailto:chucksnwa1@gmail.com?subject=Reloka%20Roadmap%20Outdated%20Information' }
  );
  y += 19;

  // SECTION 11: DISCLAIMER IN PLAIN WORDS
  drawSectionHeading('11', 'Important Disclaimer');
  ensureSpace(24);
  doc.setFillColor(...SURFACE);
  doc.setDrawColor(...DEEP_BLUE);
  const discLines = doc.splitTextToSize(safePdfText(data.disclaimer), contentWidth - 10);
  const dH = discLines.length * 5.2 + 8;
  doc.roundedRect(margin, y, contentWidth, dH, 2.5, 2.5, 'FD');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10.5);
  doc.setTextColor(...DEEP_BLUE);
  doc.text(discLines, margin + 5, y + 6.5);

  // Add "Page X of Y" footer on EVERY page
  const totalPages = doc.getNumberOfPages();
  for (let p = 1; p <= totalPages; p++) {
    doc.setPage(p);
    doc.setDrawColor(...BORDER);
    doc.setLineWidth(0.3);
    doc.line(margin, pageHeight - 13, pageWidth - margin, pageHeight - 13);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.5);
    doc.setTextColor(...MUTED);
    doc.text(
      safePdfText(`Reloka  |  My Reloka Roadmap  |  Page ${p} of ${totalPages}`),
      pageWidth / 2,
      pageHeight - 8,
      { align: 'center' }
    );
  }

  const safeFileFirstName = data.firstName.replace(/[^a-zA-Z0-9]/g, '_') || 'My';
  const fileName = `My_Reloka_Roadmap_${safeFileFirstName}_${data.primaryRoute.countryCode}.pdf`;
  const blob = doc.output('blob');
  const blobUrl = URL.createObjectURL(blob);

  return { fileName, blob, blobUrl };
}

/**
 * Triggers a clean browser PDF download on Android, iPhone (iOS Safari), and desktop laptops.
 */
export function triggerRoadmapPdfDownload(generated: GeneratedRoadmapPdf) {
  const link = document.createElement('a');
  link.href = generated.blobUrl;
  link.download = generated.fileName;
  link.rel = 'noopener noreferrer';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
