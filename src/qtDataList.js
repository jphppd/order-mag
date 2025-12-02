import React from "react";
import { useSelector } from "react-redux";
import data from "./data";

const QuantityDataList = () => {
  const selectedQuantity = useSelector((state) => state.quantity.selected);
  const selectedObject = data[selectedQuantity];

  if (selectedObject === undefined) {
    return <></>;
  }

  return <>{selectedObject.data.map((element) => element.item)}</>;
};
export default QuantityDataList;
