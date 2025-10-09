import type React from "react";
import "./ApiQRImage.css";

interface ApiQRImageProps {
  urlToGenerate: String;
}

const ApiQRImage: React.FC<ApiQRImageProps> = ({ urlToGenerate }) => {
  console.log("urlToGenerate v ApiQRImage: " + urlToGenerate);
  return (
    <div>
      {urlToGenerate ? (
        <img src={urlToGenerate.toString()} alt="QR Code" />
      ) : (
        <p className="apiQRImage">No QR code generated yet.</p>
      )}
    </div>
  );
};

export default ApiQRImage;
