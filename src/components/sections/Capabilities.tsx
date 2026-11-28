import { Reveal } from "@/components/Reveal";

// Tap a service to open what it means in practice and a real build behind it.
// <details name="..."> keeps only one open at a time with no JavaScript.
const BUILDS = [
  {
    title: "Websites",
    body: "Fast sites that turn a visitor into an enquiry, with quote forms, WhatsApp buttons and stock or service pages you can update yourself.",
    examples: [
      { label: "Catering Solutionz", href: "https://cateringsolutionz.com" },
      { label: "Raymond Logistics", href: "https://raymondlogistics.co.uk" },
    ],
  },
  {
    title: "Web applications",
    body: "Software that runs in the browser and takes over the repetitive part of a job, built around the way your team already works.",
    examples: [{ label: "Mason Young rent demands", href: "#bespoke" }],
  },
  {
    title: "Internal tools and dashboards",
    body: "One screen for what is due, what is late and what needs a person. Clients, invoices, payments and reminders in one place instead of five spreadsheets.",
    examples: [
      { label: "Mason Young admin", href: "#bespoke" },
      { label: "Catering Solutionz stock admin", href: "https://cateringsolutionz.com" },
    ],
  },
  {
    title: "Booking and workflow systems",
    body: "Bookings, instant quotes and enquiries that land in your inbox with everything you need to reply, so nothing gets lost in a phone or a notebook.",
    examples: [
      { label: "HP Cutz bookings", href: "https://hpcutz.com" },
      { label: "Ayrah Logistics quotes", href: "https://ayrahlogistics.com" },
    ],
  },
];

export function Capabilities() {
  return (
    <section id="services" className="px-6 pb-20 pt-20 md:px-10 md:pb-40 md:pt-48">
      <Reveal className="mx-auto grid max-w-wide gap-14 lg:grid-cols-2 lg:gap-20">
        <h2 data-reveal className="t-display t-d2 max-w-xl">
          Built around how your business actually runs, not squeezed into a
          template.
        </h2>
        <div data-reveal className="caps">
          {BUILDS.map((build, i) => (
            <details key={build.title} name="capabilities" className="caps-item" open={i === 0}>
              <summary className="caps-summary">
                <span className="t-display t-d3">{build.title}</span>
                <span className="caps-icon" aria-hidden="true" />
              </summary>
              <div className="caps-body">
                <p className="t-lead">{build.body}</p>
                <p className="t-mono mt-5 text-graphite">Built for</p>
                <ul className="mt-2 flex flex-wrap gap-x-6 gap-y-2">
                  {build.examples.map((example) => (
                    <li key={example.label}>
                      <a
                        href={example.href}
                        {...(example.href.startsWith("http")
                          ? { target: "_blank", rel: "noopener noreferrer" }
                          : {})}
                        className="t-ui text-chalk underline decoration-graphite underline-offset-4 hover:decoration-signal"
                      >
                        {example.label} →
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </details>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
