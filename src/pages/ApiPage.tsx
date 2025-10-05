import ApiQRGenerator from "../components/ApiQRGenerator/ApiQRGenerator";
import ApiWelcomeMessage from "../components/ApiWelcomeMessage/ApiWelcomeMessage";

const ApiPage = () => {
  return (
    <div>
      <div>
        <ApiWelcomeMessage />
      </div>
      <div>
        <ApiQRGenerator />
      </div>
    </div>
  );
};

export default ApiPage;
