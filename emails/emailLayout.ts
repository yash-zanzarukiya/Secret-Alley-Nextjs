function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

interface EmailLayoutOptions {
  preheader: string;
  heading: string;
  username: string;
  intro: string;
  otp: string;
  expiryText: string;
  footerNote: string;
}

/**
 * Shared monochrome email shell following vercel.com/design.md restraint:
 * table-based layout and inline styles for reliable rendering across
 * Gmail, Apple Mail, and Outlook without external image dependencies.
 */
export function renderEmailLayout({
  preheader,
  heading,
  username,
  intro,
  otp,
  expiryText,
  footerNote,
}: EmailLayoutOptions): string {
  const safeUsername = escapeHtml(username);
  const safeOtp = escapeHtml(otp);
  const safeHeading = escapeHtml(heading);
  const safeIntro = escapeHtml(intro);
  const safeExpiry = escapeHtml(expiryText);
  const safeFooterNote = escapeHtml(footerNote);
  const safePreheader = escapeHtml(preheader);

  return `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="color-scheme" content="light dark" />
    <meta name="supported-color-schemes" content="light dark" />
    <title>${safeHeading}</title>
  </head>
  <body style="margin:0;padding:0;background-color:#fafafa;color:#171717;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;-webkit-font-smoothing:antialiased;">
    <div style="display:none;max-height:0;overflow:hidden;opacity:0;color:transparent;">
      ${safePreheader}
    </div>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="width:100%;background-color:#fafafa;padding:40px 16px;">
      <tr>
        <td align="center">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:520px;width:100%;background-color:#ffffff;border:1px solid #eaeaea;border-radius:8px;overflow:hidden;">
            <tr>
              <td style="padding:28px 32px 0 32px;">
                <p style="margin:0;font-size:15px;font-weight:600;letter-spacing:-0.03em;color:#171717;">
                  Secret Alley
                </p>
              </td>
            </tr>
            <tr>
              <td style="padding:28px 32px 32px 32px;">
                <h1 style="margin:0 0 12px 0;font-size:24px;line-height:1.25;font-weight:500;letter-spacing:-0.03em;color:#171717;">
                  ${safeHeading}
                </h1>
                <p style="margin:0 0 24px 0;font-size:15px;line-height:1.6;color:#4d4d4d;">
                  Hi <strong style="font-weight:500;color:#171717;">@${safeUsername}</strong>, ${safeIntro}
                </p>

                <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="width:100%;background-color:#fafafa;border:1px solid #eaeaea;border-radius:6px;">
                  <tr>
                    <td align="center" style="padding:24px 16px;">
                      <p style="margin:0;font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,'Liberation Mono',monospace;font-size:32px;line-height:1;font-weight:600;letter-spacing:0.28em;padding-left:0.28em;color:#171717;font-variant-numeric:tabular-nums;">
                        ${safeOtp}
                      </p>
                    </td>
                  </tr>
                </table>

                <p style="margin:14px 0 0 0;font-size:13px;line-height:1.5;color:#4d4d4d;">
                  ${safeExpiry}
                </p>

                <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="width:100%;margin-top:28px;border-top:1px solid #eaeaea;">
                  <tr>
                    <td style="padding-top:20px;">
                      <p style="margin:0;font-size:13px;line-height:1.55;color:#666666;">
                        ${safeFooterNote}
                      </p>
                    </td>
                  </tr>
                </table>
              </td>
            </tr>
          </table>

          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:520px;width:100%;">
            <tr>
              <td style="padding:20px 8px 0 8px;">
                <p style="margin:0;font-size:12px;line-height:1.5;color:#666666;text-align:center;">
                  Secret Alley · Private anonymous messaging
                </p>
                <p style="margin:4px 0 0 0;font-size:12px;line-height:1.5;color:#888888;text-align:center;">
                  © 2026 Secret Alley
                </p>
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`;
}
