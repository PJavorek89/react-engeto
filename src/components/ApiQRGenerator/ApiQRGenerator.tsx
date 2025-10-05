import { useState } from "react";
import ApiForm from "../ApiForm/ApiForm";
import ApiQRImage from "../ApiQRImage/ApiQRImage";

//je treba definovat objekt se kterym budu pracovat
export interface QRValue {
  data: string;
  size: number;
  color: string;
}

//do ApiForm budu zasilat jako props: objekt + metodu setObjekt
//do ApiQRImage budu zasilat jen props: objekt

const ApiQRGenerator: React.FC = () => {
  const [qrObject, setQrObject] = useState<QRValue>({
    data: "",
    size: 0,
    color: "255-255-255",
  });
  const [urlValue, setUrlValue] = useState<String>("");

  const generateSrcImage = (): void => {
    //setQrCodeColor(qrObject.color);
    let color: string = "";
    switch (qrObject.color) {
      case "red":
        console.log("set red");
        color = "255-0-0";
        break;
      case "blue":
        console.log("set blue");
        color = "0-0-255";
        break;
      case "green":
        console.log("set green");
        color = "0-255-0";
        break;
      default:
        console.log("set init");
        color = "255-255-255";
        break;
    }

    const URL_QR_CODE = `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=https://${qrObject.data}/&bgcolor=${color}`;
    setUrlValue(URL_QR_CODE);
  };

  return (
    <div>
      <div>
        <ApiForm
          qrValueProp={qrObject}
          methodProps={setQrObject}
          generateUrlForImg={generateSrcImage}
        />
      </div>
      <div>
        <ApiQRImage urlToGenerate={urlValue} />
      </div>
    </div>
  );
};

export default ApiQRGenerator;
