const PDFDocument = require('pdfkit');

function calculateGrade(percentage) {
  if (percentage === null || percentage === undefined) return 'Pass';
  if (percentage >= 90) return 'A+';
  if (percentage >= 85) return 'A';
  if (percentage >= 80) return 'A-';
  if (percentage >= 75) return 'B+';
  if (percentage >= 70) return 'B';
  if (percentage >= 65) return 'C+';
  if (percentage >= 60) return 'C';
  if (percentage >= 50) return 'D';
  return 'Pass';
}

function drawGoldSeal(doc, cx, cy) {
  doc.save();
  // Outer scalloped / double gold ring
  doc.circle(cx, cy, 34).lineWidth(2).fillAndStroke('#FEF3C7', '#D97706');
  doc.circle(cx, cy, 28).lineWidth(1.2).stroke('#B45309');
  doc.circle(cx, cy, 23).fill('#1E3A8A');

  doc
    .font('Helvetica-Bold')
    .fontSize(7)
    .fillColor('#FDE68A')
    .text('VERIFIED', cx - 22, cy - 11, { width: 44, align: 'center' });

  doc
    .font('Helvetica-Bold')
    .fontSize(10)
    .fillColor('#FFFFFF')
    .text('LMS', cx - 22, cy - 2, { width: 44, align: 'center' });

  doc
    .font('Helvetica')
    .fontSize(6.5)
    .fillColor('#FDE68A')
    .text('CERTIFIED', cx - 22, cy + 9, { width: 44, align: 'center' });

  doc.restore();
}

function renderCertificatePdf(res, data) {
  const {
    studentName,
    courseTitle,
    courseCategory,
    instructorName,
    certificateId,
    issuedDate,
    marks
  } = data;

  const doc = new PDFDocument({
    size: 'A4',
    layout: 'landscape',
    margin: 0
  });

  doc.pipe(res);

  const W = doc.page.width;   // 841.89
  const H = doc.page.height;  // 595.28

  // Subtle ivory background
  doc.rect(0, 0, W, H).fill('#FCFDFE');

  // Top & bottom navy decorative strips
  doc.rect(0, 0, W, 14).fill('#1E3A8A');
  doc.rect(0, H - 14, W, 14).fill('#1E3A8A');

  // Outer Navy frame & Inner Gold frame
  doc.rect(24, 24, W - 48, H - 48).lineWidth(2.5).stroke('#1E3A8A');
  doc.rect(32, 32, W - 64, H - 64).lineWidth(1).stroke('#D97706');

  // Corner royal blue & gold accents
  const cornerSize = 22;
  doc.save().lineWidth(3).strokeColor('#D97706');
  // Top-left
  doc.moveTo(24, 24 + cornerSize).lineTo(24, 24).lineTo(24 + cornerSize, 24).stroke();
  // Top-right
  doc.moveTo(W - 24 - cornerSize, 24).lineTo(W - 24, 24).lineTo(W - 24, 24 + cornerSize).stroke();
  // Bottom-left
  doc.moveTo(24, H - 24 - cornerSize).lineTo(24, H - 24).lineTo(24 + cornerSize, H - 24).stroke();
  // Bottom-right
  doc.moveTo(W - 24 - cornerSize, H - 24).lineTo(W - 24, H - 24).lineTo(W - 24, H - 24 - cornerSize).stroke();
  doc.restore();

  // Institutional header pill
  const pillW = 310;
  const pillX = (W - pillW) / 2;
  doc.roundedRect(pillX, 52, pillW, 24, 12).fill('#EFF6FF').stroke('#BFDBFE');
  doc
    .font('Helvetica-Bold')
    .fontSize(9.5)
    .fillColor('#1E3A8A')
    .text('AI-POWERED LEARNING MANAGEMENT SYSTEM', pillX, 59, {
      width: pillW,
      align: 'center'
    });

  // Main Title
  doc
    .font('Times-Bold')
    .fontSize(34)
    .fillColor('#0F172A')
    .text('CERTIFICATE OF COMPLETION', 60, 92, {
      width: W - 120,
      align: 'center'
    });

  // Gold divider under title
  doc
    .moveTo(W / 2 - 90, 134)
    .lineTo(W / 2 + 90, 134)
    .lineWidth(2)
    .stroke('#D97706');

  // Presented to label
  doc
    .font('Helvetica')
    .fontSize(11)
    .fillColor('#475569')
    .text('THIS CREDENTIAL IS PROUDLY PRESENTED TO', 60, 150, {
      width: W - 120,
      align: 'center'
    });

  // Student Name
  doc
    .font('Times-BoldItalic')
    .fontSize(32)
    .fillColor('#1E3A8A')
    .text(studentName || 'Student', 60, 174, {
      width: W - 120,
      align: 'center'
    });

  // Subtle line under student name
  doc
    .moveTo(W / 2 - 170, 214)
    .lineTo(W / 2 + 170, 214)
    .lineWidth(1)
    .stroke('#CBD5E1');

  // Completion description
  doc
    .font('Helvetica')
    .fontSize(12)
    .fillColor('#334155')
    .text('for successfully completing all coursework, assignments, and assessments for the course', 80, 228, {
      width: W - 160,
      align: 'center'
    });

  // Course Title
  doc
    .font('Helvetica-Bold')
    .fontSize(21)
    .fillColor('#0369A1')
    .text(courseTitle || 'Course', 70, 252, {
      width: W - 140,
      align: 'center'
    });

  if (courseCategory) {
    doc
      .font('Helvetica')
      .fontSize(10)
      .fillColor('#64748B')
      .text(`Subject Area: ${courseCategory}`, 70, 282, {
        width: W - 140,
        align: 'center'
      });
  }

  // Academic Performance / Marks Scorecard Box
  const boxX = 78;
  const boxY = 308;
  const boxW = W - 156;
  const boxH = 82;

  doc.roundedRect(boxX, boxY, boxW, boxH, 8).fillAndStroke('#F8FAFC', '#CBD5E1');
  // Header strip inside scorecard
  doc.roundedRect(boxX, boxY, boxW, 24, 8).fill('#1E3A8A');
  doc.rect(boxX, boxY + 14, boxW, 10).fill('#1E3A8A');
  doc
    .font('Helvetica-Bold')
    .fontSize(9.5)
    .fillColor('#FFFFFF')
    .text('OFFICIAL ACADEMIC PERFORMANCE & MARKS SUMMARY', boxX, boxY + 7, {
      width: boxW,
      align: 'center'
    });

  const colW = boxW / 4;
  const assignmentsLabel =
    marks.totalAssignments === 0
      ? 'N/A'
      : marks.gradedAssignments > 0
      ? `${marks.assignmentEarned} / ${marks.assignmentMax}`
      : marks.completedAssignments > 0
      ? `${marks.completedAssignments}/${marks.totalAssignments} (Ungraded)`
      : 'Not Submitted';
  const quizzesLabel =
    marks.totalQuizzes === 0
      ? 'N/A'
      : `${marks.quizEarned} / ${marks.quizMax}`;
  const totalMarksLabel =
    marks.overallMax > 0
      ? `${marks.overallEarned} / ${marks.overallMax}`
      : 'Completed';
  const gradeLabel =
    marks.overallPercentage !== null
      ? `${marks.overallPercentage}% (${marks.grade})`
      : '100% (Completed)';

  const metrics = [
    { label: 'ASSIGNMENTS MARKS', value: assignmentsLabel },
    { label: 'QUIZZES MARKS', value: quizzesLabel },
    { label: 'TOTAL OBTAINED MARKS', value: totalMarksLabel },
    { label: 'SCORE & GRADE', value: gradeLabel }
  ];

  metrics.forEach((metric, idx) => {
    const cx = boxX + idx * colW;
    if (idx > 0) {
      doc
        .moveTo(cx, boxY + 30)
        .lineTo(cx, boxY + boxH - 8)
        .lineWidth(0.8)
        .stroke('#E2E8F0');
    }
    doc
      .font('Helvetica-Bold')
      .fontSize(8)
      .fillColor('#64748B')
      .text(metric.label, cx + 6, boxY + 34, { width: colW - 12, align: 'center' });

    doc
      .font('Helvetica-Bold')
      .fontSize(13)
      .fillColor(idx === 3 ? '#0369A1' : '#0F172A')
      .text(metric.value, cx + 6, boxY + 51, { width: colW - 12, align: 'center' });
  });

  // Footer: Instructor signature, Center Gold Seal, Issue Date & Authority
  const sigY = 456;

  // Left signature block
  doc.moveTo(95, sigY).lineTo(275, sigY).lineWidth(1).stroke('#475569');
  doc
    .font('Helvetica-Bold')
    .fontSize(11)
    .fillColor('#0F172A')
    .text(instructorName || 'Course Instructor', 95, sigY + 7, { width: 180, align: 'center' });
  doc
    .font('Helvetica')
    .fontSize(9)
    .fillColor('#64748B')
    .text('Course Instructor', 95, sigY + 23, { width: 180, align: 'center' });

  // Center Gold Seal
  drawGoldSeal(doc, W / 2, sigY - 4);

  // Right date & authority block
  doc.moveTo(W - 275, sigY).lineTo(W - 95, sigY).lineWidth(1).stroke('#475569');
  doc
    .font('Helvetica-Bold')
    .fontSize(11)
    .fillColor('#0F172A')
    .text(issuedDate, W - 275, sigY + 7, { width: 180, align: 'center' });
  doc
    .font('Helvetica')
    .fontSize(9)
    .fillColor('#64748B')
    .text('Date of Issue • AI LMS Academic Board', W - 275, sigY + 23, { width: 180, align: 'center' });

  // Bottom Certificate Verification ID strip
  doc
    .font('Helvetica')
    .fontSize(8.5)
    .fillColor('#64748B')
    .text(`Certificate Verification ID: ${certificateId}`, 60, H - 46, {
      width: W - 120,
      align: 'center'
    });

  doc.end();
}

module.exports = { calculateGrade, renderCertificatePdf };
