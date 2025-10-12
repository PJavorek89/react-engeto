import type { InfoItemsType } from "../../data/infotabItems";
import "../../App.css";
import "./TextInfotab.css";

type TextInfoTabProps = {
  choosedLabel: string | null;
  textData: InfoItemsType[];
};

const TextInfotab: React.FC<TextInfoTabProps> = ({
  choosedLabel,
  textData,
}) => {
  const selectedText: InfoItemsType = textData.find(
    (item) => item.label === choosedLabel
  ) as InfoItemsType;
  return <div className="textInfoTab">{selectedText.text}</div>;
};

export default TextInfotab;
