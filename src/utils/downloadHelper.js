import { CONTACT_INFO, CATEGORIES } from '../data/catalogue';
import {
  SINDHU_LOGO_JPEG_BASE64,
  SINDHU_LOGO_JPEG_WIDTH,
  SINDHU_LOGO_JPEG_HEIGHT,
} from './sindhuLogoPdf';

const PAGE_MARGIN_X = 36;
const PAGE_RIGHT_X = 559;
const CONTENT_WIDTH = PAGE_RIGHT_X - PAGE_MARGIN_X; // 523pt

// Deep navy (#1B1E5B) matching SINDHU official quotation stationery
const NAVY_RGB = '0.106 0.118 0.357';
const SLATE_900_RGB = '0.059 0.090 0.165';
const SLATE_700_RGB = '0.200 0.255 0.333';
const SLATE_600_RGB = '0.278 0.333 0.412';
const SLATE_500_RGB = '0.392 0.455 0.545';
const TINT_BG_RGB = '0.969 0.976 0.992';
const CARD_BORDER_RGB = '0.863 0.890 0.949';
const GRID_BORDER_RGB = '0.886 0.910 0.941';

let cachedLogoBytes = null;

function getLogoJpegBytes() {
  if (cachedLogoBytes) return cachedLogoBytes;
  const bin = atob(SINDHU_LOGO_JPEG_BASE64);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) {
    bytes[i] = bin.charCodeAt(i);
  }
  cachedLogoBytes = bytes;
  return bytes;
}

function normalizePdfText(str) {
  return String(str ?? '')
    .replace(/[\u2013\u2014\u2212]/g, '-')
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201C\u201D]/g, '"')
    .replace(/[\u2022\u00B7]/g, '|')
    .replace(/\u00D7/g, 'x')
    .replace(/\u00B0/g, ' deg ')
    .replace(/[\u03A9\u2126]/g, ' Ohm')
    .replace(/\u00B2/g, '2')
    .replace(/[^\x20-\x7E]/g, ' ')
    .replace(/ {2,}/g, ' ')
    .trim();
}

function escapePdfText(str) {
  return normalizePdfText(str)
    .replace(/\\/g, '\\\\')
    .replace(/\(/g, '\\(')
    .replace(/\)/g, '\\)');
}

function estimateCharFactor(ch) {
  if ("iljI!.,:;'| ".includes(ch)) return 0.29;
  if ('frt()[]{}/-"'.includes(ch)) return 0.37;
  if ('MWmw@%&'.includes(ch)) return 0.90;
  if ('ABCDGHKNOQRUVXYZ'.includes(ch)) return 0.72;
  if ('EFLPQSTJ'.includes(ch) || (ch >= '0' && ch <= '9')) return 0.58;
  return 0.54;
}

function measureTextWidthPt(text, fontSize, isBold = false) {
  const clean = normalizePdfText(text);
  let factorSum = 0;
  for (let i = 0; i < clean.length; i++) {
    factorSum += estimateCharFactor(clean[i]);
  }
  const boldMul = isBold ? 1.07 : 1.0;
  return factorSum * fontSize * boldMul * 1.04;
}

function wrapTextToWidth(text, maxWidthPt, fontSize, isBold = false) {
  const clean = normalizePdfText(text);
  if (!clean) return ['-'];

  // Split by whitespace first so spaced hyphens/slashes ("A - B", "1P / 2P") keep spaces,
  // while unspaced segments ("A-B", "BCL/AUC") can still wrap at '-' or '/' without adding spaces.
  const spaceWords = clean.split(/\s+/).filter(Boolean);
  const tokens = [];
  for (const word of spaceWords) {
    const parts = word.split(/([/-])/);
    for (let i = 0; i < parts.length; i++) {
      const part = parts[i];
      if (!part) continue;
      if ((part === '-' || part === '/') && tokens.length > 0 && i > 0 && parts[i - 1]) {
        tokens[tokens.length - 1].text += part;
        if (i < parts.length - 1 && parts[i + 1]) {
          tokens[tokens.length - 1].joinNoSpace = true;
        }
      } else {
        const hasNextPart = i < parts.length - 1 && Boolean(parts[i + 1]);
        tokens.push({ text: part, joinNoSpace: (part === '-' || part === '/') && hasNextPart });
      }
    }
  }

  const lines = [];
  let current = '';
  let currentJoinNoSpace = false;

  const pushCurrent = () => {
    if (current) {
      lines.push(current.trim());
      current = '';
      currentJoinNoSpace = false;
    }
  };

  for (const tok of tokens) {
    const sep = current && !currentJoinNoSpace ? ' ' : '';
    const candidate = `${current}${sep}${tok.text}`;

    if (measureTextWidthPt(candidate, fontSize, isBold) <= maxWidthPt) {
      current = candidate;
      currentJoinNoSpace = tok.joinNoSpace;
      continue;
    }

    if (current) {
      pushCurrent();
    }

    if (measureTextWidthPt(tok.text, fontSize, isBold) <= maxWidthPt) {
      current = tok.text;
      currentJoinNoSpace = tok.joinNoSpace;
    } else {
      let chunk = '';
      for (const ch of tok.text) {
        if (measureTextWidthPt(chunk + ch, fontSize, isBold) > maxWidthPt && chunk) {
          lines.push(chunk);
          chunk = ch;
        } else {
          chunk += ch;
        }
      }
      current = chunk;
      currentJoinNoSpace = tok.joinNoSpace;
    }
  }

  pushCurrent();
  return lines.length > 0 ? lines : ['-'];
}

function fitSingleLineToWidth(text, maxWidthPt, fontSize, isBold = false) {
  const clean = normalizePdfText(text);
  if (measureTextWidthPt(clean, fontSize, isBold) <= maxWidthPt) return clean;
  let out = '';
  for (const ch of clean) {
    if (measureTextWidthPt(`${out}${ch}...`, fontSize, isBold) > maxWidthPt) break;
    out += ch;
  }
  return out ? `${out}...` : clean.slice(0, 12);
}

function createPdfBlobFromPages(pageStreams, includeLogo = true) {
  const pageCount = pageStreams.length;
  const logoBytes = includeLogo ? getLogoJpegBytes() : null;
  const firstPageObjId = logoBytes ? 6 : 5;
  const pageObjIds = [];
  for (let i = 0; i < pageCount; i++) {
    pageObjIds.push(firstPageObjId + i * 2);
  }

  const totalObjects = (firstPageObjId - 1) + pageCount * 2;
  const chunks = [];
  const offsets = new Array(totalObjects + 1).fill(0);
  let bytePos = 0;

  const pushStr = (s) => {
    chunks.push(s);
    bytePos += s.length;
  };
  const pushBytes = (u8) => {
    chunks.push(u8);
    bytePos += u8.byteLength;
  };
  const pushTextObj = (id, body) => {
    offsets[id] = bytePos;
    pushStr(`${id} 0 obj\n${body}\nendobj\n`);
  };

  pushStr('%PDF-1.4\n');
  pushBytes(new Uint8Array([0x25, 0xE2, 0xE3, 0xCF, 0xD3, 0x0A]));

  pushTextObj(1, '<< /Type /Catalog /Pages 2 0 R >>');
  pushTextObj(2, `<< /Type /Pages /Kids [${pageObjIds.map((id) => `${id} 0 R`).join(' ')}] /Count ${pageCount} >>`);
  pushTextObj(3, '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>');
  pushTextObj(4, '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>');

  if (logoBytes) {
    offsets[5] = bytePos;
    pushStr(
      `5 0 obj\n<< /Type /XObject /Subtype /Image /Width ${SINDHU_LOGO_JPEG_WIDTH} /Height ${SINDHU_LOGO_JPEG_HEIGHT} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${logoBytes.byteLength} >>\nstream\n`
    );
    pushBytes(logoBytes);
    pushStr('\nendstream\nendobj\n');
  }

  const xObjectDict = logoBytes ? ' /XObject << /Im1 5 0 R >>' : '';
  for (let i = 0; i < pageCount; i++) {
    const pageId = firstPageObjId + i * 2;
    const streamId = pageId + 1;
    const streamContent = pageStreams[i].join('\n');

    pushTextObj(
      pageId,
      `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 3 0 R /F2 4 0 R >>${xObjectDict} >> /Contents ${streamId} 0 R >>`
    );
    pushTextObj(
      streamId,
      `<< /Length ${streamContent.length} >>\nstream\n${streamContent}\nendstream`
    );
  }

  const xrefOffset = bytePos;
  pushStr(`xref\n0 ${totalObjects + 1}\n`);
  pushStr('0000000000 65535 f \n');
  for (let i = 1; i <= totalObjects; i++) {
    pushStr(`${String(offsets[i]).padStart(10, '0')} 00000 n \n`);
  }
  pushStr(`trailer\n<< /Size ${totalObjects + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`);

  return new Blob(chunks, { type: 'application/pdf' });
}

function triggerBlobDownload(blob, filename) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.style.display = 'none';
  document.body.appendChild(a);
  a.click();
  setTimeout(() => {
    if (a.parentNode) document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }, 10000);
}

function addSindhuLetterhead(cmds, rightTitle = 'QUOTATION ENQUIRY') {
  // Embed crisp SINDHU logo (width ~239pt, height 50pt) on white header
  const drawH = 48;
  const drawW = (drawH * SINDHU_LOGO_JPEG_WIDTH) / SINDHU_LOGO_JPEG_HEIGHT;
  cmds.push(`q ${drawW.toFixed(2)} 0 0 ${drawH.toFixed(2)} ${PAGE_MARGIN_X} 762 cm /Im1 Do Q`);

  // Categories tagline below logo
  cmds.push(
    `BT /F1 8.5 Tf ${SLATE_600_RGB} rg ${PAGE_MARGIN_X + 2} 746 Td (${escapePdfText('Electrical  |  Plumbing  |  Sanitary  |  Agri  |  Home Automation')}) Tj ET`
  );

  // Subtle vertical separator beside contact block
  cmds.push('0.835 0.871 0.922 RG 0.7 w 374 758 m 374 810 l S');

  // Right contact info block
  cmds.push(`BT /F2 10.5 Tf ${NAVY_RGB} rg 388 801 Td (${escapePdfText(rightTitle)}) Tj ET`);
  cmds.push(`BT /F1 8.8 Tf ${SLATE_700_RGB} rg 388 786 Td (${escapePdfText(CONTACT_INFO.phone1)}) Tj ET`);
  cmds.push(`BT /F1 8.8 Tf ${SLATE_700_RGB} rg 388 774 Td (${escapePdfText(CONTACT_INFO.whatsapp)}) Tj ET`);
  cmds.push(`BT /F1 8.5 Tf ${SLATE_700_RGB} rg 388 762 Td (${escapePdfText(CONTACT_INFO.email)}) Tj ET`);

  // Deep navy bottom rule closing the letterhead
  cmds.push(`${NAVY_RGB} rg`);
  cmds.push(`${PAGE_MARGIN_X} 731 ${CONTENT_WIDTH} 2.2 re f`);
}

function addStationeryFooter(cmds, pageNum, totalPages) {
  cmds.push(`${NAVY_RGB} RG 1 w ${PAGE_MARGIN_X} 48 m ${PAGE_RIGHT_X} 48 l S`);
  cmds.push(`BT /F2 8.5 Tf ${NAVY_RGB} rg ${PAGE_MARGIN_X} 33 Td (N-SINE GROUP OF INDUSTRIES) Tj ET`);
  const pageLabel = `${pageNum} / ${totalPages}`;
  const labelW = measureTextWidthPt(pageLabel, 8.5, false);
  cmds.push(`BT /F1 8.5 Tf ${SLATE_600_RGB} rg ${(PAGE_RIGHT_X - labelW).toFixed(1)} 33 Td (${escapePdfText(pageLabel)}) Tj ET`);
}

export function downloadDocument(item) {
  const category = CATEGORIES.find((c) => c.id === item.categoryId);
  const cmds = [];
  addSindhuLetterhead(cmds, String(item.type || 'CATALOGUE').toUpperCase());

  let y = 702;
  cmds.push('0.906 0.945 0.988 rg');
  cmds.push(`${PAGE_MARGIN_X} ${y - 6} 150 20 re f`);
  cmds.push(`BT /F2 10 Tf ${NAVY_RGB} rg ${PAGE_MARGIN_X + 8} ${y} Td (${escapePdfText(String(item.type || '').toUpperCase())}) Tj ET`);
  y -= 30;

  for (const line of wrapTextToWidth(item.title, CONTENT_WIDTH, 18, true)) {
    cmds.push(`BT /F2 18 Tf ${NAVY_RGB} rg ${PAGE_MARGIN_X} ${y} Td (${escapePdfText(line)}) Tj ET`);
    y -= 24;
  }

  y -= 4;
  cmds.push(`BT /F1 10 Tf ${SLATE_600_RGB} rg ${PAGE_MARGIN_X} ${y} Td (${escapePdfText(`Brand: ${item.brand} | Category: ${item.category} | Edition: ${item.updated}`)}) Tj ET`);
  y -= 22;

  for (const line of wrapTextToWidth(item.summary, CONTENT_WIDTH, 11, false)) {
    cmds.push(`BT /F1 11 Tf ${SLATE_900_RGB} rg ${PAGE_MARGIN_X} ${y} Td (${escapePdfText(line)}) Tj ET`);
    y -= 16;
  }

  y -= 14;
  const highlights = item.highlights || [];
  const boxHeight = Math.max(60, 32 + highlights.length * 16);
  cmds.push(`${TINT_BG_RGB} rg`);
  cmds.push(`${PAGE_MARGIN_X} ${y - boxHeight + 16} ${CONTENT_WIDTH} ${boxHeight} re f`);
  cmds.push(`${CARD_BORDER_RGB} RG 1 w`);
  cmds.push(`${PAGE_MARGIN_X} ${y - boxHeight + 16} ${CONTENT_WIDTH} ${boxHeight} re S`);
  cmds.push(`BT /F2 12 Tf ${NAVY_RGB} rg ${PAGE_MARGIN_X + 14} ${y - 4} Td (Key Specifications & Highlights) Tj ET`);
  y -= 24;
  for (const h of highlights) {
    cmds.push(`BT /F1 10.5 Tf ${SLATE_900_RGB} rg ${PAGE_MARGIN_X + 20} ${y} Td (${escapePdfText(`- ${h}`)}) Tj ET`);
    y -= 16;
  }

  if (category && category.subcategories.length > 0) {
    y -= 28;
    cmds.push(`BT /F2 12 Tf ${NAVY_RGB} rg ${PAGE_MARGIN_X} ${y} Td (${escapePdfText(`${category.name} - Product Range (${category.subcategories.length} Types)`)}) Tj ET`);
    y -= 18;
    for (let i = 0; i < category.subcategories.length; i++) {
      if (y < 70) break;
      const sub = category.subcategories[i];
      const num = String(i + 1).padStart(2, '0');
      const line = fitSingleLineToWidth(`${num}. ${sub.name}${sub.desc ? ` - ${sub.desc}` : ''}`, CONTENT_WIDTH - 10, 10, false);
      cmds.push(`BT /F1 10 Tf ${SLATE_700_RGB} rg ${PAGE_MARGIN_X + 4} ${y} Td (${escapePdfText(line)}) Tj ET`);
      y -= 15;
    }
  }

  addStationeryFooter(cmds, 1, 1);
  triggerBlobDownload(createPdfBlobFromPages([cmds], true), `${item.id}.pdf`);
}

function drawTableHeader(cmds, y, cols) {
  const headers = [
    { label: '#', align: 'center' },
    { label: 'MODEL / CODE', align: 'left' },
    { label: 'PRODUCT DESCRIPTION', align: 'left' },
    { label: 'RATING / VARIANT', align: 'left' },
    { label: 'QTY', align: 'center' },
  ];
  const headerH = 24;
  cmds.push(`${NAVY_RGB} rg`);
  cmds.push(`${PAGE_MARGIN_X} ${y - headerH} ${CONTENT_WIDTH} ${headerH} re f`);

  headers.forEach((h, idx) => {
    const colLeft = cols[idx];
    const colWidth = cols[idx + 1] - cols[idx];
    const textX = h.align === 'center'
      ? colLeft + (colWidth - measureTextWidthPt(h.label, 8.5, true)) / 2
      : colLeft + 6;
    cmds.push(`BT /F2 8.5 Tf 1 1 1 rg ${textX.toFixed(1)} ${y - 15.5} Td (${escapePdfText(h.label)}) Tj ET`);
  });

  return y - headerH;
}

function drawInfoCardField(cmds, labelX, valX, maxValWidth, rowBaselineY, dividerY, boxRightX, label, value, fontSize = 8.8) {
  cmds.push(`BT /F2 7.5 Tf ${SLATE_500_RGB} rg ${labelX} ${rowBaselineY} Td (${escapePdfText(label)}) Tj ET`);
  if (value && value !== '-') {
    const fitted = fitSingleLineToWidth(value, maxValWidth, fontSize, false);
    cmds.push(`BT /F1 ${fontSize} Tf ${SLATE_900_RGB} rg ${valX} ${rowBaselineY} Td (${escapePdfText(fitted)}) Tj ET`);
  }
  if (dividerY !== null) {
    cmds.push(`0.898 0.922 0.961 RG 0.5 w ${labelX} ${dividerY} m ${boxRightX} ${dividerY} l S`);
  }
}

export function buildEnquiryListPdf(items, meta = {}) {
  // Column boundaries (total 523pt from x=36 to x=559):
  // # (32) | MODEL / CODE (126) | PRODUCT DESCRIPTION (202) | RATING / VARIANT (118) | QTY (45)
  const cols = [36, 68, 194, 396, 514, 559];
  const pageStreams = [];
  let cmds = [];
  addSindhuLetterhead(cmds, 'QUOTATION ENQUIRY');

  const today = new Date().toISOString().slice(0, 10);
  const refId = meta.refId || `ENQ-${today.replace(/-/g, '')}`;

  // Document Title (left) & Date / RFQ Ref (right)
  cmds.push(`BT /F2 15.5 Tf ${NAVY_RGB} rg ${PAGE_MARGIN_X} 702 Td (PRODUCT ENQUIRY /) Tj ET`);
  cmds.push(`BT /F2 15.5 Tf ${NAVY_RGB} rg ${PAGE_MARGIN_X} 683 Td (QUOTATION FORM) Tj ET`);

  cmds.push(`BT /F2 7.8 Tf ${SLATE_500_RGB} rg 398 705 Td (DATE) Tj ET`);
  cmds.push(`BT /F2 9 Tf ${SLATE_900_RGB} rg 454 705 Td (${escapePdfText(today)}) Tj ET`);
  cmds.push(`${CARD_BORDER_RGB} RG 0.6 w 398 698 m ${PAGE_RIGHT_X} 698 l S`);

  cmds.push(`BT /F2 7.8 Tf ${SLATE_500_RGB} rg 398 685 Td (RFQ REF.) Tj ET`);
  cmds.push(`BT /F2 9 Tf ${NAVY_RGB} rg 454 685 Td (${escapePdfText(refId)}) Tj ET`);
  cmds.push(`${CARD_BORDER_RGB} RG 0.6 w 398 678 m ${PAGE_RIGHT_X} 678 l S`);

  // Customer Details & Project Delivery Info Cards (254pt wide each)
  const cardTopY = 662;
  const cardH = 86;
  const cardBottomY = cardTopY - cardH;
  const leftCardX = PAGE_MARGIN_X;
  const rightCardX = PAGE_MARGIN_X + 254 + 15; // 305

  cmds.push(`${TINT_BG_RGB} rg`);
  cmds.push(`${leftCardX} ${cardBottomY} 254 ${cardH} re f`);
  cmds.push(`${rightCardX} ${cardBottomY} 254 ${cardH} re f`);
  cmds.push(`${CARD_BORDER_RGB} RG 0.8 w`);
  cmds.push(`${leftCardX} ${cardBottomY} 254 ${cardH} re S`);
  cmds.push(`${rightCardX} ${cardBottomY} 254 ${cardH} re S`);

  cmds.push(`BT /F2 8.8 Tf ${NAVY_RGB} rg ${leftCardX + 10} 646 Td (CUSTOMER / ENQUIRY DETAILS) Tj ET`);
  drawInfoCardField(cmds, leftCardX + 10, leftCardX + 62, 182, 628, 621, leftCardX + 244, 'NAME', meta.fullName || '');
  drawInfoCardField(cmds, leftCardX + 10, leftCardX + 62, 182, 608, 601, leftCardX + 244, 'PHONE', meta.phone || '');
  drawInfoCardField(cmds, leftCardX + 10, leftCardX + 62, 182, 588, null, leftCardX + 244, 'EMAIL', meta.email || '', 8.4);

  cmds.push(`BT /F2 8.8 Tf ${NAVY_RGB} rg ${rightCardX + 10} 646 Td (PROJECT / DELIVERY INFO) Tj ET`);
  drawInfoCardField(cmds, rightCardX + 10, rightCardX + 70, 174, 628, 621, rightCardX + 244, 'COMPANY', meta.company || '');
  drawInfoCardField(cmds, rightCardX + 10, rightCardX + 70, 174, 608, 601, rightCardX + 244, 'SEGMENT', meta.projectType || '');
  drawInfoCardField(cmds, rightCardX + 10, rightCardX + 70, 174, 588, null, rightCardX + 244, 'CITY', meta.city || '');

  let y = 558;
  y = drawTableHeader(cmds, y, cols);

  const lineLeading = 10.5;
  const bottomLimit = 122;
  let totalUnits = 0;

  // Render actual items cleanly across 1 or more pages
  for (let i = 0; i < items.length; i++) {
    const item = items[i];
    const prod = item.product || item;
    const qty = Number(item.quantity) || 1;
    totalUnits += qty;

    const rawModel = item.selectedModelNumber || prod.modelNumber || '-';
    const rawName = prod.name || '-';
    const rawSpec = [item.variantSummary, item.specNote].filter(Boolean).join(' | ') || prod.wattage || prod.wattageOptions || '-';
    const formattedSpec = Array.isArray(rawSpec) ? rawSpec.join(', ') : rawSpec;

    const modelLines = wrapTextToWidth(rawModel, cols[2] - cols[1] - 12, 8, false);
    const nameLines = wrapTextToWidth(rawName, cols[3] - cols[2] - 12, 8.5, true);
    const specLines = wrapTextToWidth(formattedSpec, cols[4] - cols[3] - 12, 8, false);

    const maxLines = Math.max(modelLines.length, nameLines.length, specLines.length, 1);
    const rowH = Math.max(22, maxLines * lineLeading + 11);

    if (y - rowH < bottomLimit) {
      pageStreams.push(cmds);
      cmds = [];
      addSindhuLetterhead(cmds, 'QUOTATION ENQUIRY (CONT.)');
      y = 716;
      y = drawTableHeader(cmds, y, cols);
    }

    const rowY = y - rowH;

    if (i % 2 === 1) {
      cmds.push(`${TINT_BG_RGB} rg`);
      cmds.push(`${PAGE_MARGIN_X} ${rowY} ${CONTENT_WIDTH} ${rowH} re f`);
    }

    cmds.push(`${GRID_BORDER_RGB} RG 0.6 w`);
    cmds.push(`${PAGE_MARGIN_X} ${rowY} ${CONTENT_WIDTH} ${rowH} re S`);
    for (let c = 1; c < cols.length - 1; c++) {
      cmds.push(`${cols[c]} ${rowY} m ${cols[c]} ${rowY + rowH} l S`);
    }

    const snoText = String(i + 1);
    const qtyText = String(qty);
    const centerBaselineY = rowY + rowH / 2 - 3;
    const singleOrTopY = maxLines === 1 ? centerBaselineY : y - 13.5;

    const snoX = cols[0] + (cols[1] - cols[0] - measureTextWidthPt(snoText, 8.5, false)) / 2;
    const qtyX = cols[4] + (cols[5] - cols[4] - measureTextWidthPt(qtyText, 9, true)) / 2;

    cmds.push(`BT /F1 8.5 Tf ${SLATE_600_RGB} rg ${snoX.toFixed(1)} ${singleOrTopY.toFixed(1)} Td (${escapePdfText(snoText)}) Tj ET`);

    modelLines.forEach((line, li) => {
      const ly = singleOrTopY - li * lineLeading;
      cmds.push(`BT /F1 8 Tf ${SLATE_600_RGB} rg ${cols[1] + 6} ${ly.toFixed(1)} Td (${escapePdfText(line)}) Tj ET`);
    });

    nameLines.forEach((line, li) => {
      const ly = singleOrTopY - li * lineLeading;
      cmds.push(`BT /F2 8.5 Tf ${SLATE_900_RGB} rg ${cols[2] + 6} ${ly.toFixed(1)} Td (${escapePdfText(line)}) Tj ET`);
    });

    specLines.forEach((line, li) => {
      const ly = singleOrTopY - li * lineLeading;
      cmds.push(`BT /F1 8 Tf ${SLATE_700_RGB} rg ${cols[3] + 6} ${ly.toFixed(1)} Td (${escapePdfText(line)}) Tj ET`);
    });

    cmds.push(`BT /F2 9 Tf ${NAVY_RGB} rg ${qtyX.toFixed(1)} ${singleOrTopY.toFixed(1)} Td (${escapePdfText(qtyText)}) Tj ET`);

    y -= rowH;
  }

  // Pad remaining grid rows cleanly up to 12 on Page 1 while leaving room for Totals box
  const blankRowH = 22;
  for (let i = items.length; i < 12; i++) {
    if (y - blankRowH < bottomLimit) break;
    const rowY = y - blankRowH;
    if (i % 2 === 1) {
      cmds.push(`${TINT_BG_RGB} rg`);
      cmds.push(`${PAGE_MARGIN_X} ${rowY} ${CONTENT_WIDTH} ${blankRowH} re f`);
    }
    cmds.push(`${GRID_BORDER_RGB} RG 0.6 w`);
    cmds.push(`${PAGE_MARGIN_X} ${rowY} ${CONTENT_WIDTH} ${blankRowH} re S`);
    for (let c = 1; c < cols.length - 1; c++) {
      cmds.push(`${cols[c]} ${rowY} m ${cols[c]} ${rowY + blankRowH} l S`);
    }
    const snoText = String(i + 1);
    const snoX = cols[0] + (cols[1] - cols[0] - measureTextWidthPt(snoText, 8.5, false)) / 2;
    cmds.push(`BT /F1 8.5 Tf ${SLATE_500_RGB} rg ${snoX.toFixed(1)} ${(rowY + blankRowH / 2 - 3).toFixed(1)} Td (${escapePdfText(snoText)}) Tj ET`);
    y -= blankRowH;
  }

  // Summary box + Additional Notes above footer
  const noteLines = meta.notes ? wrapTextToWidth(meta.notes, 290, 8.5, false).slice(0, 3) : [];
  const summaryNeeded = Math.max(58, noteLines.length * 12 + 26);
  if (y - summaryNeeded < 58) {
    pageStreams.push(cmds);
    cmds = [];
    addSindhuLetterhead(cmds, 'QUOTATION SUMMARY');
    y = 716;
  }

  y -= 14;
  const totalsBoxX = 355;
  const totalsBoxW = PAGE_RIGHT_X - totalsBoxX; // 204pt
  const totalsBoxH = 44;
  const totalsBottomY = y - totalsBoxH;

  cmds.push(`${TINT_BG_RGB} rg`);
  cmds.push(`${totalsBoxX} ${totalsBottomY} ${totalsBoxW} ${totalsBoxH} re f`);
  cmds.push(`${CARD_BORDER_RGB} RG 0.8 w`);
  cmds.push(`${totalsBoxX} ${totalsBottomY} ${totalsBoxW} ${totalsBoxH} re S`);
  cmds.push(`0.898 0.922 0.961 RG 0.5 w ${totalsBoxX + 10} ${y - 22} m ${PAGE_RIGHT_X - 10} ${y - 22} l S`);

  cmds.push(`BT /F2 8 Tf ${SLATE_600_RGB} rg ${totalsBoxX + 12} ${y - 14} Td (TOTAL LINE ITEMS) Tj ET`);
  const lineCountStr = String(items.length);
  const lineCountX = PAGE_RIGHT_X - 12 - measureTextWidthPt(lineCountStr, 9.5, true);
  cmds.push(`BT /F2 9.5 Tf ${NAVY_RGB} rg ${lineCountX.toFixed(1)} ${y - 14} Td (${escapePdfText(lineCountStr)}) Tj ET`);

  cmds.push(`BT /F2 8 Tf ${SLATE_600_RGB} rg ${totalsBoxX + 12} ${y - 34} Td (TOTAL UNITS) Tj ET`);
  const totalUnitsStr = String(totalUnits);
  const totalUnitsX = PAGE_RIGHT_X - 12 - measureTextWidthPt(totalUnitsStr, 9.5, true);
  cmds.push(`BT /F2 9.5 Tf ${NAVY_RGB} rg ${totalUnitsX.toFixed(1)} ${y - 34} Td (${escapePdfText(totalUnitsStr)}) Tj ET`);

  if (noteLines.length > 0) {
    cmds.push(`BT /F2 8.5 Tf ${NAVY_RGB} rg ${PAGE_MARGIN_X} ${y - 10} Td (ADDITIONAL NOTES:) Tj ET`);
    noteLines.forEach((nl, idx) => {
      cmds.push(`BT /F1 8.5 Tf ${SLATE_700_RGB} rg ${PAGE_MARGIN_X} ${y - 23 - idx * 11} Td (${escapePdfText(nl)}) Tj ET`);
    });
  }

  pageStreams.push(cmds);
  pageStreams.forEach((pageCmds, idx) => addStationeryFooter(pageCmds, idx + 1, pageStreams.length));

  return {
    blob: createPdfBlobFromPages(pageStreams, true),
    filename: `${refId.toLowerCase()}.pdf`,
    refId,
  };
}

export function downloadEnquiryListPdf(items, meta = {}) {
  const { blob, filename } = buildEnquiryListPdf(items, meta);
  triggerBlobDownload(blob, filename);
  return filename;
}

export function sendEnquiryPdfViaWhatsApp(items, meta = {}) {
  const companyWhatsapp = '917386014400';
  const today = new Date().toISOString().slice(0, 10);
  const refId = meta.refId || `ENQ-${today.replace(/-/g, '')}`;

  let filename = `${refId.toLowerCase()}.pdf`;
  let pdfError = null;

  try {
    const built = buildEnquiryListPdf(items, meta);
    filename = built.filename;
    triggerBlobDownload(built.blob, built.filename);
  } catch (err) {
    pdfError = err?.message || 'Unable to generate PDF automatically.';
  }

  const totalUnits = items.reduce((sum, i) => sum + (Number(i.quantity) || 1), 0);
  const itemLines = items
    .map((i, idx) => {
      const prod = i.product || i;
      const qty = Number(i.quantity) || 1;
      const modelCode = i.selectedModelNumber || prod.modelNumber;
      const rawSpec = [i.variantSummary, i.specNote].filter(Boolean).join(' • ') || prod.wattage || prod.wattageOptions || 'Standard';
      const spec = Array.isArray(rawSpec) ? rawSpec.join(', ') : rawSpec;
      const modelPart = modelCode ? ` [${modelCode}]` : '';
      return `${idx + 1}. ${prod.name}${modelPart} (${spec}) - Qty: ${qty}`;
    })
    .join('\n');

  const customerBlock = [
    meta.fullName ? `Customer Name: ${meta.fullName}` : null,
    meta.phone ? `Phone / WhatsApp: ${meta.phone}` : null,
    meta.email ? `Email: ${meta.email}` : null,
    meta.company ? `Company: ${meta.company}` : null,
    meta.projectType ? `Requirement Type: ${meta.projectType}` : null,
    meta.city ? `Delivery City: ${meta.city}` : null,
    meta.notes ? `Notes: ${meta.notes}` : null,
  ]
    .filter(Boolean)
    .join('\n');

  const text = [
    'Hello SINDHU Electricals & Smart Home Solutions,',
    '',
    'Please confirm quotation availability and pricing for the following RFQ:',
    `RFQ Reference: ${refId}`,
    customerBlock || null,
    '',
    'Requested Products:',
    itemLines,
    '',
    `Total Quantity: ${totalUnits} units (${items.length} items)`,
    pdfError
      ? '(Please let me know if you need the PDF specification list.)'
      : `Note: I have downloaded the quotation PDF (${filename}) and will attach it in this chat.`,
  ]
    .filter((line) => line !== null)
    .join('\n');

  const waUrl = `https://wa.me/${companyWhatsapp}?text=${encodeURIComponent(text)}`;
  const popup = window.open(waUrl, '_blank', 'noopener,noreferrer');

  if (!popup || popup.closed || typeof popup.closed === 'undefined') {
    return { mode: 'popup_blocked', waUrl, filename, pdfError };
  }

  return { mode: 'opened', waUrl, filename, pdfError };
}
