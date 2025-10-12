import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchCards } from "../../state/Slice/CardSlice";
//import type { RootState } from "@reduxjs/toolkit/query";
import type { RootState, AppDispatch } from "../../state/store";
import Card from "../Card/Card";
import "./CardList.css";
import { useNavigate } from "react-router-dom";

const CardList = () => {
  const dispatch: AppDispatch = useDispatch<AppDispatch>();
  const { cards, status } = useSelector((state: RootState) => state.card);
  const error = useSelector((state: RootState) => state.error);
  const navigate = useNavigate();

  useEffect(() => {
    if (status === "idle") {
      dispatch(fetchCards());
    }
  }, []);

  useEffect(() => {
    if (status === "failed" && error.message) {
      navigate("/error");
    }
  }, [status, error, navigate]);

  if (status === "loading") return <p>Loading...</p>;
  if (status === "succeeded" && cards.length === 0)
    return <p>No cards found.</p>;

  return (
    <div className="card-list">
      <div className="card-list-title">Slavné lodě</div>
      <div className="card-list-cards">
        {cards?.map((card, index) => {
          return (
            <div key={index}>
              <Card cardProps={card} />
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default CardList;
