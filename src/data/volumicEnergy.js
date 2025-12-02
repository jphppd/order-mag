import React from "react";

export default {
  title: <>Volumic energy</>,
  dimension: {
    T: -2,
    L: -3,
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
          J/m<sup>3</sup>
        </>
      ),
      value: 1,
      name: <>Joule per cubic meter</>,
    },
    other: [
      {
        symbol: (
          <>
            J/m<sup>3</sup>
          </>
        ),
        value: 1,
      },
    ],
  },
  data: [
    {
      siValue: ({ volume }) => volume * 4.166e-14,
      desc: function Desc({ volume }) {
        return <>Energy density of the cosmic microwave background radiation</>;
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
      ],
    },

    {
      siValue: ({ volume }) => volume * 20e6,
      desc: function Desc({ volume }) {
        return (
          <>
            Elastic potential energy density for steel when compressed 1% of its
            initial length.
          </>
        );
      },
      more: [
        <>
          <a
            href={"https://www.azom.com/article.aspx?ArticleID=6117"}
            target={"_blank"}
            rel={"noreferrer noopener"}
          >
            ASTM A36 Mild/Low Carbon Steel
          </a>
        </>,
        <>
          u = 1/2Eε<sup>2</sup>, E = 200&nbsp;GPa, ε = 1%
        </>,
      ],
    },
  ],
};
