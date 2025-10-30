import { useState } from 'react';

const Exercice1 = ({ images }) => {
  const [imageAgrandie, setImageAgrandie] = useState(null);

  const agrandirImage = (image) => {
    setImageAgrandie(image);
  };

  const fermerModal = () => {
    setImageAgrandie(null);
  };

  return (
    <div className="galerie-container">
      <h1 className="galerie-titre">Galerie d'Images</h1>
      
      <div className="galerie-grid">
        {images.map((image, index) => (
          <img
            key={index}
            src={image}
            alt={`Animal ${index + 1}`}
            className="galerie-image"
            onClick={() => agrandirImage(image)}
          />
        ))}
      </div>

      {imageAgrandie && (
        <div className="modal-overlay" onClick={fermerModal}>
          <span className="modal-close">&times;</span>
          <img
            src={imageAgrandie}
            alt="Image agrandie"
            className="modal-image"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
          <p className="page-texte">
            Cette galerie présente une collection soigneusement sélectionnée de 
            photographies d'animaux sauvages. Chaque image capture la beauté et 
            la majesté de la faune dans son habitat naturel
            Les animaux présentés incluent le guépard, connu pour être l'animal 
            terrestre le plus rapide, le tigre du Bengale, symbole de puissance 
            et de grâce, ainsi que le renard roux, emblème de l'adaptabilité et 
            de l'intelligence.

      </p>
    </div>
  );
};

export default Exercice1;
