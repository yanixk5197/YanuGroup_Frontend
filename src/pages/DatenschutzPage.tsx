import LegalPage, { Section } from '@/components/LegalPage';
import { FIRMA } from '@/lib/company';

export default function DatenschutzPage() {
  return (
    <LegalPage title="Datenschutz" description="Datenschutzerklärung von YanuGroup gemäss Schweizer Datenschutzgesetz (DSG).">
      <p>
        Mit dieser Datenschutzerklärung informieren wir darüber, welche Personendaten wir im Zusammenhang mit dieser Website, dem
        Shop und unseren Dienstleistungen bearbeiten. Massgebend ist das Schweizer Bundesgesetz über den Datenschutz (DSG).
      </p>

      <Section title="1. Verantwortliche Stelle">
        <p>
          {FIRMA.name}, {FIRMA.inhaber}
          <br />
          {FIRMA.strasse}, {FIRMA.plzOrt}, {FIRMA.land}
          <br />
          E-Mail: <a href={`mailto:${FIRMA.email}`}>{FIRMA.email}</a>
        </p>
      </Section>

      <Section title="2. Besuch der Website">
        <p>
          Beim Aufruf der Website speichert unser Hosting-Anbieter ({FIRMA.hosting}) technisch notwendige Daten in Server-Logfiles,
          z. B. IP-Adresse, Datum und Uhrzeit, aufgerufene Seite und Browser-Typ. Diese Daten dienen dem sicheren und stabilen
          Betrieb der Website und werden nicht mit anderen Daten zusammengeführt.
        </p>
      </Section>

      <Section title="3. Cookies und lokale Speicherung">
        <p>
          Wir setzen keine Cookies, keine Tracking- oder Werbe-Tools und keine Analyse-Dienste ein. Der Warenkorb wird nur
          vorübergehend im Arbeitsspeicher deines Browsers gehalten und geht beim Neuladen der Seite verloren.
        </p>
      </Section>

      <Section title="4. Bestellungen im Shop">
        <p>
          Wenn du im Shop eine Bestellung aufgibst, bearbeiten wir die Angaben aus dem Bestellformular: Vorname (optional), Nachname,
          Telefonnummer, E-Mail-Adresse (optional), Adresse, PLZ, Ort, die bestellten Produkte und einen allfälligen Rabattcode.
          Diese Daten werden verschlüsselt (HTTPS) an unseren Server übermittelt und ausschliesslich zur Abwicklung der Bestellung
          und für Rückfragen verwendet.
        </p>
        <p>
          Wir bewahren Bestelldaten so lange auf, wie es für die Abwicklung nötig ist und gesetzliche Aufbewahrungspflichten
          (z. B. 10 Jahre für Geschäftsunterlagen gemäss Art. 958f OR) es verlangen.
        </p>
      </Section>

      <Section title="5. Suche, Login und ASCII-Art-Generator">
        <p>
          Eingaben in der Suche und im Login-Fenster werden derzeit nicht an unseren Server übermittelt oder gespeichert. Bilder,
          die du im ASCII-Art-Generator hochlädst, werden ausschliesslich lokal in deinem Browser verarbeitet und verlassen dein
          Gerät nicht.
        </p>
      </Section>

      <Section title="6. Kontaktaufnahme">
        <p>
          Wenn du uns per E-Mail oder Telefon kontaktierst, bearbeiten wir die übermittelten Angaben (z. B. Name, Kontaktdaten,
          Inhalt der Anfrage), um deine Anfrage zu beantworten.
        </p>
      </Section>

      <Section title="7. Inhalte und Links von Dritten">
        <p>
          Unsere Website enthält einfache Links zu Instagram, YouTube und weiteren Websites. Es werden keine Inhalte dieser Dienste
          eingebettet. Erst wenn du einen Link anklickst, gelten die Datenschutzbestimmungen des jeweiligen Anbieters.
        </p>
        <p>
          Fehlt im Shop ein Produktbild, wird ein Platzhalterbild von Wikimedia Commons (Wikimedia Foundation, USA) geladen. Dabei
          wird deine IP-Adresse technisch bedingt an Wikimedia übermittelt.
        </p>
      </Section>

      <Section title="8. Weitergabe und Bekanntgabe ins Ausland">
        <p>
          Wir verkaufen keine Personendaten. Eine Weitergabe erfolgt nur, soweit sie für die Abwicklung einer Bestellung (z. B. an
          ein Versandunternehmen) oder den Betrieb der Website nötig ist (z. B. an den Hosting-Anbieter) oder wir gesetzlich dazu
          verpflichtet sind. Werden Daten in ein Land ohne angemessenen Datenschutz bekanntgegeben, stellen wir den Schutz mit
          geeigneten Garantien sicher.
        </p>
      </Section>

      <Section title="9. Deine Rechte">
        <p>Du hast im Rahmen des DSG insbesondere folgende Rechte:</p>
        <ul>
          <li>Auskunft darüber, ob und welche Personendaten wir über dich bearbeiten</li>
          <li>Berichtigung unrichtiger Daten</li>
          <li>Löschung oder Einschränkung der Bearbeitung, soweit keine gesetzlichen Pflichten entgegenstehen</li>
          <li>Herausgabe oder Übertragung deiner Daten</li>
        </ul>
        <p>
          Anfragen richtest du an <a href={`mailto:${FIRMA.email}`}>{FIRMA.email}</a>. Zudem kannst du dich an den Eidgenössischen
          Datenschutz- und Öffentlichkeitsbeauftragten (EDÖB) wenden.
        </p>
      </Section>

      <Section title="10. Änderungen">
        <p>
          Wir können diese Datenschutzerklärung jederzeit anpassen. Es gilt die auf dieser Website veröffentlichte aktuelle Fassung.
        </p>
      </Section>
    </LegalPage>
  );
}
