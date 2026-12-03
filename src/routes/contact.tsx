import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { SiteFrame } from "@/components/site-frame";
import { villas } from "@/data/site";

const STORAGE_KEY = "dynalite-contact";

const subjects = [
  { id: "new", label: "New villa programme" },
  { id: "existing", label: "An existing job file" },
  { id: "scenes", label: "Scenes after the furniture" },
  { id: "rescue", label: "A system nobody can open" },
  { id: "other", label: "Something else" },
] as const;

type Search = {
  house?: string;
};

type Errors = Partial<Record<"name" | "email" | "message" | "consent", string>>;

export const Route = createFileRoute("/contact")({
  validateSearch: (search: Record<string, unknown>): Search => ({
    house: typeof search.house === "string" ? search.house : undefined,
  }),
  head: () => ({
    meta: [
      { title: "Contact — Dynalite Consulting" },
      {
        name: "description",
        content: "Contact David Radszuweit about a Dynalite programme for a private house.",
      },
    ],
  }),
  component: Contact,
});

function Contact() {
  const { house } = Route.useSearch();
  const navigate = useNavigate({ from: "/contact" });
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [subject, setSubject] = useState<(typeof subjects)[number]["id"]>("new");
  const [message, setMessage] = useState("");
  const [consent, setConsent] = useState(false);
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);

  const selected = villas.some((villa) => villa.slug === house) ? house : "";
  const subjectLabel = subjects.find((item) => item.id === subject)?.label ?? "Enquiry";
  const houseLabel = villas.find((villa) => villa.slug === selected)?.name;

  function validate(): Errors {
    const next: Errors = {};
    if (name.trim().length < 2) next.name = "Add your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) next.email = "Add a real email address.";
    if (message.trim().length < 12) next.message = "A few sentences about the house are enough.";
    if (!consent) next.consent = "Confirm that this note may be sent by your email app.";
    return next;
  }

  function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    const next = validate();
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    const entry = {
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      subject: subjectLabel,
      house: houseLabel ?? "Not one of the studies",
      message: message.trim(),
      at: new Date().toISOString(),
    };

    try {
      const prior = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]") as unknown[];
      prior.push(entry);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(prior.slice(-20)));
    } catch {
      /* the mail draft still works if storage is blocked */
    }

    const body = [
      entry.message,
      "",
      `Name: ${entry.name}`,
      `Email: ${entry.email}`,
      entry.phone ? `Phone: ${entry.phone}` : "",
      `Subject: ${entry.subject}`,
      `House: ${entry.house}`,
    ]
      .filter(Boolean)
      .join("\n");

    setSent(true);
    window.location.href = `mailto:davidrad@gmail.com?subject=${encodeURIComponent(
      `Dynalite Consulting — ${entry.subject}`,
    )}&body=${encodeURIComponent(body)}`;
  }

  if (sent) {
    return (
      <SiteFrame>
        <section className="page">
          <p className="kicker">Contact</p>
          <h1>The note is ready</h1>
          <p>
            Your email app should be open with the message to davidrad@gmail.com. If it did not open, use the
            address directly and mention {subjectLabel.toLowerCase()}
            {houseLabel ? ` and a house like ${houseLabel}` : ""}.
          </p>
          <p>A copy of the last notes stays in this browser only. Nothing is stored on a server.</p>
          <button type="button" className="button" onClick={() => setSent(false)}>
            Write another
          </button>
        </section>
      </SiteFrame>
    );
  }

  return (
    <SiteFrame>
      <section className="page">
        <p className="kicker">Contact</p>
        <h1>Write about the house</h1>
        <p>
          Name, email, and what the villa needs. The form checks the fields, then opens a mail draft. It does
          not keep a copy on a server.
        </p>
        <form className="form" onSubmit={onSubmit} noValidate>
          <label htmlFor="name">Name</label>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            value={name}
            aria-invalid={Boolean(errors.name)}
            onChange={(event) => setName(event.target.value)}
          />
          {errors.name ? <p className="form-error">{errors.name}</p> : null}

          <label htmlFor="email">Email</label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            inputMode="email"
            value={email}
            aria-invalid={Boolean(errors.email)}
            onChange={(event) => setEmail(event.target.value)}
          />
          {errors.email ? <p className="form-error">{errors.email}</p> : null}

          <label htmlFor="phone">Phone, if you want a call</label>
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            value={phone}
            onChange={(event) => setPhone(event.target.value)}
          />

          <label htmlFor="subject">Subject</label>
          <select
            id="subject"
            name="subject"
            value={subject}
            onChange={(event) => setSubject(event.target.value as (typeof subjects)[number]["id"])}
          >
            {subjects.map((item) => (
              <option key={item.id} value={item.id}>
                {item.label}
              </option>
            ))}
          </select>

          <label htmlFor="house">Closest study, if one fits</label>
          <select
            id="house"
            name="house"
            value={selected}
            onChange={(event) => {
              const value = event.target.value;
              void navigate({ search: { house: value || undefined } });
            }}
          >
            <option value="">None of the three</option>
            {villas.map((villa) => (
              <option key={villa.slug} value={villa.slug}>
                Like {villa.name}
              </option>
            ))}
          </select>

          <label htmlFor="message">Message</label>
          <textarea
            id="message"
            name="message"
            rows={7}
            value={message}
            aria-invalid={Boolean(errors.message)}
            onChange={(event) => setMessage(event.target.value)}
            placeholder="Rooms that matter after dark, and whether a job file already exists."
          />
          {errors.message ? <p className="form-error">{errors.message}</p> : null}

          <label className="consent" htmlFor="consent">
            <input
              id="consent"
              name="consent"
              type="checkbox"
              checked={consent}
              onChange={(event) => setConsent(event.target.checked)}
            />
            <span>Send this with my email app to davidrad@gmail.com.</span>
          </label>
          {errors.consent ? <p className="form-error">{errors.consent}</p> : null}

          <button type="submit">Send message</button>
        </form>
        <p className="fine">
          Or write directly: <a href="mailto:davidrad@gmail.com">davidrad@gmail.com</a>
          {" · "}
          <a href="https://www.linkedin.com/in/catalyser/">LinkedIn</a>
        </p>
      </section>
    </SiteFrame>
  );
}
