import React from "react";
export default {
  title: <>Molar enthalpy</>,
  dimension: {
    T: 2,
    L: 2,
    M: 1,
    I: 0,
    Θ: 0,
    N: -1,
    J: 0,
  },
  unit: {
    main: {
      symbol: <>J/mol</>,
      value: 1,
      name: <>Joule per mole</>,
    },
    other: [{ symbol: <>J/mol</>, value: 1 }],
  },
  data: [
    {
      siValue: ({ amount }) => amount * 4770,
      desc: function Desc({ amount }) {
        return <>Fusion of lead</>;
      },
      more: [
        <>CRC Handbook of chemistry and physics, 97th edition, page 6-158</>,
      ],
    },
    {
      siValue: ({ amount }) => amount * 6000,
      desc: function Desc({ amount }) {
        return <>Fusion of water</>;
      },
      more: [
        <>CRC Handbook of chemistry and physics, 97th edition, page 6-163</>,
      ],
    },
    {
      siValue: ({ amount }) => amount * 10700,
      desc: function Desc({ amount }) {
        return <>Fusion of aluminium</>;
      },
      more: [
        <>CRC Handbook of chemistry and physics, 97th edition, page 6-154</>,
      ],
    },
    {
      siValue: ({ amount }) => amount * 13260,
      desc: function Desc({ amount }) {
        return <>Fusion of copper</>;
      },
      more: [
        <>CRC Handbook of chemistry and physics, 97th edition, page 6-156</>,
      ],
    },
    {
      siValue: ({ amount }) => amount * 13810,
      fmtValue: [<>247 kJ/kg</>],
      desc: function Desc({ amount }) {
        return <>Fusion of iron</>;
      },
      more: [
        <>CRC Handbook of chemistry and physics, 97th edition, page 6-158</>,
      ],
    },
    {
      siValue: ({ amount }) => amount * 38560,
      desc: function Desc({ amount }) {
        return <>Vaporization of ethanol</>;
      },
      more: [
        <>CRC Handbook of chemistry and physics, 97th edition, page 6-144</>,
      ],
    },
    {
      siValue: ({ amount }) => amount * 40650,
      desc: function Desc({ amount }) {
        return <>Vaporization of water</>;
      },
      more: [
        <>CRC Handbook of chemistry and physics, 97th edition, page 6-153</>,
      ],
    },
    {
      siValue: ({ amount }) => amount * 61200,
      desc: function Desc({ amount }) {
        return <>Fusion of stearic acid</>;
      },
      more: [
        <>CRC Handbook of chemistry and physics, 97th edition, page 6-161</>,
      ],
    },
    {
      siValue: ({ amount }) => amount * 891000,
      desc: function Desc({ amount }) {
        return (
          <>
            Heat combustion of methane CH<sub>4</sub> (HHV)
          </>
        );
      },
      more: [
        <>CRC Handbook of chemistry and physics, 97th edition, page 5-67</>,
      ],
    },
    {
      siValue: ({ amount }) => amount * 2220000,
      desc: function Desc({ amount }) {
        return (
          <>
            Heat combustion of propane C<sub>3</sub>H<sub>8</sub> (HHV)
          </>
        );
      },
      more: [
        <>CRC Handbook of chemistry and physics, 97th edition, page 5-67</>,
      ],
    },
    {
      siValue: ({ amount }) => amount * 11280000,
      desc: function Desc({ amount }) {
        return <>Heat combustion of stearic acid</>;
      },
      more: [
        <>CRC Handbook of chemistry and physics, 97th edition, page 5-36</>,
        <>CRC Handbook of chemistry and physics, 97th edition, page 5-67</>,
      ],
    },
  ],
};
