import jsPDF from 'jspdf';

export function downloadTayanPatraResumePDF(): void {
  const doc = new jsPDF({
    unit: 'mm',
    format: 'a4',
    orientation: 'portrait',
  });

  const pageWidth = doc.internal.pageSize.getWidth(); // ~210mm
  const margin = 18;
  const contentWidth = pageWidth - margin * 2;
  let y = 20;

  const checkPageBreak = (neededHeight: number) => {
    if (y + neededHeight > 275) {
      // Add Page Footer for current page
      addFooter(doc.getNumberOfPages());
      doc.addPage();
      y = 20;
    }
  };

  const addFooter = (pageNum: number) => {
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.setTextColor(130, 130, 130);
    const footerText = `Tayan Patra · Full-Stack Web Developer & Video Editor · Page ${pageNum}`;
    doc.text(footerText, pageWidth / 2, 287, { align: 'center' });
  };

  // PAGE 1 HEADER
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(22);
  doc.setTextColor(15, 15, 15);
  doc.text('TAYAN PATRA', pageWidth / 2, y, { align: 'center' });
  y += 7;

  doc.setFontSize(11);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(40, 40, 40);
  doc.text('FULL-STACK WEB DEVELOPER & VIDEO EDITOR', pageWidth / 2, y, { align: 'center' });
  y += 6;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(80, 80, 80);
  doc.text('West Bengal, India  |  +91 7047336254  |  captainbl1z3.in@gmail.com', pageWidth / 2, y, { align: 'center' });
  y += 4.5;

  doc.text('Portfolio: tpxstudio.vercel.app  |  GitHub: github.com/tpxlegend', pageWidth / 2, y, { align: 'center' });
  y += 10;

  // SECTION HEADER HELPER
  const addSectionHeader = (title: string) => {
    checkPageBreak(12);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11);
    doc.setTextColor(15, 15, 15);
    doc.text(title, margin, y);
    y += 5.5;
  };

  // PROFESSIONAL SUMMARY
  addSectionHeader('PROFESSIONAL SUMMARY');
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(50, 50, 50);
  const summaryText =
    'Creative and technically driven Full-Stack Web Developer & Video Editor with 3+ years of hands-on experience creating modern websites, interactive web applications, and digital media. Successfully developed 50+ projects, combining strong frontend and backend development skills with professional video editing and visual storytelling. Experienced in building responsive, performance-focused websites from concept to deployment, with a strong interest in modern UI/UX, animation, interactive experiences, and creative digital products.';
  const summaryLines = doc.splitTextToSize(summaryText, contentWidth);
  doc.text(summaryLines, margin, y);
  y += summaryLines.length * 4.2 + 6;

  // CORE TECHNICAL SKILLS
  addSectionHeader('CORE TECHNICAL SKILLS');
  doc.setFontSize(9);

  const skills = [
    { label: 'Full-Stack Development: ', val: 'HTML5 · CSS3 · JavaScript · TypeScript · React · Node.js · PHP · MySQL' },
    { label: 'Video Editing: ', val: 'Adobe Premiere Pro · Adobe After Effects' },
    { label: 'Development Tools: ', val: 'Git · GitHub · VS Code · Vercel · Browser Developer Tools' },
    { label: 'Development: ', val: 'Responsive Web Development · Frontend & Backend Development · REST API Integration · Interactive UI · UI/UX · Database Integration · Deployment & Optimization' },
    { label: 'Video: ', val: 'Professional Editing · Motion Graphics · Visual Effects · Cinematic Editing · Color Correction & Grading · Transitions · Short-form Content' },
  ];

  skills.forEach((s) => {
    checkPageBreak(8);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(20, 20, 20);
    doc.text(s.label, margin, y);
    const labelWidth = doc.getTextWidth(s.label);

    doc.setFont('helvetica', 'normal');
    doc.setTextColor(60, 60, 60);
    const remainingWidth = contentWidth - labelWidth;
    const valLines = doc.splitTextToSize(s.val, remainingWidth);

    if (valLines.length === 1) {
      doc.text(valLines[0], margin + labelWidth, y);
      y += 4.5;
    } else {
      doc.text(valLines[0], margin + labelWidth, y);
      y += 4.2;
      for (let i = 1; i < valLines.length; i++) {
        doc.text(valLines[i], margin, y);
        y += 4.2;
      }
      y += 0.5;
    }
  });
  y += 4;

  // FEATURED PROJECTS
  addSectionHeader('FEATURED PROJECTS');

  const projects = [
    {
      title: 'PIXEL CRAFT — Online Photo Editing Studio',
      desc: 'A modern web-based creative editing platform focused on providing users with an accessible digital photo-editing experience.',
      url: 'Live: pixelcraftart.vercel.app/',
    },
    {
      title: 'ZIGO SERIES — Streaming Directory Platform',
      desc: 'A modern streaming-directory web platform designed with a polished interface and organized content discovery experience.',
      url: 'Live: zigoseries.vercel.app/',
    },
    {
      title: 'PENZY — Online Penfight Game',
      desc: 'An interactive browser-based gaming project featuring a modern gaming interface and engaging user experience.',
      url: 'Live: penzy.vercel.app/',
    },
    {
      title: 'PINZO GO — Web Application',
      desc: 'A modern web application focused on responsive design, interactive functionality, and a clean user experience.',
      url: 'Live: pinzo-go.vercel.app/',
    },
    {
      title: 'ANONYX — Anonymous Chatting Web App',
      desc: 'An anonymous communication platform designed around a modern, simple, and responsive interface.',
      url: 'Live: anonyx.vercel.app/',
    },
  ];

  projects.forEach((p) => {
    checkPageBreak(14);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9);
    doc.setTextColor(20, 20, 20);
    doc.text(p.title, margin, y);
    y += 4.2;

    doc.setFont('helvetica', 'normal');
    doc.setTextColor(60, 60, 60);
    const descLines = doc.splitTextToSize(p.desc, contentWidth);
    doc.text(descLines, margin, y);
    y += descLines.length * 4.2;

    doc.setFont('helvetica', 'bold');
    doc.setTextColor(30, 30, 30);
    doc.text(p.url, margin, y);
    y += 5.5;
  });
  y += 2;

  // EXPERIENCE
  addSectionHeader('EXPERIENCE');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(20, 20, 20);
  doc.text('FULL-STACK WEB DEVELOPER & VIDEO EDITOR — Independent Developer / Freelancer · 3+ Years', margin, y);
  y += 5;

  const expBullets = [
    'Developed and deployed 50+ web and digital projects.',
    'Built complete web applications from concept and UI design through development, testing, and deployment.',
    'Developed responsive interfaces optimized for mobile, tablet, and desktop devices.',
    'Implemented frontend functionality using JavaScript, React, and TypeScript.',
    'Developed backend functionality using Node.js and PHP.',
    'Worked with MySQL for structured data storage and application functionality.',
    'Created modern UI systems with animations, interactive components, and polished visual effects.',
    'Deployed and maintained production websites using modern hosting platforms.',
    'Edited video content using Adobe Premiere Pro and After Effects.',
    'Created motion graphics, visual effects, transitions, and cinematic edits.',
  ];

  doc.setFont('helvetica', 'normal');
  doc.setTextColor(50, 50, 50);

  expBullets.forEach((b) => {
    checkPageBreak(6);
    const bulletText = `• ${b}`;
    const bLines = doc.splitTextToSize(bulletText, contentWidth);
    doc.text(bLines, margin, y);
    y += bLines.length * 4.2 + 0.5;
  });
  y += 4;

  // PROJECT EXPERIENCE
  addSectionHeader('PROJECT EXPERIENCE');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(20, 20, 20);
  doc.text('50+ Projects Completed', margin, y);
  y += 4.5;

  doc.setFont('helvetica', 'normal');
  doc.setTextColor(60, 60, 60);
  const projExpText =
    'Web Applications · Interactive Websites · Gaming Websites · Creative Tools · Streaming Platforms · Anonymous Communication Platforms · Portfolio Websites · UI/UX Projects · Digital Media Projects · Video Editing & Motion Graphics';
  const projExpLines = doc.splitTextToSize(projExpText, contentWidth);
  doc.text(projExpLines, margin, y);
  y += projExpLines.length * 4.2 + 6;

  // PROFESSIONAL STRENGTHS
  addSectionHeader('PROFESSIONAL STRENGTHS');
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(60, 60, 60);
  const strengthsText =
    'Full-Stack Web Development · Creative Problem Solving · UI/UX Design · Responsive Design · Modern Web Animation · Video Editing · Motion Graphics · Visual Storytelling · Project Development · Independent Project Management · Fast Learning & Adaptability · Attention to Detail';
  const strengthsLines = doc.splitTextToSize(strengthsText, contentWidth);
  doc.text(strengthsLines, margin, y);
  y += strengthsLines.length * 4.2 + 6;

  // PORTFOLIO & LINKS
  addSectionHeader('PORTFOLIO & LINKS');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(20, 20, 20);
  doc.text('Portfolio: tpxstudio.vercel.app', margin, y);
  y += 4.2;
  doc.text('GitHub: github.com/tpxlegend', margin, y);
  y += 4.2;

  doc.setFont('helvetica', 'normal');
  doc.setTextColor(60, 60, 60);
  const featText = 'Featured: pixelcraftart.vercel.app · zigoseries.vercel.app · penzy.vercel.app · pinzo-go.vercel.app · anonyx.vercel.app';
  const featLines = doc.splitTextToSize(featText, contentWidth);
  doc.text(featLines, margin, y);
  y += featLines.length * 4.2 + 6;

  // LANGUAGES
  addSectionHeader('LANGUAGES');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(30, 30, 30);
  doc.text('Bengali · Hindi · English', margin, y);

  // Add Footers to all pages
  const totalPages = doc.getNumberOfPages();
  for (let i = 1; i <= totalPages; i++) {
    doc.setPage(i);
    addFooter(i);
  }

  // Save the generated PDF
  doc.save('Tayan_Patra_Resume.pdf');
}
