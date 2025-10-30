const Contact = () => {
  return (
    <div>
      <h1 className="page-titre">Contact</h1>
      <p className="page-texte">
        N'hésitez pas à nous contacter pour toute question ou demande d'information.
      </p>
      
      <div className="contact-info">
        <div className="contact-item">
          <h3>Email :</h3>
          <p>teccart@gmail.com</p>
          <h3>Téléphone :</h3>
          <p>514 526-2501</p>
          <h3>Adresse :</h3>
          <p>3030 Rue Hochelaga, Montréal, QC</p>
          <h3>Horaires :</h3>
          <p>Lun-Ven : 9h-18h</p>
        </div>
      </div>
    </div>
  );
};

export default Contact;
