import { usePageMeta } from '@/hooks/usePageMeta';
import './NotFoundPage.css';

export default function NotFoundPage() {
  usePageMeta('YanuGroup - 404');

  return (
    <div className="page-notfound">
      <div className="main">
        <h1>404</h1>
        <h2>Seite nicht gefunden</h2>
        <p>Die von dir angeforderte Seite existiert nicht oder wurde entfernt.</p>
        <div className="xss">
          <div className="button">
            <a href="https://yanu-group.com/">Home Page</a>
          </div>
        </div>
      </div>
    </div>
  );
}
