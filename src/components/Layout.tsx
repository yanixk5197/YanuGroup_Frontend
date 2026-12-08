import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react';
import { Link } from 'react-router';
import logo from '@/assets/logo_yg.png';
import instagramIcon from '@/assets/instagram_ico.png';
import youtubeIcon from '@/assets/youtube_ico.png';
import { SOCIAL } from '@/lib/company';

type ModalType = 'search' | 'login' | null;

function SocialLinks() {
  return (
    <div className="social-links-container">
      <h1>Folg uns:</h1>
      <div className="social-links">
        <a href={SOCIAL.instagram} target="_blank" rel="noreferrer">
          <img src={instagramIcon} alt="Instagram" />
        </a>
        <a href={SOCIAL.youtube} target="_blank" rel="noreferrer">
          <img src={youtubeIcon} alt="YouTube" />
        </a>
      </div>
    </div>
  );
}

function SearchModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const searchQuery = query;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setMessage(`Wir konnten nichts zu "${searchQuery}" finden.`);
    }, 3000);
    setQuery('');
  };

  return (
    <div
      className="GT7gEF"
      style={{ display: open ? 'block' : 'none' }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="hY5aLc">
        <span className="TgR9tP" onClick={onClose}>
          &times;
        </span>
        <h2>Suchen</h2>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Suche..."
            required
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button type="submit" className="Ro6JgN">
            Suchen
          </button>
        </form>
        {loading && <div className="loader" />}
        <p className="uB7wGc">{message}</p>
      </div>
    </div>
  );
}

function LoginModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [user, setUser] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setMessage('User oder Passwort ist falsch!');
    }, 1000);
    setUser('');
    setPassword('');
  };

  return (
    <div
      className="GT7gEF"
      style={{ display: open ? 'block' : 'none' }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="hY5aLc">
        <span className="TgR9tP" onClick={onClose}>
          &times;
        </span>
        <h2>YanuGroup ID</h2>
        <form onSubmit={handleSubmit}>
          <input type="text" placeholder="User" required value={user} onChange={(e) => setUser(e.target.value)} />
          <input
            type="password"
            placeholder="Passwort"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <button type="submit" className="Ro6JgN">
            Login
          </button>
        </form>
        {loading && <div className="loader" />}
        <p className="uB7wGc">{message}</p>
      </div>
    </div>
  );
}

export default function Layout({ children }: { children: ReactNode }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [modal, setModal] = useState<ModalType>(null);
  const sideMenuRef = useRef<HTMLDivElement>(null);

  const closeMenu = () => setIsMenuOpen(false);

  // Seitenmenü schliessen, wenn ausserhalb geklickt wird
  useEffect(() => {
    if (!isMenuOpen) return;
    const handleClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement;
      if (!sideMenuRef.current?.contains(target) && !target.closest('.menu-button')) {
        setIsMenuOpen(false);
      }
    };
    window.addEventListener('click', handleClick);
    return () => window.removeEventListener('click', handleClick);
  }, [isMenuOpen]);

  return (
    <>
      <header role="banner">
        <nav className="menu">
          <button aria-label="Menu" className="menu-button" onClick={() => setIsMenuOpen((o) => !o)}>
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
              <path d="M0 4h24v2H0zM0 11h14v2H0zM0 18h20v2H0z" />
            </svg>
            <span className="text">Menu</span>
          </button>
        </nav>
        <div className="right-icons">
          <button aria-label="Search" onClick={() => setModal('search')}>
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
              <path d="M22.771 21.601l-5.591-5.979a9.06 9.06 0 001.837-5.624 8.723 8.723 0 00-9-9 8.699 8.699 0 00-9 9 8.69 8.69 0 009 9 9.18 9.18 0 005.764-1.944l5.53 5.913zm-12.754-4.603a6.697 6.697 0 01-7-7 6.697 6.697 0 017-7 6.697 6.697 0 017 7 6.697 6.697 0 01-7 7z" />
            </svg>
          </button>
          <button aria-label="Profile" onClick={() => setModal('login')}>
            <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
              <path d="M11.72 3.004C6.61 3.134 3 6.836 3 12c0 5.257 3.743 9 9 9s9-3.743 9-9c0-5.164-3.61-8.866-8.72-8.996L12 3zm.582-2C18.508 1.147 23 5.738 23 12c0 6.362-4.638 11-11 11S1 18.362 1 12C1 5.739 5.492 1.148 11.698 1.003L12 1l.302.003z" />
              <path d="M11.825 7.005C10.439 7.082 9.5 8.078 9.5 9.5c0 1.481 1.019 2.5 2.5 2.5s2.5-1.019 2.5-2.5c0-1.422-.939-2.418-2.325-2.495L12 7zm.395-2c2.474.105 4.28 1.983 4.28 4.495 0 2.586-1.914 4.5-4.5 4.5s-4.5-1.914-4.5-4.5c0-2.512 1.807-4.39 4.28-4.495L12 5zM8.936 14.113l.784 1.84-1.332.562-.495.217-.279.128c-1.209.567-1.676.985-1.786 1.54l-.077.397-.077.41-1.967-.361.16-.836c.266-1.342 1.168-2.149 2.898-2.96l.368-.169.926-.398zM14.47 14.113l-.784 1.84 1.51.64.46.204.136.063c1.209.567 1.676.985 1.786 1.54l.154.807 1.967-.361a60 60 0 0 0-.159-.836c-.266-1.342-1.168-2.149-2.898-2.96l-.368-.169-.425-.186z" />
            </svg>
          </button>
        </div>
        <SearchModal open={modal === 'search'} onClose={() => setModal(null)} />
        <LoginModal open={modal === 'login'} onClose={() => setModal(null)} />
      </header>

      <div ref={sideMenuRef} id="sideMenu" className={`side-menu${isMenuOpen ? ' open' : ''}`}>
        <div className="diggani">
          <img src={logo} alt="" />
          <p></p>
        </div>
        <hr />
        <Link to="/" onClick={closeMenu}>Home</Link>
        <hr />
        <Link to="/shop" onClick={closeMenu}>Shop</Link>
        <hr />
        <Link to="/asciiart" onClick={closeMenu}>ASCII Art</Link>
        <hr />
        <Link to="/exposedy" onClick={closeMenu}>ExposedY</Link>
        <hr />
        <Link to="/downloads" onClick={closeMenu}>Downloads</Link>
        <hr />
        <a href="https://web.archive.org/web/20241228150017/https://yanu-group.xyz/" onClick={closeMenu}>
          Ehemalig
        </a>
        <hr />
        <Link to="/about" onClick={closeMenu}>About</Link>
        <hr />
        <SocialLinks />
      </div>

      <div className="xr">
        <hr />
        <img src={logo} alt="Logo" onClick={() => (window.location.href = 'https://yanu-group.com/')} />
        <hr />
      </div>

      {children}

      <SocialLinks />
      <hr />
      <footer>
        <nav className="legal-links" aria-label="Rechtliches">
          <Link to="/impressum">Impressum</Link>
          <span>·</span>
          <Link to="/agb">AGB</Link>
          <span>·</span>
          <Link to="/datenschutz">Datenschutz</Link>
        </nav>
        <p>&copy; {new Date().getFullYear()} YanuGroup. Alle Rechte vorbehalten.</p>
      </footer>
    </>
  );
}
