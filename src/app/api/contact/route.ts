import { NextRequest, NextResponse } from 'next/server';
import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY || '');

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, email, phone, projectType, budget, message } = body;

    if (!name || !email || !phone || !message) {
      return NextResponse.json(
        { error: 'Name, email, phone number, and message are required fields.' },
        { status: 400 }
      );
    }

    const safeName = escapeHtml(name);
    const safeEmail = escapeHtml(email);
    const phoneStr = String(phone).trim();
    if (!/^\+?[0-9\s\-()]{7,20}$/.test(phoneStr)) {
      return NextResponse.json(
        { error: 'Please enter a valid phone number.' },
        { status: 400 }
      );
    }
    const safePhone = escapeHtml(phoneStr);
    const phoneDigits = phoneStr.replace(/[^0-9]/g, '');
    const safeProjectType = projectType ? escapeHtml(projectType) : '';
    const safeBudget = budget ? escapeHtml(budget) : '';
    const safeMessage = escapeHtml(message);

    // 1. Admin Email Template (Dark Theme Luxury UI)
    const adminHtml = `
      <!DOCTYPE html>
      <html lang="en">
        <head>
          <meta charset="utf-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <title>New Website Project Inquiry</title>
        </head>
        <body style="margin: 0; padding: 0; background-color: #050507; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif; -webkit-font-smoothing: antialiased;">
          <table width="100%" border="0" cellspacing="0" cellpadding="0" style="background-color: #050507; padding: 40px 16px;">
            <tr>
              <td align="center">
                <table width="100%" border="0" cellspacing="0" cellpadding="0" style="max-width: 620px; background-color: #0f0f13; border: 1px solid #22222a; border-radius: 16px; overflow: hidden; box-shadow: 0 20px 50px rgba(0, 0, 0, 0.7);">
                  
                  <!-- Header Banner -->
                  <tr>
                    <td style="padding: 32px 36px 24px 36px; background: linear-gradient(180deg, #181820 0%, #0f0f13 100%); border-bottom: 1px solid #22222a;">
                      <table width="100%" border="0" cellspacing="0" cellpadding="0">
                        <tr>
                          <td>
                            <div style="font-family: monospace; font-size: 11px; color: #800020; text-transform: uppercase; letter-spacing: 0.2em; font-weight: 700; margin-bottom: 6px;">
                              ✦ NEW PROJECT INQUIRY
                            </div>
                            <h1 style="margin: 0; color: #ffffff; font-size: 24px; font-weight: 700; letter-spacing: -0.02em;">
                              ${safeName} reached out
                            </h1>
                          </td>
                          <td align="right" valign="top">
                            <div style="display: inline-block; background-color: #1C0006; border: 1px solid #800020; color: #F2E6E9; font-size: 11px; font-weight: 600; padding: 6px 14px; border-radius: 9999px;">
                              New Lead
                            </div>
                          </td>
                        </tr>
                      </table>
                    </td>
                  </tr>

                  <!-- Body Content -->
                  <tr>
                    <td style="padding: 32px 36px;">
                      
                      <!-- Quick Stats Grid -->
                      <table width="100%" border="0" cellspacing="0" cellpadding="0" style="margin-bottom: 28px;">
                        <tr>
                          ${
                            safeProjectType
                              ? `<td width="50%" style="padding-right: 8px;">
                                  <div style="background-color: #14141a; border: 1px solid #22222a; border-radius: 12px; padding: 16px;">
                                    <div style="font-size: 10px; color: #71717a; text-transform: uppercase; letter-spacing: 0.1em; margin-bottom: 4px; font-weight: 600;">Project Scope</div>
                                    <div style="font-size: 15px; color: #800020; font-weight: 600;">${safeProjectType}</div>
                                  </div>
                                </td>`
                              : ''
                          }
                          ${
                            safeBudget
                              ? `<td width="50%" style="padding-left: 8px;">
                                  <div style="background-color: #14141a; border: 1px solid #22222a; border-radius: 12px; padding: 16px;">
                                    <div style="font-size: 10px; color: #71717a; text-transform: uppercase; letter-spacing: 0.1em; margin-bottom: 4px; font-weight: 600;">Budget Target</div>
                                    <div style="font-size: 15px; color: #A61C38; font-weight: 600;">${safeBudget}</div>
                                  </div>
                                </td>`
                              : ''
                          }
                        </tr>
                      </table>

                      <!-- Contact Details Card -->
                      <div style="background-color: #14141a; border: 1px solid #22222a; border-radius: 12px; padding: 20px; margin-bottom: 28px;">
                        <table width="100%" border="0" cellspacing="0" cellpadding="0">
                          <tr>
                            <td style="padding-bottom: 12px;">
                              <div style="font-size: 10px; color: #71717a; text-transform: uppercase; letter-spacing: 0.1em; font-weight: 600; margin-bottom: 4px;">Client Name</div>
                              <div style="font-size: 16px; color: #ffffff; font-weight: 600;">${safeName}</div>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              <div style="font-size: 10px; color: #71717a; text-transform: uppercase; letter-spacing: 0.1em; font-weight: 600; margin-bottom: 4px;">Email Address</div>
                              <a href="mailto:${safeEmail}" style="font-size: 15px; color: #60a5fa; text-decoration: none; font-weight: 500;">${safeEmail}</a>
                            </td>
                          </tr>
                          <tr>
                            <td style="padding-top: 12px;">
                              <div style="font-size: 10px; color: #71717a; text-transform: uppercase; letter-spacing: 0.1em; font-weight: 600; margin-bottom: 4px;">Phone / WhatsApp</div>
                              <a href="tel:${safePhone.replace(/\s/g, '')}" style="font-size: 15px; color: #60a5fa; text-decoration: none; font-weight: 500;">${safePhone}</a>
                              &nbsp;·&nbsp;<a href="https://wa.me/${phoneDigits}" style="font-size: 13px; color: #25D366; text-decoration: none; font-weight: 500;">WhatsApp</a>
                            </td>
                          </tr>
                        </table>
                      </div>

                      <!-- Message Box -->
                      <div style="margin-bottom: 32px;">
                        <div style="font-size: 11px; color: #71717a; text-transform: uppercase; letter-spacing: 0.1em; font-weight: 600; margin-bottom: 10px;">Client Message</div>
                        <div style="background-color: #09090c; border: 1px solid #1f1f26; border-left: 3px solid #800020; border-radius: 8px; padding: 20px; color: #e4e4e7; font-size: 15px; line-height: 1.65; white-space: pre-wrap; word-break: break-word;">${safeMessage}</div>
                      </div>

                      <!-- Action Buttons -->
                      <table width="100%" border="0" cellspacing="0" cellpadding="0">
                        <tr>
                          <td align="center">
                            <a href="mailto:${safeEmail}?subject=Re:%20Your%20Project%20Inquiry%20-%20Elitempire" style="display: inline-block; background: linear-gradient(135deg, #1C0006 0%, #4D0012 100%); border: 1px solid #800020; color: #ffffff; font-size: 14px; font-weight: 600; text-decoration: none; padding: 14px 28px; border-radius: 10px; box-shadow: 0 4px 15px rgba(28, 0, 6, 0.6);">
                              Reply to ${safeName}
                            </a>
                          </td>
                        </tr>
                      </table>

                    </td>
                  </tr>

                  <!-- Footer -->
                  <tr>
                    <td style="padding: 20px 36px; background-color: #09090c; border-top: 1px solid #1f1f26; text-align: center;">
                      <div style="font-size: 11px; color: #52525b; font-family: monospace;">
                        ELITEMPIRE STUDIO · AUTOMATED NOTIFICATION SYSTEM
                      </div>
                    </td>
                  </tr>

                </table>
              </td>
            </tr>
          </table>
        </body>
      </html>
    `;

    // 2. Customer Confirmation Email Template
    const customerHtml = `
      <!DOCTYPE html>
      <html lang="en">
        <head>
          <meta charset="utf-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <title>Thank You for Contacting Elitempire</title>
        </head>
        <body style="margin: 0; padding: 0; background-color: #050507; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif; -webkit-font-smoothing: antialiased;">
          <table width="100%" border="0" cellspacing="0" cellpadding="0" style="background-color: #050507; padding: 40px 16px;">
            <tr>
              <td align="center">
                <table width="100%" border="0" cellspacing="0" cellpadding="0" style="max-width: 620px; background-color: #0f0f13; border: 1px solid #22222a; border-radius: 16px; overflow: hidden; box-shadow: 0 20px 50px rgba(0, 0, 0, 0.7);">
                  
                  <!-- Brand Header -->
                  <tr>
                    <td style="padding: 36px 36px 28px 36px; background: linear-gradient(180deg, #181820 0%, #0f0f13 100%); border-bottom: 1px solid #22222a; text-align: center;">
                      <div style="font-family: monospace; font-size: 12px; color: #800020; text-transform: uppercase; letter-spacing: 0.3em; font-weight: 700; margin-bottom: 8px;">
                        ELITEMPIRE
                      </div>
                      <h1 style="margin: 0; color: #ffffff; font-size: 26px; font-weight: 700; letter-spacing: -0.02em;">
                        Thank you for reaching out!
                      </h1>
                    </td>
                  </tr>

                  <!-- Content -->
                  <tr>
                    <td style="padding: 36px;">
                      <p style="margin: 0 0 20px 0; color: #e4e4e7; font-size: 16px; line-height: 1.6;">
                        Hi <strong style="color: #ffffff;">${safeName}</strong>,
                      </p>
                      <p style="margin: 0 0 24px 0; color: #a1a1aa; font-size: 15px; line-height: 1.6;">
                        We have successfully received your inquiry for your upcoming project. Our team is reviewing your requirements and will reach out to you within <strong style="color: #800020;">24 hours</strong> to discuss the next steps.
                      </p>

                      <!-- Summary Box -->
                      <div style="background-color: #14141a; border: 1px solid #22222a; border-radius: 12px; padding: 24px; margin-bottom: 28px;">
                        <div style="font-size: 11px; color: #800020; text-transform: uppercase; letter-spacing: 0.15em; font-weight: 700; margin-bottom: 16px;">
                          SUMMARY OF YOUR INQUIRY
                        </div>
                        
                        ${
                          safeProjectType
                            ? `<div style="margin-bottom: 12px; font-size: 14px; color: #a1a1aa;">
                                <strong style="color: #ffffff;">Project Type:</strong> ${safeProjectType}
                              </div>`
                            : ''
                        }
                        ${
                          safeBudget
                            ? `<div style="margin-bottom: 12px; font-size: 14px; color: #a1a1aa;">
                                <strong style="color: #ffffff;">Estimated Budget:</strong> ${safeBudget}
                              </div>`
                            : ''
                        }
                        <div style="font-size: 14px; color: #a1a1aa;">
                          <strong style="color: #ffffff;">Message:</strong>
                          <div style="margin-top: 6px; color: #d4d4d8; font-size: 14px; line-height: 1.5; font-style: italic; background-color: #09090c; padding: 12px 16px; border-radius: 6px;">
                            "${safeMessage}"
                          </div>
                        </div>
                      </div>

                      <!-- Urgent WhatsApp Option -->
                      <div style="background-color: rgba(28,0,6,0.75); border: 1px solid rgba(128,0,32,0.35); border-radius: 12px; padding: 20px; text-align: center; margin-bottom: 32px;">
                        <div style="font-size: 14px; color: #F2E6E9; font-weight: 600; margin-bottom: 8px;">
                          Need a faster response?
                        </div>
                        <p style="margin: 0 0 16px 0; font-size: 13px; color: #a1a1aa;">
                          Connect directly with our team on WhatsApp for instant discussions.
                        </p>
                        <a href="https://wa.me/919910408544?text=Hello%20Elitempire%20Team!%20I'd%20like%20to%20follow%20up%20on%20my%20project%20inquiry." style="display: inline-block; background-color: #1C0006; border: 1px solid #800020; color: #FFFFFF; font-size: 13px; font-weight: 700; text-decoration: none; padding: 10px 22px; border-radius: 9999px;">
                          Chat on WhatsApp (+91 9910408544)
                        </a>
                      </div>

                      <p style="margin: 0; color: #a1a1aa; font-size: 14px; line-height: 1.6;">
                        Best regards,<br>
                        <strong style="color: #ffffff;">Anshul Bhardwaj &amp; Ria Sekhri</strong><br>
                        <span style="font-size: 13px; color: #71717a;">Founders, Elitempire Studio</span>
                      </p>
                    </td>
                  </tr>

                  <!-- Footer -->
                  <tr>
                    <td style="padding: 24px 36px; background-color: #09090c; border-top: 1px solid #1f1f26; text-align: center;">
                      <div style="font-size: 12px; color: #71717a; margin-bottom: 6px;">
                        Software &amp; App Development Studio · Jaipur, India
                      </div>
                      <div style="font-size: 11px; color: #52525b; font-family: monospace;">
                        © ${new Date().getFullYear()} Elitempire. All rights reserved.
                      </div>
                    </td>
                  </tr>

                </table>
              </td>
            </tr>
          </table>
        </body>
      </html>
    `;

    // Send email to Admin
    const adminResult = await resend.emails.send({
      from: 'Elitempire Inquiries <onboarding@resend.dev>',
      to: ['elitempire.in@gmail.com'],
      replyTo: email,
      subject: `New Project Inquiry from ${name}${projectType ? ` [${projectType}]` : ''}`,
      html: adminHtml,
    });

    if (adminResult.error) {
      console.error('Resend Admin Email Error:', adminResult.error);
      return NextResponse.json({ error: adminResult.error.message }, { status: 500 });
    }

    // Send confirmation to customer (if domain verified)
    try {
      await resend.emails.send({
        from: 'Elitempire Studio <onboarding@resend.dev>',
        to: [email],
        subject: `We've received your inquiry - Elitempire Studio`,
        html: customerHtml,
      });
    } catch (customerError) {
      console.warn('Customer email notice:', customerError);
    }

    return NextResponse.json({ success: true, data: adminResult.data });
  } catch (err: unknown) {
    console.error('Contact API error:', err);
    const errorMessage = err instanceof Error ? err.message : 'Internal Server Error';
    return NextResponse.json({ error: errorMessage }, { status: 500 });
  }
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}
