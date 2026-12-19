import { CONTACT_INFO, CATEGORIES } from '../data/catalogue';

function escapePdfText(str) {
  return String(str)
    .replace(/[^\x20-\x7E]/g, ' ')
    .replace(/\\/g, '\\\\')
    .replace(/\(/g, '\\(')
    .replace(/\)/g, '\\)');
}

function wrapText(text, maxChars = 82) {
  const words = String(text).split(/\s+/);
  const lines = [];
  let current = '';
  for (const word of words) {
    if ((current + ' ' + word).trim().length > maxChars) {
      if (current) lines.push(current);
      current = word;
    } else {
      current = current ? `${current} ${word}` : word;
    }
  }
  if (current) lines.push(current);
  return lines;
}

function createPdfBlobFromCommands(cmds) {
  const streamContent = cmds.join('\n');
  const objects = [
    '1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n',
    '2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n',
    '3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 4 0 R /F2 5 0 R >> >> /Contents 6 0 R >>\nendobj\n',
    '4 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n',
    '5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>\nendobj\n',
    `6 0 obj\n<< /Length ${streamContent.length} >>\nstream\n${streamContent}\nendstream\nendobj\n`,
  ];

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
  // Navy Header Bar (A4: 595 x 842 pt)
  cmds.push('0.043 0.208 0.431 rg');
  cmds.push('0 770 595 72 re f');
  // Yellow Accent Strip
  cmds.push('0.961 0.773 0.094 rg');
  cmds.push('0 765 595 5 re f');

  cmds.push('BT /F2 22 Tf 1 1 1 rg 40 806 Td (SINDHU ELECTRICALS) Tj ET');
  cmds.push('BT /F1 9 Tf 1 1 1 rg 40 788 Td (& SMART HOME SOLUTIONS) Tj ET');
  cmds.push(`BT /F2 11 Tf 1 1 1 rg 370 810 Td (${escapePdfText(rightTitle)}) Tj ET`);
  cmds.push(`BT /F1 8.5 Tf 1 1 1 rg 370 794 Td (${escapePdfText(CONTACT_INFO.phone1 + ' | ' + CONTACT_INFO.whatsapp)}) Tj ET`);
  cmds.push(`BT /F1 8.5 Tf 1 1 1 rg 370 781 Td (${escapePdfText(CONTACT_INFO.email)}) Tj ET`);
}

export function downloadDocument(item) {
  const category = CATEGORIES.find((c) => c.id === item.categoryId);
  const cmds = [];
  addSindhuHeader(cmds, item.type.toUpperCase());

  let y = 732;
  cmds.push('0.906 0.945 0.988 rg');
  cmds.push(`40 ${y - 6} 150 20 re f`);
  cmds.push(`BT /F2 10 Tf 0.043 0.208 0.431 rg 48 ${y} Td (${escapePdfText(item.type.toUpperCase())}) Tj ET`);
  y -= 30;

  for (const line of wrapText(item.title, 48)) {
    cmds.push(`BT /F2 18 Tf 0.043 0.208 0.431 rg 40 ${y} Td (${escapePdfText(line)}) Tj ET`);
    y -= 24;
  }

  y -= 4;
  cmds.push(`BT /F1 10 Tf 0.278 0.333 0.412 rg 40 ${y} Td (${escapePdfText(`Brand: ${item.brand}   |   Category: ${item.category}   |   Edition: ${item.updated}`)}) Tj ET`);
  y -= 22;

  for (const line of wrapText(item.summary, 84)) {
    cmds.push(`BT /F1 11 Tf 0.059 0.090 0.165 rg 40 ${y} Td (${escapePdfText(line)}) Tj ET`);
    y -= 16;
  }

  y -= 14;
  cmds.push('0.953 0.973 0.996 rg');
  cmds.push(`40 ${y - 68} 515 84 re f`);
  cmds.push('0.863 0.906 0.961 RG 1 w');
  cmds.push(`40 ${y - 68} 515 84 re S`);
  cmds.push(`BT /F2 12 Tf 0.043 0.208 0.431 rg 54 ${y - 4} Td (Key Specifications & Highlights) Tj ET`);
  y -= 24;
  for (const h of item.highlights) {
    cmds.push(`BT /F1 10.5 Tf 0.059 0.090 0.165 rg 60 ${y} Td (${escapePdfText('- ' + h)}) Tj ET`);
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
      const line = `${num}. ${sub.name}${sub.desc ? ' - ' + sub.desc : ''}`;
      cmds.push(`BT /F1 10 Tf 0.200 0.255 0.333 rg 44 ${y} Td (${escapePdfText(line.slice(0, 88))}) Tj ET`);
      y -= 15;
    }
  }

  cmds.push('0.796 0.835 0.882 RG 0.8 w 40 52 m 555 52 l S');
  cmds.push(`BT /F1 9 Tf 0.392 0.455 0.545 rg 40 36 Td (${escapePdfText(`SINDHU Electricals & Smart Home Solutions • Enquiry-Only Catalogue • ${CONTACT_INFO.email}`)}) Tj ET`);

  triggerBlobDownload(createPdfBlobFromCommands(cmds), `${item.id}.pdf`);
}

export function buildEnquiryListPdf(items, meta = {}) {
  const cmds = [];
  addSindhuHeader(cmds, 'QUOTATION ENQUIRY');

  const today = new Date().toISOString().slice(0, 10);
  const refId = meta.refId || `ENQ-${today.replace(/-/g, '')}`;

  // Document Title & Reference Row
  cmds.push('BT /F2 16 Tf 0.043 0.208 0.431 rg 40 734 Td (PRODUCT ENQUIRY / QUOTATION LIST) Tj ET');
  cmds.push(`BT /F1 9.5 Tf 0.278 0.333 0.412 rg 410 738 Td (${escapePdfText(`Date: ${today}`)}) Tj ET`);
  cmds.push(`BT /F2 9.5 Tf 0.043 0.208 0.431 rg 410 724 Td (${escapePdfText(`Ref: ${refId}`)}) Tj ET`);

  let y = 706;

  // Customer / Requirements Box (matching estimate layout, without pricing)
  cmds.push('0.969 0.984 1.0 rg');
  cmds.push(`40 ${y - 62} 252 68 re f`);
  cmds.push(`303 ${y - 62} 252 68 re f`);
  cmds.push('0.796 0.835 0.882 RG 0.8 w');
  cmds.push(`40 ${y - 62} 252 68 re S`);
  cmds.push(`303 ${y - 62} 252 68 re S`);

  cmds.push(`BT /F2 9 Tf 0.043 0.208 0.431 rg 48 ${y - 8} Td (CUSTOMER / ENQUIRY DETAILS) Tj ET`);
  cmds.push(`BT /F1 9 Tf 0.059 0.090 0.165 rg 48 ${y - 23} Td (${escapePdfText(`Name: ${meta.fullName || 'Customer Enquiry'}`)}) Tj ET`);
  cmds.push(`BT /F1 9 Tf 0.059 0.090 0.165 rg 48 ${y - 37} Td (${escapePdfText(`Phone: ${meta.phone || '-'}`)}) Tj ET`);
  cmds.push(`BT /F1 9 Tf 0.059 0.090 0.165 rg 48 ${y - 51} Td (${escapePdfText(`Email: ${meta.email || '-'}`)}) Tj ET`);

  cmds.push(`BT /F2 9 Tf 0.043 0.208 0.431 rg 311 ${y - 8} Td (PROJECT / DELIVERY INFO) Tj ET`);
  cmds.push(`BT /F1 9 Tf 0.059 0.090 0.165 rg 311 ${y - 23} Td (${escapePdfText(`Company: ${meta.company || '-'}`)}) Tj ET`);
  cmds.push(`BT /F1 9 Tf 0.059 0.090 0.165 rg 311 ${y - 37} Td (${escapePdfText(`Segment: ${meta.projectType || 'Residential / Commercial'}`)}) Tj ET`);
  cmds.push(`BT /F1 9 Tf 0.059 0.090 0.165 rg 311 ${y - 51} Td (${escapePdfText(`City: ${meta.city || '-'}`)}) Tj ET`);

  y -= 86;

  // Table Header: S.No | Model / Code | Product Description | Rating / Variant | Qty
  const cols = [40, 74, 160, 380, 505, 555];
  cmds.push('0.043 0.208 0.431 rg');
  cmds.push(`40 ${y - 18} 515 22 re f`);
  cmds.push(`BT /F2 9 Tf 1 1 1 rg ${cols[0] + 6} ${y - 11} Td (#) Tj ET`);
  cmds.push(`BT /F2 9 Tf 1 1 1 rg ${cols[1] + 6} ${y - 11} Td (Model / Code) Tj ET`);
  cmds.push(`BT /F2 9 Tf 1 1 1 rg ${cols[2] + 6} ${y - 11} Td (Product Description) Tj ET`);
  cmds.push(`BT /F2 9 Tf 1 1 1 rg ${cols[3] + 6} ${y - 11} Td (Rating / Variant) Tj ET`);
  cmds.push(`BT /F2 9 Tf 1 1 1 rg ${cols[4] + 12} ${y - 11} Td (Qty) Tj ET`);

  y -= 18;
  const rowH = 22;
  const maxRows = Math.max(items.length, 12);
  let totalUnits = 0;

  for (let i = 0; i < maxRows; i++) {
    if (y - rowH < 105) break;
    const item = items[i];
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

    if (item) {
      const prod = item.product || item;
      const qty = Number(item.quantity) || 1;
      totalUnits += qty;
      const model = prod.modelNumber || '-';
      const name = String(prod.name || '').slice(0, 38);
      const rawSpec = item.specNote || prod.wattage || prod.wattageOptions || '-';
      const formattedSpec = Array.isArray(rawSpec) ? rawSpec.join(', ') : rawSpec;
      const spec = String(formattedSpec).slice(0, 22);

      cmds.push(`BT /F1 9 Tf 0.059 0.090 0.165 rg ${cols[0] + 7} ${rowY + 7} Td (${i + 1}) Tj ET`);
      cmds.push(`BT /F1 8.5 Tf 0.278 0.333 0.412 rg ${cols[1] + 6} ${rowY + 7} Td (${escapePdfText(model)}) Tj ET`);
      cmds.push(`BT /F2 9 Tf 0.059 0.090 0.165 rg ${cols[2] + 6} ${rowY + 7} Td (${escapePdfText(name)}) Tj ET`);
      cmds.push(`BT /F1 8.5 Tf 0.200 0.255 0.333 rg ${cols[3] + 6} ${rowY + 7} Td (${escapePdfText(spec)}) Tj ET`);
      cmds.push(`BT /F2 9 Tf 0.043 0.208 0.431 rg ${cols[4] + 16} ${rowY + 7} Td (${qty}) Tj ET`);
    }

    y -= rowH;
  }

  // Summary Strip (No Prices)
  y -= 12;
  cmds.push('0.906 0.945 0.988 rg');
  cmds.push(`340 ${y - 26} 215 30 re f`);
  cmds.push('0.796 0.835 0.882 RG 0.8 w');
  cmds.push(`340 ${y - 26} 215 30 re S`);
  cmds.push(`BT /F2 9.5 Tf 0.043 0.208 0.431 rg 350 ${y - 9} Td (${escapePdfText(`Total Line Items: ${items.length}`)}) Tj ET`);
  cmds.push(`BT /F2 9.5 Tf 0.043 0.208 0.431 rg 350 ${y - 21} Td (${escapePdfText(`Total Units: ${totalUnits}`)}) Tj ET`);

  if (meta.notes) {
    cmds.push(`BT /F2 9 Tf 0.043 0.208 0.431 rg 40 ${y - 8} Td (Additional Notes:) Tj ET`);
    cmds.push(`BT /F1 8.5 Tf 0.200 0.255 0.333 rg 40 ${y - 21} Td (${escapePdfText(String(meta.notes).slice(0, 62))}) Tj ET`);
  }

  // Footer
  cmds.push('0.796 0.835 0.882 RG 0.8 w 40 52 m 555 52 l S');
  cmds.push(`BT /F1 8.5 Tf 0.392 0.455 0.545 rg 40 36 Td (${escapePdfText(`SINDHU Electricals & Smart Home Solutions • Quotation Enquiry List (No Pricing) • ${CONTACT_INFO.phone1}`)}) Tj ET`);

  return {
    blob: createPdfBlobFromCommands(cmds),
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
