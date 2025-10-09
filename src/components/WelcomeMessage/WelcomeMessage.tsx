import { useEffect, useState } from "react";
import greetingText from "../../data/greetingsText";
import "./WelcomeMessage.css";

const WelcomeMessage: React.FC = () => {
  const [greetingMessage, setGreetingMessage] = useState<string>("");
  const index: number = Math.floor(Math.random() * greetingText.length);

  useEffect(() => {
    setGreetingMessage(greetingText[index]);
  }, []);

  return (
    <div className="welcome-message">
      <div>{greetingMessage}</div>
      <div>pro další zajímavost načtěte stránku</div>
    </div>
  );
};

export default WelcomeMessage;
