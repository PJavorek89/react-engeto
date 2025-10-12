import React from "react";
import type { InfoItemsType } from "../../data/infotabItems";
import "../../App.css";
import "./ButtonInfotab.css";

type ButtonTypeprops = {
  labels: InfoItemsType[];
  onSelect: (buttoonLabel: string) => void;
};

const ButtonInfotab: React.FC<ButtonTypeprops> = ({ labels, onSelect }) => {
  return (
    <div className="buttonInfoTab">
      {labels.map((item, index) => (
        <button
          className="buttonInfoTab-buttons"
          key={index}
          onClick={() => onSelect(item.label)}
        >
          {item.label}
        </button>
      ))}
    </div>
  );
};

export default ButtonInfotab;
