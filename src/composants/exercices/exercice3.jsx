import { useState } from 'react';
import Accueil from './Accueil';
import Services from './Services';
import Contact from './Contact';

const Exercice3 = () => {
  const [pageActive, setPageActive] = useState('accueil');

  const menuItems = [
    { id: 'accueil', label: 'Accueil' },
    { id: 'services', label: 'Services' },
    { id: 'contact', label: 'Contact' }
  ];

  const afficherContenu = () => {
    switch (pageActive) {
      case 'accueil':
        return <Accueil />;
      case 'services':
        return <Services />;
      case 'contact':
        return <Contact />;
      default:
        return <Accueil />;
    }
  };

  return (
    <div className="nav-container">
      <header>
        <nav>
          <ul className="nav-menu">
            {menuItems.map((item) => (
              <li key={item.id}>
                <button
                  className={`nav-bouton ${pageActive === item.id ? 'actif' : ''}`}
                  onClick={() => setPageActive(item.id)}
                >
                  {item.label}
                </button>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      <main className="nav-contenu">
        {afficherContenu()}
      </main>
    </div>
  );
};

export default Exercice3;
