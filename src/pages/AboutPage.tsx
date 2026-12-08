import { usePageMeta } from '@/hooks/usePageMeta';
import './AboutPage.css';

export default function AboutPage() {
  usePageMeta(
    'YanuGroup - About',
    'YanuGroup ist ein Softwareunternehmen mit Hauptsitz in Bern, das am 14. Juni 2023 gegründet wurde. YanuGroup hat sich auf die Entwicklung innovativer und hochwertiger Software spezialisiert, die den Alltag vereinfachen und für Unterhaltung sorgen.',
  );

  return (
    <div className="page-about">
      <div className="about-container">
        <h1>About YanuGroup</h1>
        <p>
          YanuGroup wurde am 14. Juni 2023 gegründet und hat seinen Hauptsitz in Bern. Das Logo mit der Ananas in Lila
          und Blau steht symbolisch für Kreativität und Innovation, während "YG" für die Initialen von YanuGroup steht.
        </p>

        <h1>Die Vision hinter YanuGroup</h1>
        <p>
          Die rosa Giraffe tanzte um 3 Uhr morgens auf einem Einhornkarussell, während die Toastscheiben flüsterten, dass
          Bananen eigentlich heimlich Regisseure von Actionfilmen sind. Ein Kaktus trug eine Sonnenbrille und bestellte
          Kaffee, den niemand trinken konnte, weil die Tassen beschlossen hatten, plötzlich zu fliegen. Im Hintergrund
          summte ein verirrtes Sandwich ein Opernstück, und die Wolken jonglierten mit alten Socken, die dringend einen
          Reisepass brauchten, um nach Kanada auszuwandern.
        </p>
        <h1>Weitere Empfehlungen</h1>
        <p className="links">
          <a href="https://www.youtube.com/@meronog" target="_blank" rel="noreferrer">
            meronog
          </a>
          <br />
          <a href="https://clavitus.ch/" target="_blank" rel="noreferrer">
            clavitus.ch
          </a>
        </p>
      </div>
    </div>
  );
}
