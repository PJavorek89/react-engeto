import type { CardType } from "../../state/Slice/CardSlice";
import "./Card.css";

type CardProps = {
  cardProps: CardType;
};

const Card: React.FC<CardProps> = ({ cardProps }) => {
  return (
    <div className="card">
      <div>
        <div className="card-img-env">
          <img src={cardProps.src} alt={cardProps.src} />
        </div>
        <div>{cardProps.text}</div>
      </div>
    </div>
  );
};

export default Card;
