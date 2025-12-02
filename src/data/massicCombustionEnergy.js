import React from "react";

export default {
  title: <>Massic combustion energy</>,

  dimension: {
    T: -2,
    L: 2,
    M: 0,
    I: 0,
    Θ: 0,
    N: 0,
    J: 0,
  },
  unit: {
    main: { symbol: <>J/kg</>, value: 1, name: <>Joule per kilogram</> },
    other: [{ symbol: <>J/kg</>, value: 1 }],
  },
  data: [
    {
      siValue: ({ mass }) => mass * 18900000,
      desc: function Desc({ mass }) {
        return <>Oak wood</>;
      },
      more: [
        <>CRC Handbook of chemistry and physics, 97th edition, page 5-68</>,
      ],
    },
    {
      siValue: ({ mass }) => mass * 19300000,

      desc: function Desc({ mass }) {
        return <>Grass (lawn clipping)</>;
      },
      more: [
        <>CRC Handbook of chemistry and physics, 97th edition, page 5-68</>,
      ],
    },
    {
      siValue: ({ mass }) => mass * 29700000,
      desc: function Desc({ mass }) {
        return <>Ethanol</>;
      },
      more: [
        <>CRC Handbook of chemistry and physics, 97th edition, page 5-68</>,
      ],
    },
    {
      siValue: ({ mass }) => mass * 34700000,
      desc: function Desc({ mass }) {
        return <>Charcoal, wood</>;
      },
      more: [
        <>CRC Handbook of chemistry and physics, 97th edition, page 5-68</>,
      ],
    },
    {
      siValue: ({ mass }) => mass * 34600000,
      desc: function Desc({ mass }) {
        return <>Coal, anthracite</>;
      },
      more: [
        <>CRC Handbook of chemistry and physics, 97th edition, page 5-68</>,
      ],
    },
    {
      siValue: ({ mass }) => mass * 40900000,
      desc: function Desc({ mass }) {
        return <>Fuel oil</>;
      },
      more: [
        <>CRC Handbook of chemistry and physics, 97th edition, page 5-68</>,
      ],
    },
    {
      siValue: ({ mass }) => mass * 46500000,
      desc: function Desc({ mass }) {
        return <>Gasoline</>;
      },
      more: [
        <>CRC Handbook of chemistry and physics, 97th edition, page 5-68</>,
      ],
    },
    {
      siValue: ({ mass }) => mass * 54000000,
      desc: function Desc({ mass }) {
        return <>Natural gas</>;
      },
      more: [
        <>CRC Handbook of chemistry and physics, 97th edition, page 5-68</>,
      ],
    },
    {
      siValue: ({ mass }) => mass * 50300000,
      desc: function Desc({ mass }) {
        return <>Propane</>;
      },
      more: [
        <>CRC Handbook of chemistry and physics, 97th edition, page 5-68</>,
      ],
    },
    {
      siValue: ({ mass }) => mass * 55000000,
      desc: function Desc({ mass }) {
        return <>Methane</>;
      },
      more: [
        <>CRC Handbook of chemistry and physics, 97th edition, page 5-68</>,
      ],
    },
    {
      siValue: ({ mass }) => mass * 141000000,
      desc: function Desc({ mass }) {
        return <>Hydrogen</>;
      },
      more: [
        <>CRC Handbook of chemistry and physics, 97th edition, page 5-68</>,
      ],
    },
  ],
};
