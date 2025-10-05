import React from "react";
import type { InfoItemsType } from "../../data/infotabItems";

type ButtonTypeprops = {
  labels: InfoItemsType[];
  onSelect: (buttoonLabel: string) => void;
};

const ButtonInfotab: React.FC<ButtonTypeprops> = ({ labels, onSelect }) => {
  return (
    <div>
      {labels.map((item, index) => (
        <button key={index} onClick={() => onSelect(item.label)}>
          {item.label}
        </button>
      ))}
    </div>
  );
};

export default ButtonInfotab;
