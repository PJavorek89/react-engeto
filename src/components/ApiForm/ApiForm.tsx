import React from "react";
import type { QRValue } from "../ApiQRGenerator/ApiQRGenerator";

interface qrValueProps {
  qrValueProp: QRValue;
  methodProps: React.Dispatch<React.SetStateAction<QRValue>>;
  generateUrlForImg: () => void;
}

const initalQRValue: QRValue = {
  data: "",
  size: 0,
  color: "",
};

//nejspise bude treba odstranit i size a nastavit default size 150x150
const ApiForm: React.FC<qrValueProps> = ({
  qrValueProp,
  methodProps,
  generateUrlForImg,
}) => {
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    methodProps((current) => {
      switch (name) {
        case "data":
          return { ...current, data: value };
        case "size":
          return { ...current, size: parseInt(value) };
        case "color":
          return { ...current, color: value };
        default:
          return current;
      }
    });
  };

  const submitValue = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    generateUrlForImg();
    methodProps(initalQRValue);
  };

  //bude mo6no odstranit
  const showValue = () => {
    console.log(qrValueProp.data);
    console.log(qrValueProp.size);
    console.log(qrValueProp.color);
  };
  return (
    <div>
      <form onSubmit={submitValue}>
        <input
          type="text"
          name="data"
          value={qrValueProp.data}
          onChange={handleChange}
        ></input>
        <input
          type="number"
          name="size"
          value={qrValueProp.size}
          onChange={handleChange}
        ></input>
        <select name="color" value={qrValueProp.color} onChange={handleChange}>
          <option value="init">choose</option>
          <option value="red">red</option>
          <option value="blue">blue</option>
          <option value="green">green</option>
        </select>
        <button>submit button</button>
      </form>
      <button onClick={showValue}>Show value</button>
    </div>
  );
};

export default ApiForm;
