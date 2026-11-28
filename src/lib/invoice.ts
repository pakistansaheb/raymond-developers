import "server-only";

import { MS_PER_DAY, PAYMENT_WINDOW_DAYS, periodKey } from "@/lib/billing";
import type { Client } from "@/lib/clients";
import { serverEnv } from "@/lib/env";
import { renderInvoiceHtml } from "@/lib/invoice-html";

/**
 * Invoice, reminder and final-notice emails.
 *
 * Every figure and date in these messages comes from the stored client
 * record or from arithmetic on it — nothing is generated freely. That's
 * deliberate: money emails must be reproducible and auditable, so the only
 * thing that varies between two sends is the client data.
 */

/** Replies to money emails go to the business inbox. */
export const CONTACT_EMAIL = "info@raymonddevelopers.online";

const dateFormatter = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "long",
  year: "numeric",
});

const monthFormatter = new Intl.DateTimeFormat("en-GB", {
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

/** The invoice's own date, month and number all follow from the due date. */
function invoiceMeta(client: Client, dueDate: Date) {
  const issued = new Date(dueDate.getTime() - PAYMENT_WINDOW_DAYS * MS_PER_DAY);
  const id = client.id.replace(/[^a-z0-9]/gi, "").slice(0, 4).toUpperCase();
  return {
    issued,
    // e.g. RD-202612-3F9A: billing month plus a per-client suffix.
    number: `RD-${periodKey(issued).replace("-", "")}-${id}`,
  };
}

function invoiceHtml(
  client: Client,
  dueDate: Date,
  words: { title: string; intro: string; note: string },
): string {
  const { issued, number } = invoiceMeta(client, dueDate);
  return renderInvoiceHtml({
    ...words,
    invoiceNumber: number,
    invoiceDate: dateFormatter.format(issued),
    dueDate: dateFormatter.format(dueDate),
    clientName: client.name,
    clientEmail: client.email,
    clientWebsite: client.websiteUrl,
    itemDescription: `Website hosting, ${monthFormatter.format(issued)}${client.websiteUrl ? ` (${client.websiteUrl})` : ""}`,
    amount: client.amount.toFixed(2),
    bankAccountName: serverEnv.bankAccountName,
    bankSortCode: serverEnv.bankSortCode,
    bankAccountNumber: serverEnv.bankAccountNumber,
  });
}

function bankBlock(client: Client, dueDate: Date): string[] {
  return [
    "Bank transfer details:",
    `Account name: ${serverEnv.bankAccountName}`,
    `Sort code: ${serverEnv.bankSortCode}`,
    `Account number: ${serverEnv.bankAccountNumber}`,
    `Reference: ${invoiceMeta(client, dueDate).number}`,
  ];
}

function subjectSuffix(client: Client): string {
  return client.websiteUrl ? ` — ${client.websiteUrl}` : "";
}

function signOff(): string[] {
  return ["", "Thanks,", "Raymond Developers"];
}

export function buildInvoiceEmail(client: Client, dueDate: Date) {
  const amount = client.amount.toFixed(2);
  return {
    subject: `Invoice ${invoiceMeta(client, dueDate).number} — website hosting — £${amount}${subjectSuffix(client)}`,
    html: invoiceHtml(client, dueDate, {
      title: "Invoice",
      intro: `Hi ${client.name}, here is your monthly invoice for website hosting.`,
      note: `Please pay within ${PAYMENT_WINDOW_DAYS} days. If payment hasn't arrived by the due date, hosting will be suspended and the site will go offline. Questions? Just reply to this email.`,
    }),
    text: [
      `Hi ${client.name},`,
      "",
      `This is your monthly invoice for website hosting${client.websiteUrl ? ` of ${client.websiteUrl}` : ""}.`,
      "",
      `Amount due: £${amount}`,
      `Due date: ${dateFormatter.format(dueDate)}`,
      "",
      ...bankBlock(client, dueDate),
      "",
      `Please pay within ${PAYMENT_WINDOW_DAYS} days. If payment hasn't arrived by the due date, hosting will be suspended and the site will go offline.`,
      "",
      "Questions about this invoice — just reply to this email.",
      ...signOff(),
    ].join("\n"),
  };
}

/**
 * Tone escalates as the due date approaches — three tiers, not just the
 * "days remaining" figure changing. `daysLeft` lands on 13, 11, 9, 7, 5, 3, 1
 * across the 15-day window (reminders every 2 days), so these thresholds
 * split that sequence into three even stages: early, mid, urgent.
 */
function reminderTier(daysLeft: number): "early" | "mid" | "urgent" {
  if (daysLeft <= 3) return "urgent";
  if (daysLeft <= 7) return "mid";
  return "early";
}

export function buildReminderEmail(
  client: Client,
  dueDate: Date,
  daysLeft: number,
) {
  const amount = client.amount.toFixed(2);
  const tier = reminderTier(daysLeft);

  const subject = {
    early: `Reminder — £${amount} outstanding${subjectSuffix(client)}`,
    mid: `Overdue — £${amount} outstanding${subjectSuffix(client)}`,
    urgent: `Final reminder — hosting suspends in ${daysLeft} day${daysLeft === 1 ? "" : "s"}${subjectSuffix(client)}`,
  }[tier];

  const opening = {
    early: `We haven't received your hosting payment of £${amount} yet.`,
    mid: `Your hosting payment of £${amount} is now overdue.`,
    urgent: `This is your final reminder: hosting will be suspended in ${daysLeft} day${daysLeft === 1 ? "" : "s"} if payment doesn't arrive.`,
  }[tier];

  const closingWarning = {
    early: `If payment hasn't arrived by ${dateFormatter.format(dueDate)}, hosting will be suspended and the site will go offline.`,
    mid: `Payment is due by ${dateFormatter.format(dueDate)}. After that, hosting is suspended and the site goes offline.`,
    urgent: `After ${dateFormatter.format(dueDate)}, the site goes offline. Pay now to avoid any interruption.`,
  }[tier];

  return {
    subject,
    html: invoiceHtml(client, dueDate, {
      title: tier === "urgent" ? "Final reminder" : "Payment reminder",
      intro: `Hi ${client.name}, ${opening.charAt(0).toLowerCase()}${opening.slice(1)} Days remaining: ${daysLeft}.`,
      note: `${closingWarning} If you've already paid, ignore this and let us know so we can check it off.`,
    }),
    text: [
      `Hi ${client.name},`,
      "",
      opening,
      "",
      `Amount due: £${amount}`,
      `Due date: ${dateFormatter.format(dueDate)}`,
      `Days remaining: ${daysLeft}`,
      "",
      ...bankBlock(client, dueDate),
      "",
      closingWarning,
      "",
      "If you've already paid, ignore this — and let us know so we can check it off.",
      ...signOff(),
    ].join("\n"),
  };
}

export function buildFinalNoticeEmail(client: Client, dueDate: Date) {
  const amount = client.amount.toFixed(2);
  return {
    subject: `Final notice — hosting suspended${subjectSuffix(client)}`,
    html: invoiceHtml(client, dueDate, {
      title: "Final notice",
      intro: `Hi ${client.name}, your hosting payment of £${amount} is now ${PAYMENT_WINDOW_DAYS} days overdue, so hosting has been suspended and the site is now offline.`,
      note: "To restore hosting, pay the outstanding amount and reply to this email, and we'll put the site back online. This is the last automatic email you'll get about this invoice.",
    }),
    text: [
      `Hi ${client.name},`,
      "",
      `Your hosting payment of £${amount} is now ${PAYMENT_WINDOW_DAYS} days overdue, so hosting${client.websiteUrl ? ` for ${client.websiteUrl}` : ""} has been suspended and the site is now offline.`,
      "",
      `Outstanding: £${amount}`,
      "",
      ...bankBlock(client, dueDate),
      "",
      "To restore hosting, pay the outstanding amount and reply to this email — we'll put the site back online.",
      "",
      "This is the last automatic email you'll get about this invoice.",
      ...signOff(),
    ].join("\n"),
  };
}
