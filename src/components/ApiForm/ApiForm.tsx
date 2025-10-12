import React from "react";
import type { QRValue } from "../ApiQRGenerator/ApiQRGenerator";
import "../../App.css";
import "./ApiForm.css";

interface qrValueProps {
  qrValueProp: QRValue;
  methodProps: React.Dispatch<React.SetStateAction<QRValue>>;
  generateUrlForImg: () => void;
}

const initalQRValue: QRValue = {
  data: "",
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

  return (
    <div className="form">
      <form onSubmit={submitValue} className="apiForm">
        <input
          className="textInput"
          type="text"
          name="data"
          value={qrValueProp.data}
          onChange={handleChange}
        ></input>
        <select
          name="color"
          value={qrValueProp.color}
          onChange={handleChange}
          className="selectColor"
        >
          <option value="init" disabled hidden>
            choose color
          </option>
          <option value="black">black</option>
          <option value="red">red</option>
          <option value="blue">blue</option>
          <option value="green">green</option>
        </select>
        <button className="api-submit-button">Generate QR</button>
      </form>
    </div>
  );
};

export default ApiForm;
