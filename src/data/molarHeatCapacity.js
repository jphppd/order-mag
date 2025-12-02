import React from "react";
import { constants } from "./common";

export default {
  title: <>Molar heat capacity</>,

  dimension: {
    T: -2,
    L: 2,
    M: 1,
    I: 0,
    Θ: -1,
    N: -1,
    J: 0,
  },
  unit: {
    main: {
      symbol: <>J/mol/K</>,
      value: 1,
      name: <>Joule per mole per Kelvin</>,
    },
    other: [{ symbol: <>J/mol/K</>, value: 1 }],
  },
  data: [
    {
      siValue: ({ amount, temperature }) => amount * temperature * 24.2,
      desc: function Desc({ amount, temperature }) {
        return <>Molar heat capacity at constant pressure, solid aluminium</>;
      },
      more: [
        <>CRC Handbook of chemistry and physics, 97th edition, page 4-119</>,
      ],
    },
    {
      siValue: ({ amount, temperature }) => amount * temperature * 24.4,
      desc: function Desc({ amount, temperature }) {
        return <>Molar heat capacity at constant pressure, solid copper</>;
      },
      more: [
        <>CRC Handbook of chemistry and physics, 97th edition, page 4-119</>,
      ],
    },
    {
      siValue: ({ amount, temperature }) => amount * temperature * 25.1,
      desc: function Desc({ amount, temperature }) {
        return <>Molar heat capacity at constant pressure, solid iron</>;
      },
      more: [
        <>CRC Handbook of chemistry and physics, 97th edition, page 4-119</>,
      ],
    },
    {
      siValue: ({ amount, temperature }) => amount * temperature * 26.8,
      desc: function Desc({ amount, temperature }) {
        return <>Molar heat capacity at constant pressure, solid lead</>;
      },
      more: [
        <>CRC Handbook of chemistry and physics, 97th edition, page 4-119</>,
      ],
    },
    {
      siValue: ({ amount, temperature }) =>
        amount *
        temperature *
        3.5 *
        constants.boltzmannConstant *
        constants.avogadroConstant,
      desc: function Desc({ amount, temperature }) {
        return (
          <>
            Molar heat capacity at constant pressure of a diatomic perfect gas
          </>
        );
      },
      more: [<>cp = gamma R / (gamma - 1), gamma = 7/5</>],
    },
    {
      siValue: ({ amount, temperature }) => amount * temperature * 33.6,
      desc: function Desc({ amount, temperature }) {
        return <>Molar heat capacity at constant pressure, water vapor</>;
      },
      more: [
        <>CRC Handbook of chemistry and physics, 97th edition, page 5-41</>,
      ],
    },
    {
      siValue: ({ amount, temperature }) => amount * temperature * 37.8,
      desc: function Desc({ amount, temperature }) {
        return <>Molar heat capacity at constant pressure, ice at 0°C</>;
      },
      more: [
        <>
          CRC Handbook of chemistry and physics, 97th edition, page 6-12, molar
          mass = 18&nbsp;g/mol
        </>,
      ],
    },
    {
      siValue: ({ amount, temperature }) => amount * temperature * 75.3,
      desc: function Desc({ amount, temperature }) {
        return <>Molar heat capacity at constant pressure, liquid water</>;
      },
      more: [
        <>CRC Handbook of chemistry and physics, 97th edition, page 5-41</>,
      ],
    },
    {
      siValue: ({ amount, temperature }) => amount * temperature * 501.5,
      desc: function Desc({ amount, temperature }) {
        return <>Molar heat capacity at constant pressure, stearic acid</>;
      },
      more: [
        <>CRC Handbook of chemistry and physics, 97th edition, page 5-36</>,
      ],
    },
  ],
};
