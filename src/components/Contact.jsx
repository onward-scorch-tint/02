import { ArrowUpRight, Asterisk } from "lucide-react";
import { Button } from "./ui/button.jsx";

export default function Contact() {
  return (
    <section id="contact" className="contact-section">
      <div className="page-wrap grid gap-10 py-20 sm:py-24 lg:grid-cols-[1.2fr_.8fr] lg:items-end">
        <div>
          <div className="eyebrow text-ink/60">04 / Have a good one?</div>
          <h2 className="contact-title mt-6">Let's make<br /><em>something matter.</em></h2>
        </div>
        <div className="max-w-[290px] lg:ml-auto">
          <p className="text-sm leading-7 text-ink/70">
            Have a challenge, a half-formed idea, or a project that deserves a little more thought?
          </p>
          <Button asChild variant="dark" size="lg" className="mt-7">
            <a href="mailto:hello@forma.studio?subject=Let's%20make%20something%20matter">
              Tell us about it <ArrowUpRight size={17} />
            </a>
          </Button>
          <div className="mt-8 flex items-center gap-2 font-mono text-[9px] uppercase tracking-[.15em] text-ink/55">
            <Asterisk size={13} /> Good things start with a conversation
          </div>
        </div>
      </div>
    </section>
  );
}
