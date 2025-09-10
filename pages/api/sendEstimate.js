
import sgMail from '@sendgrid/mail'
import PDFDocument from 'pdfkit'
import { Readable } from 'stream'

sgMail.setApiKey(process.env.SENDGRID_API_KEY)

function generatePdf(result) {
  const doc = new PDFDocument()
  const stream = new Readable({ read() {} })
  doc.pipe(stream)

  doc.fontSize(18).text('Exilex Legal Professional Corporation', { align: 'center' })
  doc.moveDown()
  doc.fontSize(14).text('Closing Costs Estimate', { align: 'center' })
  doc.moveDown()

  doc.fontSize(12).text(`Price: $${result.price}`)
  doc.text(`Legal Fee: $${result.legalFee}`)
  doc.text(`Land Transfer Tax: $${result.tax.toFixed(2)}`)
  doc.text(`Total: $${result.total.toFixed(2)}`)

  doc.end()
  return doc
}

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' })
  const { email, result } = req.body

  try {
    const doc = generatePdf(result)
    const chunks = []
    doc.on('data', (chunk) => chunks.push(chunk))
    doc.on('end', async () => {
      const pdfBuffer = Buffer.concat(chunks)

      const msg = {
        to: [email, 'info@exilex.com'],
        from: 'info@exilex.com',
        subject: 'Closing Costs Estimate',
        text: 'Please see attached your closing cost estimate.',
        attachments: [
          {
            content: pdfBuffer.toString('base64'),
            filename: 'closing-costs-estimate.pdf',
            type: 'application/pdf',
            disposition: 'attachment',
          }
        ]
      }

      await sgMail.send(msg)
      res.status(200).json({ success: true })
    })
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: 'Failed to send email' })
  }
}
