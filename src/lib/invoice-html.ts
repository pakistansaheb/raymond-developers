/**
 * The HTML body for invoice emails, laid out like the printed Raymond
 * Developers invoice. Pure (no imports, no env access) so it can be previewed
 * outside the app. Email clients need tables and inline styles.
 */

export type InvoiceHtmlData = {
  /** "Invoice", "Payment reminder" or "Final notice". */
  title: string;
  invoiceNumber: string;
  invoiceDate: string;
  dueDate: string;
  clientName: string;
  clientEmail: string;
  clientWebsite: string;
  itemDescription: string;
  /** Pounds, already formatted to two decimals. */
  amount: string;
  /** Opening line(s) above the invoice. */
  intro: string;
  /** Closing line(s) under the payment details. */
  note: string;
  bankAccountName: string;
  bankSortCode: string;
  bankAccountNumber: string;
};

const CONTACT_EMAIL = "info@raymonddevelopers.online";
const SITE = "raymonddevelopers.online";
const WHATSAPP = "07496 084292";

const SANS = "Archivo, 'Helvetica Neue', Helvetica, Arial, sans-serif";
const MONO = "'IBM Plex Mono', Menlo, Consolas, monospace";
const INK = "#0b0b0b";
const GREY = "#5f5f5f";
const LINE = "#d4d4d4";

function esc(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

const label = `font-family:${MONO};font-size:10px;letter-spacing:1px;text-transform:uppercase;color:${GREY};`;
const heading = `font-family:${SANS};font-size:13px;font-weight:800;text-transform:uppercase;color:${INK};`;
const body = `font-family:${SANS};font-size:14px;line-height:1.5;color:${INK};`;
const table = `role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"`;

function metaRow(name: string, value: string): string {
  return `<tr><td style="${label}padding:3px 14px 3px 0;white-space:nowrap;">${name}</td><td style="${body}font-size:13px;padding:3px 0;">${esc(value)}</td></tr>`;
}

function bankRow(name: string, value: string): string {
  return `<tr><td style="${body}font-size:13px;color:${GREY};padding:3px 14px 3px 0;white-space:nowrap;">${name}</td><td style="${body}font-size:13px;font-weight:600;padding:3px 0;">${esc(value)}</td></tr>`;
}

function totalRow(name: string, value: string): string {
  return `<tr><td style="${body}font-weight:600;padding:8px 0;border-bottom:1px solid ${LINE};">${name}</td><td align="right" style="${body}padding:8px 0;border-bottom:1px solid ${LINE};">£${esc(value)}</td></tr>`;
}

export function renderInvoiceHtml(d: InvoiceHtmlData): string {
  const th = `font-family:${MONO};font-size:10px;font-weight:500;letter-spacing:1px;text-transform:uppercase;color:#ffffff;background:#050505;padding:10px 8px;`;
  const td = `${body}font-size:13px;padding:12px 8px;border-bottom:1px solid ${LINE};vertical-align:top;`;

  return `<!doctype html>
<html lang="en-GB">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="light only">
<title>${esc(d.title)} ${esc(d.invoiceNumber)}</title>
<link href="https://fonts.googleapis.com/css2?family=Archivo:wght@400;600;800;900&family=IBM+Plex+Mono:wght@500&display=swap" rel="stylesheet">
</head>
<body style="margin:0;padding:0;background:#eeeeee;">
<div style="display:none;max-height:0;overflow:hidden;">${esc(d.title)} ${esc(d.invoiceNumber)}: £${esc(d.amount)}, due ${esc(d.dueDate)}.</div>
<table ${table} style="background:#eeeeee;"><tr><td align="center" style="padding:20px 10px;">
<table ${table} style="max-width:620px;background:#ffffff;border-radius:6px;">

  <tr><td style="padding:26px 24px 0;">
    <table ${table}><tr>
      <td style="vertical-align:top;">
        <div style="font-family:${SANS};font-size:19px;font-weight:900;text-transform:uppercase;letter-spacing:-0.3px;color:${INK};">Raymond Developers</div>
        <div style="${body}font-size:12px;color:#3d3d3d;padding-top:6px;line-height:1.6;">
          Websites and custom software<br>Birmingham, UK<br>
          <a href="https://${SITE}" style="color:#3d3d3d;text-decoration:none;">${SITE}</a><br>
          WhatsApp ${WHATSAPP}<br>
          <a href="mailto:${CONTACT_EMAIL}" style="color:#3d3d3d;text-decoration:none;">${CONTACT_EMAIL}</a>
        </div>
      </td>
      <td width="58" align="right" style="vertical-align:top;">
        <table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr><td width="54" height="54" align="center" bgcolor="#050505" style="background:#050505;border-radius:6px;font-family:${SANS};font-size:20px;font-weight:900;color:#ffffff;">RD</td></tr></table>
      </td>
    </tr></table>
  </td></tr>

  <tr><td style="padding:26px 24px 0;">
    <div style="font-family:${SANS};font-size:32px;font-weight:900;text-transform:uppercase;letter-spacing:-0.8px;color:${INK};line-height:1;">${esc(d.title)}</div>
    <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin-top:14px;">
      ${metaRow("Invoice no.", d.invoiceNumber)}
      ${metaRow("Invoice date", d.invoiceDate)}
      ${metaRow("Due date", d.dueDate)}
    </table>
    <p style="${body}margin:18px 0 0;">${esc(d.intro)}</p>
  </td></tr>

  <tr><td style="padding:18px 24px 0;">
    <div style="border-top:2px solid ${INK};padding-top:12px;">
      <div style="${heading}">Bill to</div>
      <div style="${body}padding-top:6px;">
        <strong>${esc(d.clientName)}</strong><br>
        ${esc(d.clientEmail)}${d.clientWebsite ? `<br>${esc(d.clientWebsite)}` : ""}
      </div>
    </div>
  </td></tr>

  <tr><td style="padding:18px 24px 0;">
    <table ${table} style="border-collapse:collapse;">
      <tr>
        <th align="left" style="${th}">Description</th>
        <th align="center" width="34" style="${th}">Qty</th>
        <th align="right" width="80" style="${th}">Amount</th>
      </tr>
      <tr>
        <td style="${td}">${esc(d.itemDescription)}</td>
        <td align="center" style="${td}">1</td>
        <td align="right" style="${td}">£${esc(d.amount)}</td>
      </tr>
    </table>
    <table role="presentation" align="right" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:300px;margin-top:6px;">
      ${totalRow("Subtotal", d.amount)}
      ${totalRow("Less amount already paid", "0.00")}
      <tr><td colspan="2" style="padding-top:10px;">
        <table ${table} style="border:2px solid ${INK};border-radius:6px;"><tr>
          <td style="${heading}font-weight:900;font-size:14px;padding:12px;">Amount due</td>
          <td align="right" style="font-family:${SANS};font-size:22px;font-weight:900;color:${INK};padding:12px;">£${esc(d.amount)}</td>
        </tr></table>
      </td></tr>
    </table>
  </td></tr>

  <tr><td style="padding:22px 24px 0;">
    <div style="border-top:2px solid ${INK};padding-top:12px;">
      <div style="${heading}">Pay by bank transfer</div>
      <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin-top:8px;">
        ${bankRow("Account name", d.bankAccountName)}
        ${bankRow("Sort code", d.bankSortCode)}
        ${bankRow("Account number", d.bankAccountNumber)}
        ${bankRow("Reference", d.invoiceNumber)}
      </table>
      <p style="${body}font-size:13px;margin:14px 0 0;">${esc(d.note)}</p>
    </div>
  </td></tr>

  <tr><td style="padding:22px 24px 24px;">
    <table ${table} bgcolor="#050505" style="background:#050505;border-radius:8px;"><tr><td style="padding:16px 18px;">
      <div style="${label}color:#a7a7a7;">Thank you for your business</div>
      <div style="font-family:${SANS};font-size:11px;font-weight:800;text-transform:uppercase;color:#ffffff;padding-top:8px;line-height:1.6;">Websites &middot; Web apps &middot; Dashboards &middot; Booking systems</div>
      <div style="font-family:${SANS};font-size:11px;color:#e8e8e8;border-top:1px solid #333333;margin-top:10px;padding-top:10px;line-height:1.7;">
        <a href="https://${SITE}" style="color:#e8e8e8;text-decoration:none;">${SITE}</a> &nbsp;&middot;&nbsp; WhatsApp ${WHATSAPP} &nbsp;&middot;&nbsp; Birmingham, UK
      </div>
    </td></tr></table>
  </td></tr>

</table>
</td></tr></table>
</body>
</html>`;
}
