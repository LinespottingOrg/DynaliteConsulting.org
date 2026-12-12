import { createFileRoute } from "@tanstack/react-router";
import { SiteFrame } from "@/components/site-frame";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy — Dynalite Consulting" },
      {
        name: "description",
        content: "How Dynalite Consulting handles an enquiry. The form does not store messages on a server.",
      },
    ],
  }),
  component: Privacy,
});

function Privacy() {
  return (
    <SiteFrame>
      <section className="page prose">
        <h1>Privacy</h1>
        <p>
          The contact form checks what you typed and then opens a draft in your own email app, addressed to
          info@linespotting.com. This site does not run a mailbox and does not store the message on a server.
          No telephone number is published. If a reply includes the direct number, that is only in the email.
        </p>
        <p>
          A short copy of recent notes, and the ticks on the setup list, can remain in this browser’s local
          storage. Clearing the site data in the browser removes them. They are not sent anywhere by the page
          itself.
        </p>
        <p>
          LinkedIn and the Dynalite documentation links leave this site. Their policies apply from there. The
          studio’s wider notice, when you want it, is the LineSpotting privacy policy at{" "}
          <a href="https://linespotting.com/privacy-policy/">linespotting.com/privacy-policy</a>.
        </p>
      </section>
    </SiteFrame>
  );
}
