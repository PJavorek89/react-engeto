import type { InfoItemsType } from "../../data/infotabItems";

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
  return <div>{selectedText.text}</div>;
};

export default TextInfotab;
