import { Link } from 'react-router';
import LegalPage, { Section } from '@/components/LegalPage';
import { FIRMA } from '@/lib/company';

export default function AgbPage() {
  return (
    <LegalPage title="AGB" description="Allgemeine Geschäftsbedingungen für Bestellungen im YanuGroupShop.">
      <p>
        Allgemeine Geschäftsbedingungen von {FIRMA.name}, {FIRMA.inhaber}, {FIRMA.strasse}, {FIRMA.plzOrt} (nachfolgend
        «YanuGroup») für Bestellungen im YanuGroupShop und die Nutzung der auf dieser Website angebotenen Tools und Downloads.
      </p>

      <Section title="1. Geltungsbereich">
        <p>
          Diese AGB gelten für alle Bestellungen, die Kundinnen und Kunden (nachfolgend «Kunde») über den Shop auf dieser Website
          aufgeben. Abweichende Vereinbarungen gelten nur, wenn YanuGroup sie schriftlich (auch per E-Mail) bestätigt hat.
        </p>
      </Section>

      <Section title="2. Angebot und Produktangaben">
        <p>
          Die Darstellung der Produkte im Shop ist kein verbindliches Angebot. Abbildungen und Beschreibungen erfolgen nach bestem
          Wissen; geringfügige Abweichungen bleiben vorbehalten. Als «Ausverkauft» markierte Produkte können nicht bestellt werden.
          Pro Bestellung können höchstens 10 Produkte in den Warenkorb gelegt werden.
        </p>
      </Section>

      <Section title="3. Bestellung und Vertragsabschluss">
        <p>
          Mit dem Klick auf «Bestellung abschicken» gibt der Kunde ein verbindliches Angebot zum Kauf der Produkte im Warenkorb ab.
          Der Vertrag kommt erst zustande, wenn YanuGroup die Bestellung bestätigt (z. B. per E-Mail oder Telefon) oder die Ware
          versendet bzw. übergibt. YanuGroup kann Bestellungen ohne Angabe von Gründen ablehnen, insbesondere bei unvollständigen
          oder offensichtlich falschen Angaben.
        </p>
      </Section>

      <Section title="4. Preise und Zahlung">
        <ul>
          <li>Alle Preise verstehen sich in Schweizer Franken (CHF).</li>
          <li>Allfällige Versandkosten werden dem Kunden vor Vertragsabschluss mitgeteilt.</li>
          <li>
            Die Zahlungsmodalitäten (z. B. [Rechnung, TWINT, Barzahlung bei Übergabe]) werden mit der Bestellbestätigung mitgeteilt.
            Der Kaufpreis ist innert 30 Tagen bzw. spätestens bei der Übergabe zu bezahlen.
          </li>
        </ul>
      </Section>

      <Section title="5. Rabattcodes">
        <p>
          Rabattcodes sind nur gültig, solange sie aktiv sind, und können nicht bar ausbezahlt oder mit anderen Rabatten kombiniert
          werden, ausser es ist ausdrücklich anders angegeben. Pro Bestellung kann ein Rabattcode verwendet werden. YanuGroup kann
          Rabattcodes jederzeit deaktivieren.
        </p>
      </Section>

      <Section title="6. Lieferung und Übergabe">
        <p>
          Die Lieferung erfolgt an die im Bestellformular angegebene Adresse in der Schweiz oder durch persönliche Übergabe nach
          Absprache. Angegebene Lieferfristen sind unverbindlich. Nutzen und Gefahr gehen mit der Übergabe an den Kunden bzw. an das
          Transportunternehmen auf den Kunden über. Die Ware bleibt bis zur vollständigen Bezahlung Eigentum von YanuGroup.
        </p>
      </Section>

      <Section title="7. Rückgabe">
        <p>
          Nach schweizerischem Recht besteht für Online-Bestellungen kein gesetzliches Widerrufsrecht. Rückgaben oder Umtausch sind
          nur nach vorgängiger Absprache mit YanuGroup möglich.
        </p>
      </Section>

      <Section title="8. Gewährleistung">
        <p>
          Der Kunde prüft die Ware nach Erhalt und meldet allfällige Mängel innert 7 Tagen schriftlich. Bei berechtigten Mängeln
          kann YanuGroup nach eigener Wahl die Ware ersetzen, nachbessern oder den Kaufpreis zurückerstatten. Weitere
          Gewährleistungsansprüche sind ausgeschlossen, soweit gesetzlich zulässig.
        </p>
      </Section>

      <Section title="9. Tools und Downloads">
        <p>
          Die auf dieser Website angebotenen Tools (z. B. der ASCII-Art-Generator) und Downloads werden kostenlos und ohne Gewähr
          zur Verfügung gestellt. Bilder, die im ASCII-Art-Generator verwendet werden, werden ausschliesslich lokal im Browser
          verarbeitet. Die Nutzung erfolgt auf eigene Verantwortung.
        </p>
      </Section>

      <Section title="10. Haftung">
        <p>
          YanuGroup haftet nur für Schäden, die vorsätzlich oder grobfahrlässig verursacht wurden. Jede weitere Haftung,
          insbesondere für indirekte Schäden und Folgeschäden, ist ausgeschlossen, soweit gesetzlich zulässig.
        </p>
      </Section>

      <Section title="11. Datenschutz">
        <p>
          Personendaten werden gemäss der <Link to="/datenschutz">Datenschutzerklärung</Link> bearbeitet.
        </p>
      </Section>

      <Section title="12. Anwendbares Recht und Gerichtsstand">
        <p>
          Es gilt ausschliesslich schweizerisches Recht unter Ausschluss des Wiener Kaufrechts (CISG). Gerichtsstand ist{' '}
          {FIRMA.gerichtsstand}, soweit nicht zwingende gesetzliche Bestimmungen (z. B. für Konsumentenverträge) einen anderen
          Gerichtsstand vorsehen.
        </p>
      </Section>

      <Section title="13. Schlussbestimmungen">
        <p>
          Sollte eine Bestimmung dieser AGB unwirksam sein, bleibt die Gültigkeit der übrigen Bestimmungen unberührt. YanuGroup kann
          diese AGB jederzeit anpassen; massgebend ist die bei der Bestellung gültige Fassung.
        </p>
      </Section>
    </LegalPage>
  );
}
