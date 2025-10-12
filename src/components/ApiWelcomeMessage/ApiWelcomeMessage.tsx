import "./ApiWelcomeMessage.css";

const ApiWelcomeMessage = () => {
  const welcomeText: string = "Vítejte na API genrátor";
  const howTo: string = `
  Pro generováni qr kodu postupujte následovně:
  1) Do kolonky data zadejte text nebo URL adresy kterou chete vygenerovat
  2) Vyberte barvu pro QR kod`;

  return (
    <div className="apiWelcomeMessage">
      <div>{welcomeText}</div>
      <div className="howTo">{howTo}</div>
    </div>
  );
};

export default ApiWelcomeMessage;
