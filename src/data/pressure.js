import React from "react";

export default {
  title: <>Pressure</>,
  dimension: {
    T: -2,
    L: -1,
    M: 1,
    I: 0,
    Θ: 0,
    N: 0,
    J: 0,
  },
  unit: {
    main: {
      symbol: <>Pa</>,
      value: 1,
      name: <>Pascal</>,
    },
    other: [
      {
        symbol: <>Pa</>,
        value: 1,
        name: <>Pascal</>,
      },
    ],
  },
  data: [
    {
      siValue: ({ volume }) => volume * 200e9,
      desc: function Desc({ volume }) {
        return <>Young modulus of steel</>;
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
      ],
    },
  ],
};
