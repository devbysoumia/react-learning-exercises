import heroImage from '../../assets/accueil.jpg';

const Accueil = () => {
  return (
    <div>
      <div className="hero-container">
        <img src={heroImage} alt="Notre équipe au travail" className="hero-image" />
        <div className="hero-overlay">
          <h1 className="hero-title">Bienvenue</h1>
          <p className="hero-subtitle">Votre partenaire digital de confiance</p>
        </div>
      </div>

      <h2 className="page-titre">Notre Mission</h2>
      <p className="page-texte">
        Nous sommes passionnés par la création de solutions digitales innovantes. 
        Notre équipe d'experts accompagne votre entreprise à chaque étape de votre 
        transformation numérique. Découvrez nos services et n'hésitez pas à nous contacter
        pour toute question. Ensemble, réalisons vos projets les plus ambitieux.
      </p>
    </div>
  );
};

export default Accueil;
