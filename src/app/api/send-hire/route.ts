import { NextRequest, NextResponse } from 'next/server'
import { Resend } from 'resend'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

const resend = new Resend(process.env.RESEND_API_KEY)

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { name, email, company, role, message, budget } = body

    if (!name || !email || !message) {
      return NextResponse.json(
        { success: false, error: 'Name, email, and message are required.' },
        { status: 400 }
      )
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { success: false, error: 'Invalid email address.' },
        { status: 400 }
      )
    }

    if (!process.env.RESEND_API_KEY) {
      console.log('📧 HIRE ME FORM (no API key set):')
      console.log('From:', name, '<' + email + '>')
      console.log('Company:', company, '| Role:', role)
      console.log('Budget:', budget)
      console.log('Message:', message)
      return NextResponse.json({ success: true })
    }

    const toEmail = process.env.CONTACT_EMAIL || 'samarthmutagekar.dev@gmail.com'

    const { data, error } = await resend.emails.send({
      from: 'Portfolio Contact <onboarding@resend.dev>',
      to: toEmail,
      replyTo: email,
      subject: `[Hire Me] ${name} from ${company || 'Unknown Company'} — ${role || 'Role not specified'}`,
      html: `
        <div style="font-family: system-ui, sans-serif; max-width: 600px; margin: 0 auto; padding: 32px; background: #0a0a0a; color: #e5e5e5; border-radius: 12px;">
          <h2 style="color: #3b82f6; margin-bottom: 24px; font-size: 20px;">
            New Hire Me Request — Portfolio
          </h2>
          
          <table style="width:100%; border-collapse: collapse;">
            <tr style="border-bottom: 1px solid #222;">
              <td style="padding: 12px 0; color: #737373; font-size: 13px; width: 120px;">Name</td>
              <td style="padding: 12px 0; font-size: 15px;">${name}</td>
            </tr>
            <tr style="border-bottom: 1px solid #222;">
              <td style="padding: 12px 0; color: #737373; font-size: 13px;">Email</td>
              <td style="padding: 12px 0; font-size: 15px;">
                <a href="mailto:${email}" style="color: #3b82f6;">${email}</a>
              </td>
            </tr>
            <tr style="border-bottom: 1px solid #222;">
              <td style="padding: 12px 0; color: #737373; font-size: 13px;">Company</td>
              <td style="padding: 12px 0; font-size: 15px;">${company || '—'}</td>
            </tr>
            <tr style="border-bottom: 1px solid #222;">
              <td style="padding: 12px 0; color: #737373; font-size: 13px;">Role</td>
              <td style="padding: 12px 0; font-size: 15px;">${role || '—'}</td>
            </tr>
            <tr style="border-bottom: 1px solid #222;">
              <td style="padding: 12px 0; color: #737373; font-size: 13px;">Budget</td>
              <td style="padding: 12px 0; font-size: 15px;">${budget || '—'}</td>
            </tr>
          </table>
          
          <div style="margin-top: 24px; padding: 20px; background: #111; border-radius: 8px; border: 1px solid #222;">
            <p style="color: #737373; font-size: 12px; margin-bottom: 8px; text-transform: uppercase; letter-spacing: 0.08em;">Message</p>
            <p style="font-size: 15px; line-height: 1.7; white-space: pre-wrap;">${message}</p>
          </div>
          
          <p style="margin-top: 24px; color: #737373; font-size: 12px;">
            Sent from samarthmutagekar.dev portfolio · Reply directly to this email to respond.
          </p>
        </div>
      `,
    })

    if (error) {
      console.error('❌ Resend error:', error)
      return NextResponse.json(
        { success: false, error: 'Email send failed. Please try again.' },
        { status: 500 }
      )
    }

    console.log('✅ Hire Me email sent, id:', data?.id)
    return NextResponse.json({ success: true, id: data?.id })

  } catch (err) {
    console.error('❌ send-hire route error:', err)
    return NextResponse.json(
      { success: false, error: 'Server error. Please try again.' },
      { status: 500 }
    )
  }
}
