import { useEffect, useRef, useState, type ChangeEvent } from 'react';
import { usePageMeta } from '@/hooks/usePageMeta';
import { useRevealOnScroll } from '@/hooks/useRevealOnScroll';
import './AsciiArtPage.css';

const CHARSETS = {
  simple: '@%#*+=:-. ',
  complex: '█▓▒░│╱╲╳',
  blocks: '▀▄█▓▒░',
  shades: '░▒▓█',
} as const;

type Charset = keyof typeof CHARSETS;

function imageToAscii(image: HTMLImageElement, width: number, contrast: number, charset: Charset): string {
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');
  if (!ctx) return '';

  // Bild proportional skalieren – ASCII-Zeichen sind höher als breit
  const ratio = image.height / image.width;
  canvas.width = width;
  canvas.height = Math.floor(width * ratio * 0.5);

  ctx.drawImage(image, 0, 0, canvas.width, canvas.height);
  const { data } = ctx.getImageData(0, 0, canvas.width, canvas.height);

  const factor = (259 * (contrast + 255)) / (255 * (259 - contrast));
  const chars = CHARSETS[charset];

  let ascii = '';
  for (let y = 0; y < canvas.height; y++) {
    for (let x = 0; x < canvas.width; x++) {
      const index = (y * canvas.width + x) * 4;
      let brightness = (0.299 * data[index] + 0.587 * data[index + 1] + 0.114 * data[index + 2]) / 255;
      brightness = factor * (brightness - 0.5) + 0.5;
      brightness = Math.max(0, Math.min(1, brightness));
      ascii += chars[Math.floor(brightness * (chars.length - 1))];
    }
    ascii += '\n';
  }
  return ascii;
}

export default function AsciiArtPage() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [image, setImage] = useState<HTMLImageElement | null>(null);
  const [width, setWidth] = useState(100);
  const [contrast, setContrast] = useState(100);
  const [charset, setCharset] = useState<Charset>('complex');
  const [asciiArt, setAsciiArt] = useState('');

  usePageMeta(
    'YanuGroup - ASCII Art Generator',
    'Konvertieren Sie Bilder zu ASCII Art mit dem YanuGroup Generator. Einfach, schnell und kostenlos.',
  );
  useRevealOnScroll(rootRef, '.ascii-generator');

  useEffect(() => {
    if (image) setAsciiArt(imageToAscii(image, width, contrast, charset));
  }, [image, width, contrast, charset]);

  const handleImageUpload = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      const src = reader.result as string;
      setImagePreview(src);
      const img = new Image();
      img.onload = () => setImage(img);
      img.src = src;
    };
    reader.readAsDataURL(file);
  };

  const copyToClipboard = () => {
    if (!asciiArt) {
      alert('Keine ASCII Art zum Kopieren vorhanden!');
      return;
    }
    navigator.clipboard
      .writeText(asciiArt)
      .then(() => alert('ASCII Art wurde in die Zwischenablage kopiert!'))
      .catch((err) => console.error('Fehler beim Kopieren: ', err));
  };

  const downloadAsText = () => {
    if (!asciiArt) {
      alert('Keine ASCII Art zum Speichern vorhanden!');
      return;
    }
    const url = URL.createObjectURL(new Blob([asciiArt], { type: 'text/plain' }));
    const a = document.createElement('a');
    a.href = url;
    a.download = 'yanugroup-ascii-art.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="page-ascii" ref={rootRef}>
      <h1>ASCII Art Generator</h1>
      <div className="ascii-generator">
        <div className="upload-section">
          <input type="file" id="image-upload" accept="image/*" onChange={handleImageUpload} className="upload-input" />
          <label htmlFor="image-upload" className="upload-label">
            {imagePreview ? (
              <img src={imagePreview} className="preview-image" alt="Vorschau" />
            ) : (
              <span>Bild auswählen oder hier ablegen</span>
            )}
          </label>
        </div>

        <div className="controls">
          <div className="control-group">
            <label htmlFor="width">Breite (Zeichen):</label>
            <input
              type="range"
              id="width"
              min={20}
              max={200}
              value={width}
              onChange={(e) => setWidth(Number(e.target.value))}
            />
            <span>{width}</span>
          </div>

          <div className="control-group">
            <label htmlFor="contrast">Kontrast:</label>
            <input
              type="range"
              id="contrast"
              min={0}
              max={200}
              value={contrast}
              onChange={(e) => setContrast(Number(e.target.value))}
            />
            <span>{contrast}%</span>
          </div>

          <div className="control-group">
            <label htmlFor="charset">Zeichensatz:</label>
            <select id="charset" value={charset} onChange={(e) => setCharset(e.target.value as Charset)}>
              <option value="simple">Einfach (@%#*+=:-. )</option>
              <option value="complex">Komplex (█▓▒░│╱╲╳)</option>
              <option value="blocks">Blöcke (▀▄█▓▒░)</option>
              <option value="shades">Schattierungen (░▒▓█)</option>
            </select>
          </div>

          <button onClick={copyToClipboard} className="action-button">
            ASCII kopieren
          </button>
          <button onClick={downloadAsText} className="action-button">
            Als Text speichern
          </button>
        </div>

        <div className="result-section">
          <h3>Ihre ASCII Art:</h3>
          <div className="ascii-output">
            <pre>{asciiArt || 'Ihre ASCII-Kunst wird hier erscheinen...'}</pre>
          </div>
        </div>
      </div>
    </div>
  );
}
