import { Link } from 'react-router';
import LegalPage, { Section } from '@/components/LegalPage';
import { FIRMA } from '@/lib/company';

export default function ImpressumPage() {
  return (
    <LegalPage title="Impressum" description="Impressum und Kontaktangaben von YanuGroup, Bern.">
      <Section title="Kontaktadresse">
        <p>
          {FIRMA.name}
          <br />
          {FIRMA.inhaber}
          <br />
          {FIRMA.strasse}
          <br />
          {FIRMA.plzOrt}
          <br />
          {FIRMA.land}
        </p>
        <p>
          E-Mail: <a href={`mailto:${FIRMA.email}`}>{FIRMA.email}</a>
          <br />
          Telefon: {FIRMA.telefon}
        </p>
      </Section>

      <Section title="Vertretungsberechtigte Person">
        <p>{FIRMA.inhaber}</p>
      </Section>

      <Section title="Unternehmensangaben">
        <p>
          Rechtsform: {FIRMA.rechtsform}
          <br />
          UID: {FIRMA.uid}
          <br />
          Gegründet: {FIRMA.gruendung}
        </p>
      </Section>

      <Section title="Haftungsausschluss">
        <p>
          Wir prüfen die Inhalte dieser Website sorgfältig. Für die Richtigkeit, Genauigkeit, Aktualität, Zuverlässigkeit und
          Vollständigkeit der Informationen übernehmen wir jedoch keine Gewähr. Teile dieser Website (z. B. Kundenstimmen,
          Neuigkeiten oder Dienstleistungs-Beschreibungen) dienen nur zu Designzwecken und stellen kein verbindliches Angebot dar.
        </p>
        <p>
          Haftungsansprüche wegen Schäden materieller oder immaterieller Art, die aus dem Zugriff auf oder der Nutzung bzw.
          Nichtnutzung der veröffentlichten Informationen, aus der Nutzung angebotener Downloads oder Tools, durch Missbrauch der
          Verbindung oder durch technische Störungen entstanden sind, werden ausgeschlossen, soweit gesetzlich zulässig.
        </p>
      </Section>

      <Section title="Haftung für Links">
        <p>
          Verweise und Links auf Websites Dritter (z. B. Instagram, YouTube oder empfohlene Seiten) liegen ausserhalb unseres
          Verantwortungsbereichs. Der Zugriff und die Nutzung solcher Websites erfolgen auf eigene Gefahr. Für deren Inhalte sind
          ausschliesslich die jeweiligen Anbieter verantwortlich.
        </p>
      </Section>

      <Section title="Urheberrechte">
        <p>
          Die Urheber- und alle anderen Rechte an Inhalten, Bildern, Fotos oder anderen Dateien auf dieser Website, insbesondere am
          YanuGroup-Logo, gehören ausschliesslich {FIRMA.name} oder den speziell genannten Rechteinhabern. Für die Reproduktion
          jeglicher Elemente ist die schriftliche Zustimmung der Rechteinhaber im Voraus einzuholen.
        </p>
      </Section>

      <Section title="Weitere Informationen">
        <p>
          Informationen zur Bearbeitung von Personendaten findest du in der <Link to="/datenschutz">Datenschutzerklärung</Link>,
          die Bedingungen für Bestellungen im Shop in den <Link to="/agb">AGB</Link>.
        </p>
      </Section>
    </LegalPage>
  );
}
