import { Resend } from 'resend'

const resendApiKey = import.meta.env.VITE_RESEND_API_KEY as string || process.env.RESEND_API_KEY as string

export const resend = resendApiKey ? new Resend(resendApiKey) : null

export const sendEmail = async (to: string, subject: string, html: string) => {
  if (!resend) {
    console.error('Resend is not configured')
    return { error: 'Email service not configured' }
  }

  try {
    const data = await resend.emails.send({
      from: 'NORROW.DEV <noreply@norrow.dev>',
      to,
      subject,
      html,
    })
    return { data }
  } catch (error) {
    console.error('Error sending email:', error)
    return { error }
  }
}

export const sendWelcomeEmail = async (to: string, name: string, baseUrl: string = 'https://norrow.dev') => {
  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <h1 style="color: #1488fc;">Welcome to NORROW.DEV, ${name}!</h1>
      <p>Thank you for signing up. We're excited to have you on board.</p>
      <p>Get started by exploring our dashboard and creating your first project.</p>
      <a href="${baseUrl}/dashboard" style="display: inline-block; padding: 12px 24px; background-color: #1488fc; color: white; text-decoration: none; border-radius: 4px; margin-top: 20px;">Go to Dashboard</a>
    </div>
  `
  return sendEmail(to, 'Welcome to NORROW.DEV', html)
}
