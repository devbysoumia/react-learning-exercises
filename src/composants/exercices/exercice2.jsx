import { useState } from 'react';

const Exercice2 = () => {
 
  const [taches, setTaches] = useState([
  ]);

  const [nouvelleTache, setNouvelleTache] = useState('');

  const ajouterTache = () => {
    if (nouvelleTache.trim() !== '') {
      setTaches([...taches, nouvelleTache]);
      setNouvelleTache(''); 
    }
  };

  const supprimerTache = (index) => {
    const nouvellesTaches = taches.filter((_, i) => i !== index);
    setTaches(nouvellesTaches);
  };

  const gererToucheEntree = (e) => {
    if (e.key === 'Enter') {
      ajouterTache();
    }
  };

  return (
    <div className="taches-container">
      <h1 className="taches-titre">Liste de Tâches</h1>

      <div className="taches-form">
        <input
          type="text"
          className="taches-input"
          placeholder="Ajouter une nouvelle tâche..."
          value={nouvelleTache}
          onChange={(e) => setNouvelleTache(e.target.value)}
          onKeyPress={gererToucheEntree}
        />
        <button className="taches-btn-ajouter" onClick={ajouterTache}>
          Ajouter
        </button>
      </div>

      {taches.length === 0 ? (
        <p className="taches-vide">Aucune tâche pour le moment. Ajoutez-en une !</p>
      ) : (
        <ul>
          {taches.map((tache, index) => (
            <li key={index} className="tache-item">
              <span>{tache}</span>
              <button
                className="taches-btn-supprimer"onClick={() => supprimerTache(index)}>Supprimer
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default Exercice2;
