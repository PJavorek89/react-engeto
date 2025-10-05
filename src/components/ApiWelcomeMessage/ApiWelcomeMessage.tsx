import "./ApiWelcomeMessage.css";

const ApiWelcomeMessage = () => {
  const welcomeText: string = "Vítejte na API genrátor";
  const howTo: string = `
  Pro generováni qr kodu postupujte následovně:
  1) Zadejte velikost v pixelech
  2) Do kolonky data zadejte text nebo URL adresy kterou chete vygenerovat`;

  return (
    <div>
      <div>{welcomeText}</div>
      <div className="howTo">{howTo}</div>
    </div>
  );
};

export default ApiWelcomeMessage;
