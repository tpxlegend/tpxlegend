import jsPDF from 'jspdf';
import { CONTACT_INFO, CV_DATA } from '../data/portfolioData';

export function downloadTayanPatraResumePDF(): void {
  const doc = new jsPDF({
    unit: 'mm',
    format: 'a4',
    orientation: 'portrait',
  });

  const pageWidth = doc.internal.pageSize.getWidth(); // 210mm
  const margin = 18;
  const contentWidth = pageWidth - margin * 2;
  let y = 18;

  const ACCENT_ORANGE: [number, number, number] = [242, 103, 34];
  const INK_DARK: [number, number, number] = [20, 20, 20];
  const INK_MUTED: [number, number, number] = [82, 82, 91];
  const INK_LIGHT: [number, number, number] = [120, 120, 128];
  const BORDER_SOFT: [number, number, number] = [228, 228, 231];
  const BG_WARM: [number, number, number] = [250, 246, 243];

  const checkPageBreak = (neededHeight: number) => {
    if (y + neededHeight > 274) {
      doc.addPage();
      y = 20;
    }
  };

  const addFooter = (pageNum: number, totalPages: number) => {
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.setTextColor(...INK_LIGHT);
    doc.text(`${CONTACT_INFO.name} — ${CONTACT_INFO.title}`, margin, 287);
    doc.text(`Page ${pageNum} of ${totalPages}`, pageWidth - margin, 287, { align: 'right' });
  };

  // Top Accent Rule
  doc.setFillColor(...ACCENT_ORANGE);
  doc.rect(margin, y, contentWidth, 1.4, 'F');
  y += 6.5;

  // HERO CARD HEADER
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.setTextColor(...ACCENT_ORANGE);
  doc.text(CV_DATA.eyebrow, margin, y);
  y += 5.5;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.setTextColor(...INK_MUTED);
  doc.text("Hi, I'm", margin, y);
  y += 7;

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(22);
  doc.setTextColor(...INK_DARK);
  doc.text(`${CONTACT_INFO.name}.`, margin, y);
  y += 6.5;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.setTextColor(...INK_MUTED);
  const heroLines = doc.splitTextToSize(CV_DATA.heroIntro, contentWidth);
  doc.text(heroLines, margin, y);
  y += heroLines.length * 4.4 + 3;

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(...INK_DARK);
  const contactLine = `GitHub: github.com/tpxlegend   |   Portfolio: tpxstudio.runs-on.dev   |   Phone / WhatsApp: ${CONTACT_INFO.phone}`;
  doc.text(contactLine, margin, y);
  y += 4.3;

  doc.setFont('helvetica', 'normal');
  doc.setTextColor(...INK_MUTED);
  doc.text(`Email: ${CONTACT_INFO.email}   |   Location: ${CONTACT_INFO.location}`, margin, y);
  y += 8;

  const addSectionHeader = (title: string, subtitle: string) => {
    checkPageBreak(14);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(12);
    doc.setTextColor(...INK_DARK);
    doc.text(title, margin, y);
    y += 4.5;

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.5);
    doc.setTextColor(...INK_LIGHT);
    doc.text(subtitle, margin, y);
    y += 5.5;
  };

  // 1. ABOUT ME
  addSectionHeader('About me', 'What I bring to a team or project.');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.setTextColor(...INK_DARK);
  doc.text(`${CONTACT_INFO.name} — ${CV_DATA.aboutRole}`, margin, y);
  y += 4.8;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(...INK_MUTED);
  const aboutLines = doc.splitTextToSize(CV_DATA.aboutBio, contentWidth);
  doc.text(aboutLines, margin, y);
  y += aboutLines.length * 4.3 + 4;

  // Quick Stats Row
  const statWidth = (contentWidth - 8) / 3;
  const statHeight = 16;
  checkPageBreak(statHeight + 6);
  CV_DATA.stats.forEach((stat, idx) => {
    const x = margin + idx * (statWidth + 4);
    doc.setFillColor(...BG_WARM);
    doc.setDrawColor(...BORDER_SOFT);
    doc.roundedRect(x, y, statWidth, statHeight, 2, 2, 'FD');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.5);
    doc.setTextColor(...INK_MUTED);
    doc.text(stat.label, x + 3.5, y + 4.5);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11);
    doc.setTextColor(...INK_DARK);
    doc.text(stat.value, x + 3.5, y + 10);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.2);
    doc.setTextColor(...INK_LIGHT);
    doc.text(stat.sub, x + 3.5, y + 13.8);
  });
  y += statHeight + 8;

  // 2. TECHNICAL SKILLS
  addSectionHeader('Technical skills', 'Languages, frameworks, and deployment tools I work with.');

  CV_DATA.skillCategories.forEach((cat) => {
    const stackText = cat.stack.join('  •  ');
    const stackColX = margin + 38;
    const stackColW = contentWidth - 38;
    const stackLines = doc.splitTextToSize(stackText, stackColW);
    const rowHeight = Math.max(stackLines.length * 4.2, 4.5) + 3.5;

    checkPageBreak(rowHeight + 2);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9);
    doc.setTextColor(...INK_DARK);
    doc.text(cat.category, margin, y);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.8);
    doc.setTextColor(...INK_MUTED);
    doc.text(stackLines, stackColX, y);

    y += rowHeight;
    doc.setDrawColor(...BORDER_SOFT);
    doc.line(margin, y - 2, pageWidth - margin, y - 2);
  });
  y += 5;

  // 3. SELECTED PROJECTS
  addSectionHeader('Selected projects', "Open-source applications, web platforms, and interactive products I've built.");

  CV_DATA.selectedProjects.forEach((proj) => {
    const descLines = doc.splitTextToSize(proj.description, contentWidth);
    const linkParts: string[] = [];
    if (proj.liveUrl) linkParts.push(`Live: ${proj.liveUrl.replace(/^https?:\/\//, '').replace(/\/$/, '')}`);
    if (proj.githubUrl) linkParts.push(`GitHub: ${proj.githubUrl.replace(/^https?:\/\//, '')}`);
    const blockHeight = 5 + descLines.length * 4.1 + (linkParts.length ? 4.5 : 0) + 4;

    checkPageBreak(blockHeight);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    doc.setTextColor(...INK_DARK);
    doc.text(proj.name, margin, y);

    const nameW = doc.getTextWidth(proj.name);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8);
    doc.setTextColor(...ACCENT_ORANGE);
    doc.text(`  ·  ${proj.type}`, margin + nameW, y);
    y += 4.3;

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.6);
    doc.setTextColor(...INK_MUTED);
    doc.text(descLines, margin, y);
    y += descLines.length * 4.1;

    if (linkParts.length > 0) {
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(8);
      doc.setTextColor(...INK_DARK);
      doc.text(linkParts.join('   |   '), margin, y + 0.5);
      y += 4.5;
    }

    y += 2.5;
  });
  y += 3;

  // 4. EXPERIENCE & STRENGTHS
  addSectionHeader('Experience & strengths', 'My approach to building and shipping software products.');

  checkPageBreak(36);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.setTextColor(...INK_DARK);
  doc.text(CV_DATA.experience.title, margin, y);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(...ACCENT_ORANGE);
  doc.text(CV_DATA.experience.duration, pageWidth - margin, y, { align: 'right' });
  y += 4.5;

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(...INK_MUTED);
  doc.text(CV_DATA.experience.subtitle, margin, y);
  y += 4.8;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.8);
  doc.setTextColor(...INK_MUTED);
  const expSummaryLines = doc.splitTextToSize(CV_DATA.experience.summary, contentWidth);
  doc.text(expSummaryLines, margin, y);
  y += expSummaryLines.length * 4.2 + 2.5;

  CV_DATA.experience.bullets.forEach((b) => {
    const fullText = `• ${b.heading}: ${b.detail}`;
    const bLines = doc.splitTextToSize(fullText, contentWidth);
    checkPageBreak(bLines.length * 4.2 + 2);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.8);
    doc.setTextColor(...INK_DARK);
    doc.text(bLines, margin, y);
    y += bLines.length * 4.2 + 1.5;
  });
  y += 5;

  // 5. CLOSING CTA BOX
  const ctaLines = doc.splitTextToSize(
    `${CV_DATA.cta.body} WhatsApp: ${CONTACT_INFO.phone}`,
    contentWidth - 8,
  );
  const ctaBoxHeight = 11 + ctaLines.length * 4.1;
  checkPageBreak(ctaBoxHeight + 4);

  doc.setFillColor(...BG_WARM);
  doc.setDrawColor(...BORDER_SOFT);
  doc.roundedRect(margin, y, contentWidth, ctaBoxHeight, 2, 2, 'FD');

  doc.setFillColor(...ACCENT_ORANGE);
  doc.rect(margin, y, 1.5, ctaBoxHeight, 'F');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.setTextColor(...INK_DARK);
  doc.text(CV_DATA.cta.heading, margin + 5, y + 6);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(...INK_MUTED);
  doc.text(ctaLines, margin + 5, y + 10.8);

  // Add Footers to all pages
  const totalPages = doc.getNumberOfPages();
  for (let i = 1; i <= totalPages; i++) {
    doc.setPage(i);
    addFooter(i, totalPages);
  }

  doc.save('Tayan_Patra_DEV_CV.pdf');
}
