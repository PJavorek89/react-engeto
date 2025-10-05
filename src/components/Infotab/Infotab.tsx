import { useState } from "react";
import ButtonInfotab from "../ButtonInfotab/ButtonInfotab";
import TextInfotab from "../TextInfotab/TextInfotab";
import { infotabItems } from "../../data/infotabItems";

const Infotab: React.FC = () => {
  const [selectedLabel, setSelectedLabel] = useState<string | null>(
    infotabItems[0].label
  );

  return (
    <div>
      <div>
        <ButtonInfotab labels={infotabItems} onSelect={setSelectedLabel} />
      </div>
      <div>
        <TextInfotab choosedLabel={selectedLabel} textData={infotabItems} />
      </div>
    </div>
  );
};

export default Infotab;
