import { useState } from 'react';
import './App.css';
import Exercice1 from './composants/exercices/exercice1';
import Exercice2 from './composants/exercices/exercice2';
import Exercice3 from './composants/exercices/exercice3';
import img1 from './assets/img1cheetah.jpg';
import img2 from './assets/img2tiger.jpg';
import img3 from './assets/img3renard.jpg';


function App() {
  const [exerciceActif, setExerciceActif] = useState(1);
  const images = [img1, img2, img3];
  return (
    <div className="App">
      <nav className="nav-app">
        <button onClick={() => setExerciceActif(1)} className="nav-button"> Exercice 1 - Galerie</button>
        <button onClick={() => setExerciceActif(2)} className="nav-button" >Exercice 2 - Tâches</button>
        <button onClick={() => setExerciceActif(3)} className="nav-button">Exercice 3 - Navigation</button>
      </nav>

      <div style={{ marginTop: '80px' }}>
        {exerciceActif === 1 && <Exercice1 images={images} />}
        {exerciceActif === 2 && <Exercice2 />}
        {exerciceActif === 3 && <Exercice3 />}
      </div>
    </div>
  );
}

export default App;
