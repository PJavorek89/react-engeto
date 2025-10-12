import { useState } from "react";
import ButtonInfotab from "../ButtonInfotab/ButtonInfotab";
import TextInfotab from "../TextInfotab/TextInfotab";
import { infotabItems } from "../../data/infotabItems";
import "./Infotab.css";

const Infotab: React.FC = () => {
  const [selectedLabel, setSelectedLabel] = useState<string | null>(
    infotabItems[0].label
  );

  return (
    <div className="infotab">
      <ButtonInfotab labels={infotabItems} onSelect={setSelectedLabel} />
      <TextInfotab choosedLabel={selectedLabel} textData={infotabItems} />
    </div>
  );
};

export default Infotab;
