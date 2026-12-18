import {
  ACHIEVEMENTS,
  CERTIFICATIONS,
  EDUCATION_TIMELINE,
  PORTFOLIO_PROFILE,
  PROJECTS,
  SKILL_GROUPS,
  WORK_EXPERIENCE,
} from '../data/portfolioData';

function toPdfSafeAscii(text: string): string {
  return text
    .replace(/[\u2013\u2014]/g, '-')
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201C\u201D]/g, '"')
    .replace(/\u2022/g, '*')
    .replace(/[^\x20-\x7E]/g, ' ');
}

function escapePdfString(text: string): string {
  return toPdfSafeAscii(text)
    .replace(/\\/g, '\\\\')
    .replace(/\(/g, '\\(')
    .replace(/\)/g, '\\)');
}

function wrapText(text: string, maxChars: number): string[] {
  const words = toPdfSafeAscii(text).split(/\s+/).filter(Boolean);
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    if (!current) {
      current = word;
    } else if (current.length + 1 + word.length <= maxChars) {
      current += ` ${word}`;
    } else {
      lines.push(current);
      current = word;
    }
  }
  if (current) {
    lines.push(current);
  }
  return lines;
}

interface DrawLine {
  text: string;
  font: 'F1' | 'F2';
  size: number;
  x: number;
  y: number;
}

function buildResumePdfBytes(): Uint8Array {
  const commands: string[] = [];
  let cursorY = 752;
  const leftMargin = 48;

  const drawText = ({ text, font, size, x, y }: DrawLine) => {
    commands.push(
      `BT /${font} ${size} Tf 1 0 0 1 ${x} ${y} Tm (${escapePdfString(text)}) Tj ET`
    );
  };

  const drawRule = (y: number) => {
    commands.push(`0.75 w 0.78 0.82 0.88 RG ${leftMargin} ${y} m 564 ${y} l S`);
  };

  const addSectionHeader = (title: string) => {
    cursorY -= 12;
    drawText({ text: title.toUpperCase(), font: 'F2', size: 10, x: leftMargin, y: cursorY });
    cursorY -= 4;
    drawRule(cursorY);
    cursorY -= 13;
  };

  // Header
  drawText({ text: PORTFOLIO_PROFILE.name, font: 'F2', size: 20, x: leftMargin, y: cursorY });
  cursorY -= 16;
  drawText({
    text: PORTFOLIO_PROFILE.roleLine,
    font: 'F2',
    size: 10.5,
    x: leftMargin,
    y: cursorY,
  });
  cursorY -= 14;
  drawText({
    text: `${PORTFOLIO_PROFILE.location}  |  ${PORTFOLIO_PROFILE.email}  |  WhatsApp: ${PORTFOLIO_PROFILE.whatsappNumber}  |  ${PORTFOLIO_PROFILE.githubUrl}`,
    font: 'F1',
    size: 8.6,
    x: leftMargin,
    y: cursorY,
  });
  cursorY -= 6;

  // Summary
  addSectionHeader('Professional Summary');
  for (const line of wrapText(PORTFOLIO_PROFILE.aboutParagraph, 98)) {
    drawText({ text: line, font: 'F1', size: 9.2, x: leftMargin, y: cursorY });
    cursorY -= 12;
  }

  // Technical Skills
  addSectionHeader('Technical Skills');
  for (const group of SKILL_GROUPS) {
    const names = group.items.map((item) => item.name).join(', ');
    for (const line of wrapText(`${group.category}: ${names}`, 96)) {
      drawText({ text: line, font: 'F1', size: 9.2, x: leftMargin, y: cursorY });
      cursorY -= 11.5;
    }
  }

  // Experience
  addSectionHeader('Work Experience');
  drawText({
    text: `${WORK_EXPERIENCE.role} | ${WORK_EXPERIENCE.duration}`,
    font: 'F2',
    size: 9.8,
    x: leftMargin,
    y: cursorY,
  });
  cursorY -= 13;
  for (const item of WORK_EXPERIENCE.responsibilities) {
    const wrapped = wrapText(`- ${item}`, 95);
    for (const line of wrapped) {
      drawText({ text: line, font: 'F1', size: 9.2, x: leftMargin + 4, y: cursorY });
      cursorY -= 11.5;
    }
  }

  // Projects
  addSectionHeader('Projects');
  for (const project of PROJECTS) {
    const meta = [project.technologies.join(', '), project.teamInfo].filter(Boolean).join(' | ');
    drawText({
      text: `${project.title} (${meta})`,
      font: 'F2',
      size: 9.5,
      x: leftMargin,
      y: cursorY,
    });
    cursorY -= 11.5;
    for (const line of wrapText(project.description, 95)) {
      drawText({ text: line, font: 'F1', size: 9, x: leftMargin + 4, y: cursorY });
      cursorY -= 11;
    }
    cursorY -= 3;
  }

  // Education
  addSectionHeader('Education');
  for (const edu of EDUCATION_TIMELINE) {
    drawText({
      text: `${edu.degree} - ${edu.institution} (${edu.period} | ${edu.score})`,
      font: 'F1',
      size: 9.1,
      x: leftMargin,
      y: cursorY,
    });
    cursorY -= 12;
  }

  // Certifications & Achievements
  addSectionHeader('Certifications & Achievements');
  const certSummary = CERTIFICATIONS.map((c) => `${c.title} (${c.issuer})`).join(' | ');
  for (const line of wrapText(`Certifications: ${certSummary}`, 96)) {
    drawText({ text: line, font: 'F1', size: 9, x: leftMargin, y: cursorY });
    cursorY -= 11.5;
  }
  for (const achievement of ACHIEVEMENTS) {
    for (const line of wrapText(`- ${achievement}`, 95)) {
      drawText({ text: line, font: 'F1', size: 9, x: leftMargin + 4, y: cursorY });
      cursorY -= 11;
    }
  }

  const streamContent = commands.join('\n');
  const encoder = new TextEncoder();

  const objects: string[] = [
    '1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n',
    '2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n',
    '3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents 4 0 R /Resources << /Font << /F1 5 0 R /F2 6 0 R >> >> >>\nendobj\n',
    `4 0 obj\n<< /Length ${encoder.encode(streamContent).length} >>\nstream\n${streamContent}\nendstream\nendobj\n`,
    '5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n',
    '6 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>\nendobj\n',
  ];

  const header = '%PDF-1.4\n';
  let body = header;
  const offsets: number[] = [0];

  for (const obj of objects) {
    offsets.push(encoder.encode(body).length);
    body += obj;
  }

  const xrefOffset = encoder.encode(body).length;
  let xref = `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
  for (let i = 1; i <= objects.length; i++) {
    xref += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`;
  }

  const trailer = `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF\n`;
  return encoder.encode(body + xref + trailer);
}

export function downloadResumePdf(): void {
  const bytes = buildResumePdfBytes();
  const blob = new Blob([bytes.slice().buffer], { type: 'application/pdf' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'Debjit_Samanta_Resume.pdf';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}
