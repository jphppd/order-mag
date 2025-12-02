import React from "react";
import { NumericalValue, QtListItem } from "./common";
import energy from "./energy";
import power from "./power";
import massicCombustionEnergy from "./massicCombustionEnergy";
import molarEnthalpy from "./molarEnthalpy";
import molarHeatCapacity from "./molarHeatCapacity";
import surfacicPower from "./surfacicPower";
import specificHeatCapacity from "./specificHeatCapacity";
import volumicEnergy from "./volumicEnergy";
import pressure from "./pressure";
import dynamicViscosity from "./dynamicViscosity";

const rawData = {
  energy,
  power,
  massicCombustionEnergy,
  molarEnthalpy,
  molarHeatCapacity,
  pressure,
  specificHeatCapacity,
  surfacicPower,
  volumicEnergy,
  dynamicViscosity,
};

export default Object.fromEntries(
  Object.entries(rawData).map(([key, { data, ...props }]) => [
    key,
    {
      ...props,
      data: data.map(({ siValue, fmtValue, desc, more }, index) => {
        return {
          siValue,
          item: (
            <QtListItem
              key={`${key}-${index}`}
              siValue={siValue}
              numVals={<NumericalValue siValue={siValue} values={fmtValue} />}
              desc={desc}
              more={more}
            />
          ),
        };
      }),
    },
  ])
);
