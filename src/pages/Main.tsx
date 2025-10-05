import CardList from "../components/CardList/CardList";
import Infotab from "../components/Infotab/Infotab";
import WelcomeMessage from "../components/WelcomeMessage/WelcomeMessage";

const Main = () => {
  return (
    <div>
      <div>
        <WelcomeMessage />
      </div>
      <div>
        <CardList />
      </div>
      <div>
        <Infotab />
      </div>
    </div>
  );
};

export default Main;
