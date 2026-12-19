import { CONTACT_INFO, CATEGORIES } from '../data/catalogue';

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
  if ('EFLPQSSTJ'.includes(ch) || (ch >= '0' && ch <= '9')) return 0.58;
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
      // Hard-break an extra-long unbroken code strictly inside cell width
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

function createPdfBlobFromPages(pageStreams) {
  const pageCount = pageStreams.length;
  // Object IDs: 1 = Catalog, 2 = Pages, 3 = F1 (Helvetica), 4 = F2 (Helvetica-Bold),
  // followed by pairs (PageObj, ContentStreamObj) starting at ID 5.
  const pageObjIds = [];
  for (let i = 0; i < pageCount; i++) {
    pageObjIds.push(5 + i * 2);
  }

  const objects = [
    '1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n',
    `2 0 obj\n<< /Type /Pages /Kids [${pageObjIds.map((id) => `${id} 0 R`).join(' ')}] /Count ${pageCount} >>\nendobj\n`,
    '3 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n',
    '4 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>\nendobj\n',
  ];

  for (let i = 0; i < pageCount; i++) {
    const pageId = 5 + i * 2;
    const streamId = pageId + 1;
    const streamContent = pageStreams[i].join('\n');
    objects.push(
      `${pageId} 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents ${streamId} 0 R >>\nendobj\n`
    );
    objects.push(
      `${streamId} 0 obj\n<< /Length ${streamContent.length} >>\nstream\n${streamContent}\nendstream\nendobj\n`
    );
  }

  let pdf = '%PDF-1.4\n';
  const offsets = [0];
  for (const obj of objects) {
    offsets.push(pdf.length);
    pdf += obj;
  }

  const xrefOffset = pdf.length;
  pdf += `xref\n0 ${objects.length + 1}\n`;
  pdf += '0000000000 65535 f \n';
  for (let i = 1; i <= objects.length; i++) {
    pdf += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`;
  }
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`;

  return new Blob([pdf], { type: 'application/pdf' });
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

function addSindhuHeader(cmds, rightTitle = 'PRODUCT CATALOGUE') {
  cmds.push('0.043 0.208 0.431 rg');
  cmds.push('0 770 595 72 re f');
  cmds.push('0.961 0.773 0.094 rg');
  cmds.push('0 765 595 5 re f');

  cmds.push('BT /F2 22 Tf 1 1 1 rg 40 806 Td (SINDHU ELECTRICALS) Tj ET');
  cmds.push('BT /F1 9 Tf 1 1 1 rg 40 788 Td (& SMART HOME SOLUTIONS) Tj ET');
  cmds.push(`BT /F2 11 Tf 1 1 1 rg 370 810 Td (${escapePdfText(rightTitle)}) Tj ET`);
  cmds.push(`BT /F1 8.5 Tf 1 1 1 rg 370 794 Td (${escapePdfText(`${CONTACT_INFO.phone1} | ${CONTACT_INFO.whatsapp}`)}) Tj ET`);
  cmds.push(`BT /F1 8.5 Tf 1 1 1 rg 370 781 Td (${escapePdfText(CONTACT_INFO.email)}) Tj ET`);
}

function addSindhuFooter(cmds, pageNum, totalPages) {
  cmds.push('0.796 0.835 0.882 RG 0.8 w 40 52 m 555 52 l S');
  cmds.push(
    `BT /F1 8.5 Tf 0.392 0.455 0.545 rg 40 36 Td (${escapePdfText(`SINDHU Electricals & Smart Home Solutions - Quotation Enquiry List (No Pricing) - ${CONTACT_INFO.phone1}`)}) Tj ET`
  );
  if (totalPages > 1) {
    const pageLabel = `Page ${pageNum} of ${totalPages}`;
    const labelW = measureTextWidthPt(pageLabel, 8.5, false);
    cmds.push(`BT /F1 8.5 Tf 0.392 0.455 0.545 rg ${(555 - labelW).toFixed(1)} 36 Td (${escapePdfText(pageLabel)}) Tj ET`);
  }
}

export function downloadDocument(item) {
  const category = CATEGORIES.find((c) => c.id === item.categoryId);
  const cmds = [];
  addSindhuHeader(cmds, String(item.type || 'CATALOGUE').toUpperCase());

  let y = 732;
  cmds.push('0.906 0.945 0.988 rg');
  cmds.push(`40 ${y - 6} 150 20 re f`);
  cmds.push(`BT /F2 10 Tf 0.043 0.208 0.431 rg 48 ${y} Td (${escapePdfText(String(item.type || '').toUpperCase())}) Tj ET`);
  y -= 30;

  for (const line of wrapTextToWidth(item.title, 515, 18, true)) {
    cmds.push(`BT /F2 18 Tf 0.043 0.208 0.431 rg 40 ${y} Td (${escapePdfText(line)}) Tj ET`);
    y -= 24;
  }

  y -= 4;
  cmds.push(`BT /F1 10 Tf 0.278 0.333 0.412 rg 40 ${y} Td (${escapePdfText(`Brand: ${item.brand} | Category: ${item.category} | Edition: ${item.updated}`)}) Tj ET`);
  y -= 22;

  for (const line of wrapTextToWidth(item.summary, 515, 11, false)) {
    cmds.push(`BT /F1 11 Tf 0.059 0.090 0.165 rg 40 ${y} Td (${escapePdfText(line)}) Tj ET`);
    y -= 16;
  }

  y -= 14;
  const highlights = item.highlights || [];
  const boxHeight = Math.max(60, 32 + highlights.length * 16);
  cmds.push('0.953 0.973 0.996 rg');
  cmds.push(`40 ${y - boxHeight + 16} 515 ${boxHeight} re f`);
  cmds.push('0.863 0.906 0.961 RG 1 w');
  cmds.push(`40 ${y - boxHeight + 16} 515 ${boxHeight} re S`);
  cmds.push(`BT /F2 12 Tf 0.043 0.208 0.431 rg 54 ${y - 4} Td (Key Specifications & Highlights) Tj ET`);
  y -= 24;
  for (const h of highlights) {
    cmds.push(`BT /F1 10.5 Tf 0.059 0.090 0.165 rg 60 ${y} Td (${escapePdfText(`- ${h}`)}) Tj ET`);
    y -= 16;
  }

  if (category && category.subcategories.length > 0) {
    y -= 28;
    cmds.push(`BT /F2 12 Tf 0.043 0.208 0.431 rg 40 ${y} Td (${escapePdfText(`${category.name} - Product Range (${category.subcategories.length} Types)`)}) Tj ET`);
    y -= 18;
    for (let i = 0; i < category.subcategories.length; i++) {
      if (y < 70) break;
      const sub = category.subcategories[i];
      const num = String(i + 1).padStart(2, '0');
      const line = fitSingleLineToWidth(`${num}. ${sub.name}${sub.desc ? ` - ${sub.desc}` : ''}`, 505, 10, false);
      cmds.push(`BT /F1 10 Tf 0.200 0.255 0.333 rg 44 ${y} Td (${escapePdfText(line)}) Tj ET`);
      y -= 15;
    }
  }

  addSindhuFooter(cmds, 1, 1);
  triggerBlobDownload(createPdfBlobFromPages([cmds]), `${item.id}.pdf`);
}

function drawTableHeader(cmds, y, cols) {
  const headers = [
    { label: 'S.No', align: 'center' },
    { label: 'Model / Code', align: 'left' },
    { label: 'Product Description', align: 'left' },
    { label: 'Rating / Variant', align: 'left' },
    { label: 'Qty', align: 'center' },
  ];
  const headerH = 24;
  cmds.push('0.043 0.208 0.431 rg');
  cmds.push(`40 ${y - headerH} 515 ${headerH} re f`);

  headers.forEach((h, idx) => {
    const colLeft = cols[idx];
    const colWidth = cols[idx + 1] - cols[idx];
    const textX = h.align === 'center'
      ? colLeft + (colWidth - measureTextWidthPt(h.label, 9, true)) / 2
      : colLeft + 6;
    cmds.push(`BT /F2 9 Tf 1 1 1 rg ${textX.toFixed(1)} ${y - 15.5} Td (${escapePdfText(h.label)}) Tj ET`);
  });

  return y - headerH;
}

export function buildEnquiryListPdf(items, meta = {}) {
  // Column boundaries (total 515pt from x=40 to x=555):
  // S.No (32) | Model/Code (122) | Product Description (198) | Rating/Variant (118) | Qty (45)
  const cols = [40, 72, 194, 392, 510, 555];
  const pageStreams = [];
  let cmds = [];
  addSindhuHeader(cmds, 'QUOTATION ENQUIRY');

  const today = new Date().toISOString().slice(0, 10);
  const refId = meta.refId || `ENQ-${today.replace(/-/g, '')}`;

  // Document Title & Reference Row
  cmds.push('BT /F2 16 Tf 0.043 0.208 0.431 rg 40 734 Td (PRODUCT ENQUIRY / QUOTATION LIST) Tj ET');
  cmds.push(`BT /F1 9.5 Tf 0.278 0.333 0.412 rg 410 738 Td (${escapePdfText(`Date: ${today}`)}) Tj ET`);
  cmds.push(`BT /F2 9.5 Tf 0.043 0.208 0.431 rg 410 724 Td (${escapePdfText(`Ref: ${refId}`)}) Tj ET`);

  let y = 706;

  // Customer & Project Info Boxes (each 252pt wide, text fitted to 236pt)
  cmds.push('0.969 0.984 1.0 rg');
  cmds.push(`40 ${y - 62} 252 68 re f`);
  cmds.push(`303 ${y - 62} 252 68 re f`);
  cmds.push('0.796 0.835 0.882 RG 0.8 w');
  cmds.push(`40 ${y - 62} 252 68 re S`);
  cmds.push(`303 ${y - 62} 252 68 re S`);

  cmds.push(`BT /F2 9 Tf 0.043 0.208 0.431 rg 48 ${y - 8} Td (CUSTOMER / ENQUIRY DETAILS) Tj ET`);
  cmds.push(`BT /F1 9 Tf 0.059 0.090 0.165 rg 48 ${y - 23} Td (${escapePdfText(fitSingleLineToWidth(`Name: ${meta.fullName || 'Customer Enquiry'}`, 236, 9, false))}) Tj ET`);
  cmds.push(`BT /F1 9 Tf 0.059 0.090 0.165 rg 48 ${y - 37} Td (${escapePdfText(fitSingleLineToWidth(`Phone: ${meta.phone || '-'}`, 236, 9, false))}) Tj ET`);
  cmds.push(`BT /F1 9 Tf 0.059 0.090 0.165 rg 48 ${y - 51} Td (${escapePdfText(fitSingleLineToWidth(`Email: ${meta.email || '-'}`, 236, 9, false))}) Tj ET`);

  cmds.push(`BT /F2 9 Tf 0.043 0.208 0.431 rg 311 ${y - 8} Td (PROJECT / DELIVERY INFO) Tj ET`);
  cmds.push(`BT /F1 9 Tf 0.059 0.090 0.165 rg 311 ${y - 23} Td (${escapePdfText(fitSingleLineToWidth(`Company: ${meta.company || '-'}`, 236, 9, false))}) Tj ET`);
  cmds.push(`BT /F1 9 Tf 0.059 0.090 0.165 rg 311 ${y - 37} Td (${escapePdfText(fitSingleLineToWidth(`Segment: ${meta.projectType || 'Residential / Commercial'}`, 236, 9, false))}) Tj ET`);
  cmds.push(`BT /F1 9 Tf 0.059 0.090 0.165 rg 311 ${y - 51} Td (${escapePdfText(fitSingleLineToWidth(`City: ${meta.city || '-'}`, 236, 9, false))}) Tj ET`);

  y -= 84;
  y = drawTableHeader(cmds, y, cols);

  const lineLeading = 11;
  const bottomLimit = 110;
  let totalUnits = 0;

  for (let i = 0; i < items.length; i++) {
    const item = items[i];
    const prod = item.product || item;
    const qty = Number(item.quantity) || 1;
    totalUnits += qty;

    const rawModel = prod.modelNumber || '-';
    const rawName = prod.name || '-';
    const rawSpec = item.specNote || prod.wattage || prod.wattageOptions || '-';
    const formattedSpec = Array.isArray(rawSpec) ? rawSpec.join(', ') : rawSpec;

    const modelLines = wrapTextToWidth(rawModel, cols[2] - cols[1] - 12, 8, false);
    const nameLines = wrapTextToWidth(rawName, cols[3] - cols[2] - 12, 8.5, true);
    const specLines = wrapTextToWidth(formattedSpec, cols[4] - cols[3] - 12, 8, false);

    const maxLines = Math.max(modelLines.length, nameLines.length, specLines.length, 1);
    const rowH = Math.max(24, maxLines * lineLeading + 12);

    if (y - rowH < bottomLimit) {
      pageStreams.push(cmds);
      cmds = [];
      addSindhuHeader(cmds, 'QUOTATION ENQUIRY (CONT.)');
      y = 742;
      y = drawTableHeader(cmds, y, cols);
    }

    const rowY = y - rowH;

    if (i % 2 === 1) {
      cmds.push('0.973 0.984 1.0 rg');
      cmds.push(`40 ${rowY} 515 ${rowH} re f`);
    }

    cmds.push('0.796 0.835 0.882 RG 0.6 w');
    cmds.push(`40 ${rowY} 515 ${rowH} re S`);
    for (let c = 1; c < cols.length - 1; c++) {
      cmds.push(`${cols[c]} ${rowY} m ${cols[c]} ${rowY + rowH} l S`);
    }

    const snoText = String(i + 1);
    const qtyText = String(qty);
    const centerBaselineY = rowY + rowH / 2 - 3;

    const snoX = cols[0] + (cols[1] - cols[0] - measureTextWidthPt(snoText, 8.5, false)) / 2;
    const qtyX = cols[4] + (cols[5] - cols[4] - measureTextWidthPt(qtyText, 9, true)) / 2;
    const singleOrTopY = maxLines === 1 ? centerBaselineY : y - 14;

    cmds.push(`BT /F1 8.5 Tf 0.059 0.090 0.165 rg ${snoX.toFixed(1)} ${singleOrTopY.toFixed(1)} Td (${escapePdfText(snoText)}) Tj ET`);

    modelLines.forEach((line, li) => {
      const ly = singleOrTopY - li * lineLeading;
      cmds.push(`BT /F1 8 Tf 0.278 0.333 0.412 rg ${cols[1] + 6} ${ly.toFixed(1)} Td (${escapePdfText(line)}) Tj ET`);
    });

    nameLines.forEach((line, li) => {
      const ly = singleOrTopY - li * lineLeading;
      cmds.push(`BT /F2 8.5 Tf 0.059 0.090 0.165 rg ${cols[2] + 6} ${ly.toFixed(1)} Td (${escapePdfText(line)}) Tj ET`);
    });

    specLines.forEach((line, li) => {
      const ly = singleOrTopY - li * lineLeading;
      cmds.push(`BT /F1 8 Tf 0.200 0.255 0.333 rg ${cols[3] + 6} ${ly.toFixed(1)} Td (${escapePdfText(line)}) Tj ET`);
    });

    cmds.push(`BT /F2 9 Tf 0.043 0.208 0.431 rg ${qtyX.toFixed(1)} ${singleOrTopY.toFixed(1)} Td (${escapePdfText(qtyText)}) Tj ET`);

    y -= rowH;
  }

  // Ensure summary & notes fit cleanly above footer
  const noteLines = meta.notes ? wrapTextToWidth(meta.notes, 285, 8.5, false).slice(0, 3) : [];
  const summaryNeeded = Math.max(48, noteLines.length * 12 + 24);
  if (y - summaryNeeded < 64) {
    pageStreams.push(cmds);
    cmds = [];
    addSindhuHeader(cmds, 'QUOTATION SUMMARY');
    y = 742;
  }

  y -= 14;
  cmds.push('0.906 0.945 0.988 rg');
  cmds.push(`340 ${y - 30} 215 34 re f`);
  cmds.push('0.796 0.835 0.882 RG 0.8 w');
  cmds.push(`340 ${y - 30} 215 34 re S`);
  cmds.push(`BT /F2 9.5 Tf 0.043 0.208 0.431 rg 352 ${y - 10} Td (${escapePdfText(`Total Line Items: ${items.length}`)}) Tj ET`);
  cmds.push(`BT /F2 9.5 Tf 0.043 0.208 0.431 rg 352 ${y - 24} Td (${escapePdfText(`Total Units: ${totalUnits}`)}) Tj ET`);

  if (noteLines.length > 0) {
    cmds.push(`BT /F2 9 Tf 0.043 0.208 0.431 rg 40 ${y - 8} Td (Additional Notes:) Tj ET`);
    noteLines.forEach((nl, idx) => {
      cmds.push(`BT /F1 8.5 Tf 0.200 0.255 0.333 rg 40 ${y - 21 - idx * 11} Td (${escapePdfText(nl)}) Tj ET`);
    });
  }

  pageStreams.push(cmds);
  pageStreams.forEach((pageCmds, idx) => addSindhuFooter(pageCmds, idx + 1, pageStreams.length));

  return {
    blob: createPdfBlobFromPages(pageStreams),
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
      const rawSpec = i.specNote || prod.wattage || prod.wattageOptions || 'Standard';
      const spec = Array.isArray(rawSpec) ? rawSpec.join(', ') : rawSpec;
      return `${idx + 1}. ${prod.name} (${spec}) - Qty: ${qty}`;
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
