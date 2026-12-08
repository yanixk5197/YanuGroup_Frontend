import { usePageMeta } from '@/hooks/usePageMeta';
import './DownloadsPage.css';

export default function DownloadsPage() {
  usePageMeta('YanuGroup - Downloads');

  return (
    <div className="page-downloads">
      <h1>Downloads</h1>
      <div className="download-list">
        <a href="https://yanu-group.com/public-files/WindowsDefender.exe" className="buttons" download>
          WindowsDefender.exe
        </a>
        <br />
        <a href="https://yanu-group.com/public-files/Autumn.exe" className="buttons" download>
          Autumn.exe
        </a>
        <br />
        <a href="https://www.youtube.com/watch?v=dQw4w9WgXcQ" className="buttons">
          Hacking Tool
        </a>
        <br />
      </div>
    </div>
  );
}
