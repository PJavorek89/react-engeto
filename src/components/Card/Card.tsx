import type { CardType } from "../../state/Slice/CardSlice";
import "../../App.css";
import "./Card.css";

type CardProps = {
  cardProps: CardType;
};

const Card: React.FC<CardProps> = ({ cardProps }) => {
  return (
    <div className="card">
      <div className="card-img-env">
        <img src={cardProps.src} alt={cardProps.src} />
      </div>
      <div className="card-text">{cardProps.text}</div>
    </div>
  );
};

export default Card;
