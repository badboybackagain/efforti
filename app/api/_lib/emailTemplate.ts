type EmailDetail = {
  label: string;
  value: string;
  preserveNewlines?: boolean;
};

type EmailTemplateOptions = {
  title: string;
  intro: string;
  details: EmailDetail[];
  footer?: string;
  ctaLabel?: string;
  ctaHref?: string;
};

const escapeHtml = (value: string) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

const formatDetailValue = (detail: EmailDetail) => {
  const safeValue = escapeHtml(detail.value || "N/A");
  return detail.preserveNewlines
    ? safeValue.replace(/\r?\n/g, "<br />")
    : safeValue;
};

export function buildEmailTemplate(options: EmailTemplateOptions) {
  const detailRows = options.details
    .map(
      (detail) => `
          <tr>
            <td style="padding:10px 0;color:#6b7280;font-size:13px;width:140px;vertical-align:top;">
              ${escapeHtml(detail.label)}
            </td>
            <td style="padding:10px 0;color:#111827;font-size:14px;">
              ${formatDetailValue(detail)}
            </td>
          </tr>`
    )
    .join("");

  const ctaHtml =
    options.ctaLabel && options.ctaHref
      ? `
          <tr>
            <td style="padding-top:24px;">
              <a href="${escapeHtml(
                options.ctaHref
              )}" style="background:#111827;color:#ffffff;text-decoration:none;padding:12px 18px;border-radius:999px;font-size:14px;display:inline-block;">
                ${escapeHtml(options.ctaLabel)}
              </a>
            </td>
          </tr>`
      : "";

  const footerHtml = options.footer
    ? `
          <tr>
            <td style="padding-top:24px;color:#6b7280;font-size:12px;">
              ${escapeHtml(options.footer)}
            </td>
          </tr>`
    : "";

  const html = `
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width,initial-scale=1" />
    <title>${escapeHtml(options.title)}</title>
  </head>
  <body style="margin:0;background:#f5f5f2;font-family:Arial,Helvetica,sans-serif;color:#111827;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#f5f5f2;padding:32px 12px;">
      <tr>
        <td align="center">
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:640px;background:#ffffff;border-radius:20px;padding:32px 28px;border:1px solid #e5e7eb;">
            <tr>
              <td>
                <div style="font-size:12px;letter-spacing:0.12em;text-transform:uppercase;color:#9ca3af;">Efforti</div>
                <h1 style="margin:12px 0 8px;font-size:24px;line-height:1.2;">${escapeHtml(
                  options.title
                )}</h1>
                <p style="margin:0;color:#4b5563;font-size:14px;">${escapeHtml(
                  options.intro
                )}</p>
              </td>
            </tr>
            <tr>
              <td style="padding-top:18px;">
                <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border-top:1px solid #e5e7eb;">
                  ${detailRows}
                </table>
              </td>
            </tr>
            ${ctaHtml}
            ${footerHtml}
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>
  `.trim();

  const textDetails = options.details
    .map((detail) => `${detail.label}: ${detail.value || "N/A"}`)
    .join("\n");

  const text = [options.title, "", options.intro, "", textDetails]
    .concat(options.footer ? ["", options.footer] : [])
    .join("\n");

  return { html, text };
}

type ReportDownloadUserEmailOptions = {
  reportTitle: string;
  firstName: string;
  downloadUrl: string;
};

export function buildReportDownloadUserEmail(
  options: ReportDownloadUserEmailOptions
) {
  const safeName = escapeHtml(options.firstName || "there");
  const safeReport = escapeHtml(options.reportTitle || "Leadership Report");
  const safeUrl = escapeHtml(options.downloadUrl);

  const html = `
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width,initial-scale=1" />
    <title>Here’s your requested resource</title>
  </head>
  <body style="margin:0;background:#0f172a;font-family:Arial,Helvetica,sans-serif;color:#0f172a;">
    <div style="display:none;max-height:0;overflow:hidden;opacity:0;color:transparent;">
Here’s your requested resource
    </div>
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#0f172a;padding:36px 12px;">
      <tr>
        <td align="center">
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:640px;background:#f8fafc;border-radius:24px;overflow:hidden;">
            <tr>
              <td style="background:#1e4ed8;padding:28px 28px 24px;">
                <h1 style="margin:10px 0 6px;font-size:26px;line-height:1.2;color:#f8fafc;">Your report is ready!</h1>
              </td>
            </tr>
            <tr>
              <td style="padding:28px;">
                <p style="margin:0 0 14px;font-size:16px;color:#111827;">
                 Hi ${safeName},
                </p>
                <p>Thanks for requesting the ${safeReport}.</p>
                <p>This research looks at a common challenge leaders face as teams grow: losing visibility into execution, decisions, and ownership even while staying busy all day.</p>
                <p>Inside the report, you’ll find data-backed insights on the cost of ambiguity, why clarity breaks at scale, and how high-performing organizations design clarity into how work operates.</p>
                <p>We hope this helps as you think about execution, alignment, and leadership in a more complex work environment.</p>
                <div style="padding-top:2px;">
                  <a href="${safeUrl}" style="background:#1d4ed8;color:#ffffff;text-decoration:none;padding:14px 22px;border-radius:999px;font-size:14px;display:inline-block;">
                    Download the report
                  </a>
                </div>
                <p style="margin:18px 0 0;color:#475569;font-size:13px;">
                 Best regards,<br/>
                  Team Efforti
                </p>
              </td>
            </tr>
            <tr>
              <td style="padding:18px 28px 26px;background:#f1f5f9;color:#64748b;font-size:12px;">
                This email was sent because you requested a report from Efforti.
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>
  `.trim();

  const text = [
    "Your report is ready",
    "",
    `Hi ${options.firstName || "there"},`,
    `Your ${options.reportTitle || "Leadership Report"} is ready to download.`,
    "",
    "Highlights:",
    "- Leadership signal summary",
    "- Actionable recommendations",
    "- Benchmark insights for your team",
    "",
    `Download: ${options.downloadUrl}`,
    "",
    "Reply to this email if you want a walkthrough.",
  ].join("\n");

  return { html, text };
}

export function buildLeadership2026UserEmail(
  options: ReportDownloadUserEmailOptions
) {
  const safeName = escapeHtml(options.firstName || "there");
  const safeUrl = escapeHtml(options.downloadUrl);

  const html = `
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width,initial-scale=1" />
    <title>Your Leadership 2026 whitepaper is ready</title>
  </head>
  <body style="margin:0;background:#0f172a;font-family:Arial,Helvetica,sans-serif;color:#0f172a;">
    <div style="display:none;max-height:0;overflow:hidden;opacity:0;color:transparent;">
Your Leadership 2026 whitepaper is ready
    </div>
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#0f172a;padding:36px 12px;">
      <tr>
        <td align="center">
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:640px;background:#f8fafc;border-radius:24px;overflow:hidden;">
            <tr>
              <td style="background:#1e4ed8;padding:28px 28px 24px;">
                <h1 style="margin:10px 0 6px;font-size:26px;line-height:1.2;color:#f8fafc;">Your Leadership 2026 whitepaper is ready</h1>
              </td>
            </tr>
            <tr>
              <td style="padding:28px;">
                <p style="margin:0 0 14px;font-size:16px;color:#111827;">
                 Hi ${safeName},
                </p>
                <p>Thanks for requesting the Leadership 2026 whitepaper.</p>
                <p>This research explores a challenge many leaders are quietly experiencing as organizations scale and work becomes more distributed: maintaining visibility into execution once decisions leave the room.</p>
                <p>Inside the whitepaper, you&apos;ll find data-backed insights into where execution slows, why follow-ups increase, and how visibility gaps affect confidence during delivery. It also examines how leaders are approaching AI thoughtfully, using it to strengthen clarity without giving up accountability.</p>
                <p>We hope this helps you reflect on how visibility shapes alignment, decision quality, and momentum inside your organization.</p>
                <div style="padding-top:2px;">
                  <a href="${safeUrl}" style="background:#1d4ed8;color:#ffffff;text-decoration:none;padding:14px 22px;border-radius:999px;font-size:14px;display:inline-block;">
                    Download the Whitepaper
                  </a>
                </div>
                <p style="margin:18px 0 0;color:#475569;font-size:13px;">
                 Best regards,<br/>
                  Team Efforti
                </p>
              </td>
            </tr>
            <tr>
              <td style="padding:18px 28px 26px;background:#f1f5f9;color:#64748b;font-size:12px;">
                This email was sent because you requested a report from Efforti.
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>
  `.trim();

  const text = [
    "Your Leadership 2026 whitepaper is ready",
    "",
    `Hi ${options.firstName || "there"},`,
    "Thanks for requesting the Leadership 2026 whitepaper.",
    "This research explores a challenge many leaders are quietly experiencing as organizations scale and work becomes more distributed: maintaining visibility into execution once decisions leave the room.",
    "Inside the whitepaper, you'll find data-backed insights into where execution slows, why follow-ups increase, and how visibility gaps affect confidence during delivery. It also examines how leaders are approaching AI thoughtfully, using it to strengthen clarity without giving up accountability.",
    "We hope this helps you reflect on how visibility shapes alignment, decision quality, and momentum inside your organization.",
    "",
    `Download the Whitepaper: ${options.downloadUrl}`,
    "",
    "Best regards,",
    "Team Efforti",
  ].join("\n");

  return { html, text };
}

export function buildProjectManagers2026UserEmail(
  options: ReportDownloadUserEmailOptions
) {
  const safeName = escapeHtml(options.firstName || "there");
  const safeUrl = escapeHtml(options.downloadUrl);

  const html = `
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width,initial-scale=1" />
    <title>Your Project Managers 2026 whitepaper is ready</title>
  </head>
  <body style="margin:0;background:#0f172a;font-family:Arial,Helvetica,sans-serif;color:#0f172a;">
    <div style="display:none;max-height:0;overflow:hidden;opacity:0;color:transparent;">
Your Project Managers 2026 whitepaper is ready
    </div>
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#0f172a;padding:36px 12px;">
      <tr>
        <td align="center">
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:640px;background:#f8fafc;border-radius:24px;overflow:hidden;">
            <tr>
              <td style="background:#1e4ed8;padding:28px 28px 24px;">
                <h1 style="margin:10px 0 6px;font-size:26px;line-height:1.2;color:#f8fafc;">Your Project Managers 2026 whitepaper is ready</h1>
              </td>
            </tr>
            <tr>
              <td style="padding:28px;">
                <p style="margin:0 0 14px;font-size:16px;color:#111827;">
                 Hi ${safeName},
                </p>
                <p>Thanks for requesting the Project Managers 2026 whitepaper.</p>
                <p>This research looks at a common delivery challenge project managers face today: keeping execution visible once plans move into motion across tools, teams, and timelines.</p>
                <p>Inside the whitepaper, you'll find data-backed insights into where project drift begins, why coordination effort continues to rise, and how structured visibility reduces follow-ups and stabilizes delivery. It also explores how AI can support planning and tracking while keeping decision responsibility human.</p>
                <p>We hope this report helps you think about execution clarity, workload balance, and delivery confidence in a more distributed project environment.</p>
                <div style="padding-top:2px;">
                  <a href="${safeUrl}" style="background:#1d4ed8;color:#ffffff;text-decoration:none;padding:14px 22px;border-radius:999px;font-size:14px;display:inline-block;">
                    Download the Whitepaper
                  </a>
                </div>
                <p style="margin:18px 0 0;color:#475569;font-size:13px;">
                 Best regards,<br/>
                  Team Efforti
                </p>
              </td>
            </tr>
            <tr>
              <td style="padding:18px 28px 26px;background:#f1f5f9;color:#64748b;font-size:12px;">
                This email was sent because you requested a report from Efforti.
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>
  `.trim();

  const text = [
    "Your Project Managers 2026 whitepaper is ready",
    "",
    `Hi ${options.firstName || "there"},`,
    "Thanks for requesting the Project Managers 2026 whitepaper.",
    "This research looks at a common delivery challenge project managers face today: keeping execution visible once plans move into motion across tools, teams, and timelines.",
    "Inside the whitepaper, you'll find data-backed insights into where project drift begins, why coordination effort continues to rise, and how structured visibility reduces follow-ups and stabilizes delivery. It also explores how AI can support planning and tracking while keeping decision responsibility human.",
    "We hope this report helps you think about execution clarity, workload balance, and delivery confidence in a more distributed project environment.",
    "",
    `Download the Whitepaper: ${options.downloadUrl}`,
    "",
    "Best regards,",
    "Team Efforti",
  ].join("\n");

  return { html, text };
}
