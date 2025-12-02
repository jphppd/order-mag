import React from "react";
import { constants } from "./common";

export default {
  title: <>Specific heat capacity</>,
  dimension: {
    T: -2,
    L: 2,
    M: 0,
    I: 0,
    Θ: -1,
    N: 0,
    J: 0,
  },
  unit: {
    main: {
      symbol: <>J/kg/K</>,
      value: 1,
      name: <>Joule per kg per Kelvin</>,
    },
    other: [{ symbol: <>J/kg/K</>, value: 1 }],
  },
  data: [
    {
      siValue: ({ mass, temperature }) => mass * temperature * 130,
      desc: function Desc({ mass, temperature }) {
        return <>Specific heat capacity at constant pressure, solid lead</>;
      },
      more: [
        <>CRC Handbook of chemistry and physics, 97th edition, page 4-119</>,
      ],
    },

    {
      siValue: ({ mass, temperature }) => mass * temperature * 385,
      desc: function Desc({ mass, temperature }) {
        return <>Specific heat capacity at constant pressure, solid copper</>;
      },
      more: [
        <>CRC Handbook of chemistry and physics, 97th edition, page 4-119</>,
      ],
    },
    {
      siValue: ({ mass, temperature }) => mass * temperature * 449,
      desc: function Desc({ mass, temperature }) {
        return <>Specific heat capacity at constant pressure, solid iron</>;
      },
      more: [
        <>CRC Handbook of chemistry and physics, 97th edition, page 4-119</>,
      ],
    },
    {
      siValue: ({ mass, temperature }) => mass * temperature * 897,
      desc: function Desc({ mass, temperature }) {
        return (
          <>Specific heat capacity at constant pressure, solid aluminium</>
        );
      },
      more: [
        <>CRC Handbook of chemistry and physics, 97th edition, page 4-119</>,
      ],
    },
    {
      siValue: ({ mass, temperature }) =>
        (3.5 * constants.boltzmannConstant * constants.avogadroConstant) /
        0.0289655,
      desc: function Desc({ mass, temperature }) {
        return <>Specific heat capacity at constant pressure of air</>;
      },
      more: [
        <>CRC Handbook of chemistry and physics, 97th edition, page 6-172</>,
        <>
          cp = gamma R / (gamma - 1) / M, gamma = 7/5, M = 28.9655&nbsp;g/mol
        </>,
      ],
    },
    {
      siValue: ({ mass, temperature }) => mass * temperature * 1765,
      desc: function Desc({ mass, temperature }) {
        return <>Specific heat capacity at constant pressure, water vapor</>;
      },
      more: [
        <>
          CRC Handbook of chemistry and physics, 97th edition, page 5-41, molar
          mass = 284&nbsp;g/mol
        </>,
      ],
    },
    {
      siValue: ({ mass, temperature }) => mass * temperature * 1867,
      desc: function Desc({ mass, temperature }) {
        return <>Specific heat capacity at constant pressure, water vapor</>;
      },
      more: [
        <>
          CRC Handbook of chemistry and physics, 97th edition, page 5-41, molar
          mass = 18&nbsp;g/mol
        </>,
      ],
    },
    {
      siValue: ({ mass, temperature }) => mass * temperature * 2100,
      desc: function Desc({ mass, temperature }) {
        return <>Specific heat capacity at constant pressure, ice at 0°C</>;
      },
      more: [
        <>CRC Handbook of chemistry and physics, 97th edition, page 6-12</>,
      ],
    },
    {
      siValue: ({ mass, temperature }) => mass * temperature * 4183,
      desc: function Desc({ mass, temperature }) {
        return <>Specific heat capacity at constant pressure, liquid water</>;
      },
      more: [
        <>
          CRC Handbook of chemistry and physics, 97th edition, page 5-41, molar
          mass = 18&nbsp;g/mol
        </>,
      ],
    },
  ],
};
