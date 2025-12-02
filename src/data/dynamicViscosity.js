import React from "react";

export default {
  title: <>Dynamic viscosity</>,
  dimension: {
    T: -1,
    L: -1,
    M: 1,
    I: 0,
    Θ: 0,
    N: 0,
    J: 0,
  },
  unit: {
    main: {
      symbol: <>Pa·s</>,
      value: 1,
      name: <>Pascal second</>,
    },
    other: [
      {
        symbol: <>Pa·s</>,
        value: 1,
        name: <>Pascal second</>,
      },
      {
        symbol: <>P</>,
        value: 0.1,
        name: <>Poise</>,
      },
    ],
  },
  data: [
    {
      siValue: () => 20e-6,
      desc: function Desc() {
        return <>Air</>;
      },
    },
    {
      siValue: () => 6e-4,
      desc: function Desc() {
        return <>Gasoline</>;
      },
    },
    {
      siValue: () => 1e-3,
      desc: function Desc() {
        return <>Water</>;
      },
    },
    {
      siValue: () => 6e-3,
      desc: function Desc() {
        return <>Liquid steel, 1550°C</>;
      },
    },
    {
      siValue: () => 56e-3,
      desc: function Desc() {
        return <>Olive oil</>;
      },
    },
    {
      siValue: () => 0.5,
      desc: function Desc() {
        return <>Motor oil</>;
      },
    },
    {
      siValue: () => 1.5,
      desc: function Desc() {
        return <>Glycerine</>;
      },
    },
    {
      siValue: () => 2,
      desc: function Desc() {
        return <>Hand sanitizer gel</>;
      },
    },
    {
      siValue: () => 2,
      desc: function Desc() {
        return <>Mayonnaise</>;
      },
    },
    {
      siValue: () => 5,
      desc: function Desc() {
        return <>Honey</>;
      },
    },
    {
      siValue: () => 30,
      desc: function Desc() {
        return <>Butter, 40°C</>;
      },
    },
    {
      siValue: () => 50,
      desc: function Desc() {
        return <>Toothpaste</>;
      },
    },
    {
      siValue: () => 1e8,
      desc: function Desc() {
        return <>Pitch</>;
      },
    },
    {
      siValue: () => 4e19,
      desc: function Desc() {
        return <>Granite</>;
      },
    },
    {
      siValue: () => 7e19,
      desc: function Desc() {
        return <>Astenosphere, 900°C</>;
      },
    },
  ],
};
