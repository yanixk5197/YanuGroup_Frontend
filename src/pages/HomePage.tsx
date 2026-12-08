import { useRef } from 'react';
import { usePageMeta } from '@/hooks/usePageMeta';
import { useRevealOnScroll } from '@/hooks/useRevealOnScroll';
import serverPicture from '@/assets/serverpicture.jpeg';
import saturnPicture from '@/assets/saturnpicture.jpeg';
import './HomePage.css';

const designOnly = () => alert('Dies dient nur zu Designzwecken.');

function SectionTitle({ children }: { children: string }) {
  return (
    <div className="middlecontainer">
      <div className="fade-in">
        <h1 className="textmommy">{children}</h1>
      </div>
    </div>
  );
}

function Card({ className, title, text }: { className: string; title: string; text: string }) {
  return (
    <div className={className}>
      <h3>{title}</h3>
      <p>{text}</p>
      <a onClick={designOnly} className="read-more">
        Mehr erfahren →
      </a>
    </div>
  );
}

export default function HomePage() {
  const rootRef = useRef<HTMLDivElement>(null);

  usePageMeta(
    'YanuGroup - Home Page',
    'Home - Page des Projektes YanuGroup, schau vorbei und erfahre was YanuGroup zu bieten hat. Wenn du mehr über YanuGroup erfahren möchtest besuche die /about seite.',
  );
  useRevealOnScroll(rootRef, '.container, .container2, .service-card, .testimonial, .news-card');

  return (
    <div className="page-home" ref={rootRef}>
      <h1>YanuGroup</h1>

      <div className="container">
        <p className="text">
          YanuGroup ist ein führendes Softwareunternehmen mit Hauptsitz in Bern. Wir sind spezialisiert auf die
          Webentwicklung mit JavaScript sowie Python. Das Bild rechts zeigt den „Start“ von YanuGroup. Mehr erfahren?
          Besuche die{' '}
          <a className="ishowneed" href="https://yanu-group.com/about">
            /about
          </a>{' '}
          Seite, dort ist alles genau beschrieben.
        </p>
        <img src={serverPicture} className="serverpicture" alt="" />
      </div>

      <SectionTitle>Unsere Dienstleistungen</SectionTitle>

      <div className="services-grid">
        <Card className="service-card" title="Webentwicklung" text="Massgeschneiderte Webanwendungen mit modernsten Technologien" />
        <Card className="service-card" title="Beratung" text="Expertenwissen für Ihre Digitalisierungsstrategie" />
        <Card className="service-card" title="Support" text="24/7 Unterstützung für Ihre Systeme" />
      </div>

      <div className="container2">
        <img src={saturnPicture} className="serverpicture" alt="" />
        <p className="text">
          YanuGroup besitzt eine .onion-Seite, die du mit dem Tor-Browser erreichen kannst. Dort findest du Tutorials und
          Downloads für von YanuGroup entwickelte Hacks oder Spyware.{' '}
          <a href="https://pablo-martinez.online/Jocker/" target="_blank" rel="noreferrer" className="onionlink">
            http://yanugroup.onion
          </a>{' '}
          Spass, YanuGroup macht sowas natürlich nicht!
        </p>
      </div>

      <SectionTitle>Das sagen unsere Kunden</SectionTitle>

      <div className="testimonials">
        <div className="testimonial">
          <p>"YanuGroup hat unsere digitale Transformation massgeblich vorangetrieben."</p>
          <p>- Max Mustermann, CEO Beispiel AG</p>
        </div>
        <div className="testimonial">
          <p>"Professioneller Service und herausragende Expertise."</p>
          <p>- Erika Musterfrau, CTO Test GmbH</p>
        </div>
      </div>

      <SectionTitle>Aktuelles &amp; Neuigkeiten</SectionTitle>

      <div className="news-grid">
        <Card className="news-card" title="Neues Projekt gestartet" text="Wir entwickeln eine innovative Plattform für einen grossen Schweizer Kunden." />
        <Card className="news-card" title="Team erweitert" text="Willkommen an unsere drei neuen Softwareentwickler!" />
      </div>

      <div className="contact-cta">
        <h2>Bereit für Ihr nächstes Projekt?</h2>
        <button onClick={designOnly} className="cta-button">
          Jetzt anfragen
        </button>
      </div>
    </div>
  );
}
