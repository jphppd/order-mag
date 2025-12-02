import React from "react";

export default {
  title: <>Surfacic power</>,
  dimension: {
    T: -3,
    L: -1,
    M: 1,
    I: 0,
    Θ: 0,
    N: 0,
    J: 0,
  },
  unit: {
    main: {
      symbol: (
        <>
          W/m<sup>2</sup>
        </>
      ),
      value: 1,
      name: <>Watt per squared meter</>,
    },
    other: [
      {
        symbol: (
          <>
            W/m<sup>2</sup>
          </>
        ),
        value: 1,
      },
    ],
  },
  data: [
    {
      siValue: ({ time, surface }) => time * surface * 3.1289e-6,
      desc: function Desc({ time, surface }) {
        return <>Cosmic microwave background radiation</>;
      },
      more: [
        <>
          <a
            href={
              "https://pdg.lbl.gov/2021/reviews/rpp2020-rev-cosmic-microwave-background.pdf"
            }
            target={"_blank"}
            rel={"noreferrer noopener"}
          >
            Cosmic Microwave Background
          </a>
          <> §29.3.1</>
        </>,
        <>
          Stefan–Boltzmann law, j = σT<sup>4</sup>
        </>,
      ],
    },
    {
      siValue: ({ time, surface }) => time * surface * 0.005,
      desc: function Desc({ time, surface }) {
        return <>Photosynthetic surfacic power output of ocean</>;
      },
    },
    {
      siValue: ({ time, surface }) => time * surface * 0.02,
      desc: function Desc({ time, surface }) {
        return <>Photosynthetic surfacic power output of land</>;
      },
    },
    {
      siValue: ({ time, surface }) => time * surface * 120,
      desc: function Desc({ time, surface }) {
        return (
          <>
            Electric power output of 1 m2 solar panel in full sunlight (approx.
            12% efficiency), at sea level
          </>
        );
      },
    },

    {
      siValue: ({ time, surface }) => time * surface * 340,
      desc: function Desc({ time, surface }) {
        return (
          <>
            Mean surfacic power received from the Sun at the Earth&apos;s orbit
            (over the day/night cycle, over the latitudes)
          </>
        );
      },
    },
    {
      siValue: ({ time, surface }) => time * surface * 390.9,
      desc: function Desc({ time, surface }) {
        return <>Black body radiation at 15&nbsp;°C</>;
      },
      more: [
        <>
          Stefan–Boltzmann law, j = σT<sup>4</sup>
        </>,
      ],
    },

    {
      siValue: ({ time, surface }) => time * surface * 498.1,
      desc: function Desc({ time, surface }) {
        return (
          <>Black body radiation at 33&nbsp;°C (human skin temperature).</>
        );
      },
      more: [
        <>
          Stefan–Boltzmann law, j = σT<sup>4</sup>
        </>,
      ],
    },
    {
      siValue: ({ time, surface }) => time * surface * 1360,
      desc: function Desc({ time, surface }) {
        return (
          <>
            Surfacic power received from the Sun at the Earth&apos;s orbit
            (perpendicular to the rays)
          </>
        );
      },
    },
    {
      siValue: ({ time, surface }) => time * surface * 610.1e3,
      desc: function Desc({ time, surface }) {
        return <>Black body radiation at 1538&nbsp;°C (fusion of iron)</>;
      },
      more: [
        <>
          Stefan–Boltzmann law, j = σT<sup>4</sup>
        </>,
      ],
    },
    {
      siValue: ({ time, surface }) => time * surface * 6.32e7,
      desc: function Desc({ time, surface }) {
        return <>Black body radiation at 5778&nbsp;K (Sun surface)</>;
      },
      more: [
        <>
          Stefan–Boltzmann law, j = σT<sup>4</sup>
        </>,
      ],
    },
  ],
};
