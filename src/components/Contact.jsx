import { ArrowUpRight } from "lucide-react";
import { Button } from "./ui/button.jsx";

export default function Contact() {
  return (
    <section id="contact" className="contact-section">
      <div className="shell contact-inner">
        <div className="contact-heading">
          <span className="eyebrow">04 / The next step</span>
          <h2>Have something<br /><span>good in mind?</span></h2>
        </div>
        <div className="contact-aside">
          <p>Bring us a question, a challenge or an idea that needs the right shape. We would like to hear about it.</p>
          <Button asChild variant="light" size="lg">
            <a href="mailto:hello@forma.studio?subject=An%20idea%20for%20Forma">Start a conversation <ArrowUpRight size={16} /></a>
          </Button>
          <span className="contact-email">hello@forma.studio</span>
        </div>
        <div className="contact-index">F—04</div>
      </div>
    </section>
  );
}
