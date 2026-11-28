import Image from "next/image";

import { Reveal } from "@/components/Reveal";

// Featured bespoke build. Screens are real but blurred: the tool holds
// tenants' names, addresses and rents, so nothing readable is published.
const POINTS = [
  {
    title: "Rent demands send themselves",
    body: "Every demand goes out exactly 14 days before the rent is due, from the firm's own accounts address. Nobody has to remember the date.",
  },
  {
    title: "One screen for the whole month",
    body: "What is going out next, what needs attention and what was sent today, on a single dashboard the team opens each morning.",
  },
  {
    title: "Payments matched for them",
    body: "Syncs with the existing management spreadsheet and marks each demand paid or unpaid, so arrears show up without anyone reconciling by hand.",
  },
  {
    title: "The whole portfolio in one place",
    body: "Tenancies, landlords, rent reviews, breaks and lease expiries for the next 90 days, plus enquirers, listings and mailshots.",
  },
];

const CRM = [
  {
    title: "Every enquirer, sorted",
    body: "Tagged by property type (retail, industrial, office, investment) and by area across Birmingham and the Black Country. Imports straight from a spreadsheet.",
  },
  {
    title: "Matched to new listings",
    body: "Add a property, or pull it from their website with its brochure, then send it to everyone who asked for something similar in one click.",
  },
  {
    title: "Mailshots that look after themselves",
    body: "Sent in daily batches to stay inside the email limit, with unsubscribes and bounced addresses kept off future sends.",
  },
];

export function Bespoke() {
  return (
    <section id="bespoke" className="px-6 pb-20 md:px-10 md:pb-40">
      <Reveal className="bespoke mx-auto max-w-wide">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
          <div>
            <p data-reveal className="t-mono text-graphite">
              Bespoke software · Mason Young Property Consultants
            </p>
            <h2 data-reveal className="t-display t-d2 mt-5">
              The admin that runs a property portfolio.
            </h2>
            <p data-reveal className="t-lead mt-6 max-w-xl">
              Mason Young manage commercial property across Birmingham and the
              West Midlands. We built them a private web app that handles rent
              demands, payments and lease dates, does the routine work, and
              tells the team only what needs a person.
            </p>
            <ul className="mt-10 grid gap-6 sm:grid-cols-2">
              {POINTS.map((point) => (
                <li data-reveal key={point.title} className="border-t border-hairline pt-4">
                  <h3 className="t-ui text-lg text-chalk">{point.title}</h3>
                  <p className="mt-2 text-[0.95rem] leading-relaxed text-graphite">{point.body}</p>
                </li>
              ))}
            </ul>
            <div data-reveal className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-3">
              <a href="#contact" className="btn btn-solid">
                Ask us for a walkthrough
              </a>
              <span className="t-mono text-graphite">Private client tool</span>
            </div>
          </div>

          <div data-reveal className="bespoke-shots" aria-label="Mason Young admin screens, blurred to protect client data">
            <div className="bespoke-shot bespoke-shot--back">
              <Image src="/images/work/mason-young-payments.png" alt="" fill sizes="(min-width: 1024px) 40vw, 80vw" className="object-cover object-top" />
            </div>
            <div className="bespoke-shot bespoke-shot--mid">
              <Image src="/images/work/mason-young-tenancies.png" alt="" fill sizes="(min-width: 1024px) 40vw, 80vw" className="object-cover object-top" />
            </div>
            <div className="bespoke-shot bespoke-shot--front">
              <Image src="/images/work/mason-young-dashboard.png" alt="Mason Young admin dashboard, with client data blurred" fill sizes="(min-width: 1024px) 45vw, 92vw" className="object-cover object-top" />
            </div>
            <p className="bespoke-note t-mono">Client data blurred</p>
          </div>
        </div>

        <div className="bespoke-crm mt-16 grid gap-10 border-t border-hairline pt-12 lg:mt-24 lg:grid-cols-[1.15fr_1fr] lg:gap-16 lg:pt-16">
          <div data-reveal className="bespoke-pair" aria-label="Mason Young CRM screens, blurred to protect client data">
            <div className="bespoke-shot bespoke-pair--a">
              <Image src="/images/work/mason-young-enquirers.png" alt="Enquirer list, with names and contact details blurred" fill sizes="(min-width: 1024px) 40vw, 85vw" className="object-cover object-top" />
            </div>
            <div className="bespoke-shot bespoke-pair--b">
              <Image src="/images/work/mason-young-mailshots.png" alt="Mailshot history, with properties blurred" fill sizes="(min-width: 1024px) 35vw, 75vw" className="object-cover object-top" />
            </div>
          </div>
          <div>
            <p data-reveal className="t-mono text-graphite">Built-in CRM</p>
            <h3 data-reveal className="t-display t-d3 mt-4">
              New property in. The right people emailed.
            </h3>
            <p data-reveal className="t-lead mt-5 max-w-xl">
              The same app holds thousands of enquirers, each tagged by what
              they want and where. When a property comes in, it finds the
              people who asked for something like it and emails them.
            </p>
            <ul className="mt-8 grid gap-5">
              {CRM.map((point) => (
                <li data-reveal key={point.title} className="border-t border-hairline pt-4">
                  <h4 className="t-ui text-chalk">{point.title}</h4>
                  <p className="mt-1.5 text-[0.95rem] leading-relaxed text-graphite">{point.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
