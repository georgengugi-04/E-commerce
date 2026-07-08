import { jsPDF } from 'jspdf'

export function generateBrochurePdf() {
  const doc = new jsPDF({ unit: 'pt', format: 'letter' })
  const inkColor = [18, 32, 58]
  const brassColor = [201, 162, 39]

  doc.setFillColor(...inkColor)
  doc.rect(0, 0, 612, 120, 'F')
  doc.setTextColor(246, 243, 236)
  doc.setFont('times', 'bold')
  doc.setFontSize(28)
  doc.text('Meridian & Co', 48, 65)
  doc.setFont('helvetica', 'normal')
  doc.setFontSize(11)
  doc.text('Consulting & Delivery — Company Overview', 48, 90)

  doc.setTextColor(...inkColor)
  doc.setFont('helvetica', 'bold')
  doc.setFontSize(13)
  doc.text('What we do', 48, 160)
  doc.setFont('helvetica', 'normal')
  doc.setFontSize(11)
  doc.text(
    doc.splitTextToSize(
      'Meridian & Co partners with growing teams on strategy, delivery, and the software that ' +
        'connects the two. We work in short, accountable cycles and hand off systems your team can run without us.',
      500
    ),
    48,
    180
  )

  doc.setDrawColor(...brassColor)
  doc.setLineWidth(1)
  doc.line(48, 220, 564, 220)

  doc.setFont('helvetica', 'bold')
  doc.setFontSize(13)
  doc.text('Get in touch', 48, 250)
  doc.setFont('helvetica', 'normal')
  doc.setFontSize(11)
  doc.text('hello@meridianco.example  ·  +1 (555) 019-2044', 48, 270)

  doc.save('meridian-co-overview.pdf')
}
