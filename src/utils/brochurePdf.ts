import { jsPDF } from 'jspdf';
import { BUSINESS_INFO, BrochureItem } from '../data/siteData';

/**
 * Generates and downloads a bespoke multi-page luxury lookbook PDF for Mahotsav Events.
 */
export function downloadBrochurePdf(brochure: BrochureItem): void {
  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();

  // Cover Page (Obsidian Plum + Rose Brass luxury theme)
  doc.setFillColor(40, 22, 48); // #281630
  doc.rect(0, 0, pageWidth, pageHeight, 'F');

  // Subtle architectural border frame
  doc.setDrawColor(201, 142, 121); // #C98E79
  doc.setLineWidth(0.5);
  doc.rect(12, 12, pageWidth - 24, pageHeight - 24);
  doc.setLineWidth(0.2);
  doc.rect(15, 15, pageWidth - 30, pageHeight - 30);

  doc.setTextColor(201, 142, 121);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.text('MAHOTSAV EVENTS MANAGEMENT  •  DAVANGERE', pageWidth / 2, 34, { align: 'center' });

  doc.setTextColor(250, 248, 251);
  doc.setFont('times', 'bold');
  doc.setFontSize(28);
  const titleLines = doc.splitTextToSize(brochure.title, pageWidth - 48);
  doc.text(titleLines, pageWidth / 2, 74, { align: 'center' });

  doc.setTextColor(226, 183, 167);
  doc.setFont('times', 'italic');
  doc.setFontSize(15);
  const subLines = doc.splitTextToSize(brochure.subtitle, pageWidth - 52);
  doc.text(subLines, pageWidth / 2, 96, { align: 'center' });

  doc.setDrawColor(201, 154, 78);
  doc.line(pageWidth / 2 - 22, 112, pageWidth / 2 + 22, 112);

  doc.setTextColor(239, 232, 244);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(11);
  const summaryLines = doc.splitTextToSize(brochure.description, pageWidth - 56);
  doc.text(summaryLines, pageWidth / 2, 128, { align: 'center' });

  // Highlights box
  doc.setFillColor(29, 15, 36);
  doc.roundedRect(24, 158, pageWidth - 48, 68, 3, 3, 'F');
  doc.setDrawColor(201, 142, 121);
  doc.roundedRect(24, 158, pageWidth - 48, 68, 3, 3, 'S');

  doc.setTextColor(201, 154, 78);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.text('CURATED EDITION HIGHLIGHTS', 34, 172);

  doc.setTextColor(250, 248, 251);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10.5);
  brochure.highlights.forEach((item, idx) => {
    doc.text(`•  ${item}`, 34, 184 + idx * 10);
  });

  // Footer on Cover
  doc.setTextColor(201, 142, 121);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.text(`"${BUSINESS_INFO.tagline}"`, pageWidth / 2, 250, { align: 'center' });
  doc.setTextColor(220, 210, 228);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.text(`${BUSINESS_INFO.address}`, pageWidth / 2, 260, { align: 'center' });
  doc.text(`Call / WhatsApp: ${BUSINESS_INFO.phoneDisplay}  |  Instagram: ${BUSINESS_INFO.instagramHandle}`, pageWidth / 2, 268, {
    align: 'center',
  });

  // Page 2+: Detailed Curated Pages
  brochure.pages.forEach((page, index) => {
    doc.addPage();
    doc.setFillColor(250, 248, 251);
    doc.rect(0, 0, pageWidth, pageHeight, 'F');

    // Header band
    doc.setFillColor(40, 22, 48);
    doc.rect(0, 0, pageWidth, 28, 'F');
    doc.setTextColor(201, 142, 121);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9);
    doc.text(`MAHOTSAV EVENTS  •  ${brochure.category.toUpperCase()}`, 18, 17);
    doc.setTextColor(250, 248, 251);
    doc.text(`PAGE ${index + 2} OF ${brochure.pages.length + 1}`, pageWidth - 18, 17, { align: 'right' });

    // Page title
    doc.setTextColor(25, 19, 29);
    doc.setFont('times', 'bold');
    doc.setFontSize(22);
    doc.text(page.heading, 18, 48);

    doc.setTextColor(94, 84, 102);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(11);
    const introLines = doc.splitTextToSize(page.summary, pageWidth - 36);
    doc.text(introLines, 18, 58);

    let y = 78;
    page.bullets.forEach((bullet) => {
      doc.setFillColor(242, 237, 245);
      doc.roundedRect(18, y, pageWidth - 36, 18, 2, 2, 'F');
      doc.setTextColor(40, 22, 48);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(10.5);
      doc.text(bullet.title, 24, y + 7);
      doc.setTextColor(94, 84, 102);
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(9.5);
      doc.text(bullet.detail, 24, y + 13.5);
      y += 23;
    });

    // Consultation CTA footer
    doc.setDrawColor(201, 142, 121);
    doc.line(18, pageHeight - 32, pageWidth - 18, pageHeight - 32);
    doc.setTextColor(40, 22, 48);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.text('Book Your Private Consultation in Davangere', 18, pageHeight - 23);
    doc.setTextColor(94, 84, 102);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.text(
      `Phone / WhatsApp: ${BUSINESS_INFO.phoneDisplay}  |  Hours: ${BUSINESS_INFO.hours}  |  ${BUSINESS_INFO.address}`,
      18,
      pageHeight - 16
    );
  });

  const safeSlug = brochure.id.replace(/[^a-z0-9-]/gi, '-').toLowerCase();
  doc.save(`mahotsav-events-${safeSlug}.pdf`);
}
