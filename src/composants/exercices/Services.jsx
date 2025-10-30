import webImage from '../../assets/service1.jpg';
import designImage from '../../assets/service2.jpg';
import consultingImage from '../../assets/service3.jpg';

const Services = () => {
  const services = [
    {
      titre: 'Développement Web',
      description: 'Création de sites web modernes et responsives avec les dernières technologies.',
      image: webImage
    },
    {
      titre: 'Design',
      description: 'Conception d\'interfaces utilisateur intuitives et esthétiques.',
      image: designImage
    },
    {
      titre: 'Consulting',
      description: 'Conseils experts pour optimiser vos projets digitaux.',
      image: consultingImage
    }
  ];

  return (
    <div>
      <h1 className="page-titre">Nos Services</h1>
      <p className="page-texte">
        Découvrez notre gamme complète de services pour répondre à tous vos besoins digitaux.
        De la conception au déploiement, nous vous accompagnons à chaque étape.
      </p>
      
      <div className="services-grid">
        {services.map((service, index) => (
          <div key={index} className="service-card">
            <img 
              src={service.image} 
              alt={service.titre} 
              className="service-image" 
            />
            <div className="service-content">
              <h3 className="service-titre">{service.titre}</h3>
              <p className="service-description">{service.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Services;
