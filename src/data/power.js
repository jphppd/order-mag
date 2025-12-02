import React from "react";
export default {
  title: <>Power</>,
  dimension: {
    T: -3,
    L: 2,
    M: 1,
    I: 0,
    Θ: 0,
    N: 0,
    J: 0,
  },
  unit: {
    main: { symbol: <>W</>, value: 1, name: <>Watt</> },
    other: [{ symbol: <>W</>, value: 1 }],
  },
  data: [
    {
      siValue: ({ time }) => time * 2e-29,
      desc: function Desc({ time }) {
        return (
          <>
            Approximate power of gravitational radiations emitted by a steam
            beam turning around its middle : radius 1&nbsp;m, length 20&nbsp;m,
            mass 490&nbsp;t, angular velocity 28&nbsp;rad/s (limit of tensile
            strength)
          </>
        );
      },
      more: [<>Gravitation, Misner Thorne Wheeler, §36.3</>],
    },
    {
      siValue: ({ time }) => time * 1e-21,
      desc: function Desc({ time }) {
        return (
          <>
            Lowest recorded power consumption of a deep-subsurface marine
            microbe
          </>
        );
      },
      more: [
        <>
          <a
            href={
              "https://www.ted.com/talks/karen_lloyd_this_deep_sea_mystery_is_changing_our_understanding_of_life/transcript?language=en"
            }
            target={"_blank"}
            rel={"noreferrer noopener"}
          >
            Karen Lloyd, Ted Talk
          </a>
        </>,
      ],
    },
    {
      siValue: ({ time }) => time * 5e-21,
      desc: function Desc({ time }) {
        return (
          <>
            Approximate power of Galileo space probe&apos;s radio signal (when
            at Jupiter) as received on earth by a 70&nbsp;m DSN antenna
            (-173&nbsp;dBm).
          </>
        );
      },
      more: [
        <>
          <a
            href={
              "https://descanso.jpl.nasa.gov/monograph/series13/DeepCommo_Chapter4--141029.pdf"
            }
            target={"_blank"}
            rel={"noreferrer noopener"}
          >
            Galileo Telecommunications, Taylor, Cheung, Seo
          </a>
          <>
            {" "}
            Typical output power P<sub>out</sub> of the antenna: 10&nbsp;W
          </>
        </>,
        <>
          <a
            href={
              "https://www.nasa.gov/audience/formedia/factsheet/Galileo_communication_factsheet.html"
            }
            target={"_blank"}
            rel={"noreferrer noopener"}
          >
            Galileo’s New Telecommunications Strategy, Nasa fact sheet
          </a>
          <>
            {" "}
            The low-gain antenna transmits in a comparatively unfocused
            broadcast
          </>
        </>,
        <>
          <a
            href={
              "https://nssdc.gsfc.nasa.gov/planetary/factsheet/jupiterfact.html"
            }
            target={"_blank"}
            rel={"noreferrer noopener"}
          >
            Orbit semi-major axis
          </a>
          <>
            : d = 778×10<sup>6</sup>&nbsp;km
          </>
        </>,
        <>
          <a
            href={
              "https://www.nasa.gov/directorates/heo/scan/services/networks/deep_space_network/complexes/70-meter"
            }
            target={"_blank"}
            rel={"noreferrer noopener"}
          >
            70-meter Antenna
          </a>
          <>: r = 35&nbsp;m</>
        </>,
        <>
          P = P<sub>out</sub> × (πr<sup>2</sup>) / (4πd<sup>2</sup>), r antenna
          radius, d distance
        </>,
      ],
    },
    {
      siValue: ({ time }) => time * 1e-18,
      desc: function Desc({ time }) {
        return (
          <>
            Approximate power scale at which operation of nanoelectromechanical
            systems are overwhelmed by thermal fluctuations (typical room
            temperature).
          </>
        );
      },
      more: [
        <>
          <a
            href={
              "https://www.researchgate.net/publication/30763243_Nanoelectromechanical_Systems_Face_the_Future"
            }
            target={"_blank"}
            rel={"noreferrer noopener"}
          >
            Nanoelectromechanical Systems Face the Future, Rourke, Physics
            World, Volume 14, Number 2
          </a>
        </>,
      ],
    },
    {
      siValue: ({ time }) => time * 1e-16,
      desc: function Desc({ time }) {
        return (
          <>
            The GPS signal power measured at the surface of the Earth
            (-133&nbsp;dBm).
          </>
        );
      },
      more: [
        <>
          <a
            href={
              "http://lewisperdue.com/DieByWire/GPS-Vulnerability-LosAlamos.pdf"
            }
            target={"_blank"}
            rel={"noreferrer noopener"}
          >
            GPS Spoofing Countermeasures, Warner Johnston
          </a>
        </>,
      ],
    },
    {
      siValue: ({ time }) => time * 1e-15,
      desc: function Desc({ time }) {
        return (
          <>
            Lower limit of power reception (LTE) on digital cell phones
            (−120&nbsp;dBm)
          </>
        );
      },
      more: [
        <>
          <a
            href={
              "https://www.signalbooster.com/blogs/news/how-to-measure-signal-strength-in-decibels-on-your-cell-phone"
            }
            target={"_blank"}
            rel={"noreferrer noopener"}
          >
            How To Measure Signal Strength In Decibels On Your Cell Phone?
          </a>
        </>,
      ],
    },
    {
      siValue: ({ time }) => time * 5e-13,
      desc: function Desc({ time }) {
        return <>Bacteria cell, exponential growth phase</>;
      },
      more: [
        <>
          <a
            href={
              "https://bmcbiol.biomedcentral.com/track/pdf/10.1186/s12915-021-01023-2.pdf"
            }
            target={"_blank"}
            rel={"noreferrer noopener"}
          >
            Measuring and modeling energy and power consumption in living
            microbial cells with a synthetic ATP reporter
          </a>
          <> Deng Beahm Ionov Sarpeshkar</>
        </>,
      ],
    },
    {
      siValue: ({ time }) => time * 1e-12,
      desc: function Desc({ time }) {
        return (
          <>
            Power of excellent reception (LTE) on digital cell phones
            (−90&nbsp;dBm)
          </>
        );
      },
      more: [
        <>
          <a
            href={
              "https://www.signalbooster.com/blogs/news/how-to-measure-signal-strength-in-decibels-on-your-cell-phone"
            }
            target={"_blank"}
            rel={"noreferrer noopener"}
          >
            How To Measure Signal Strength In Decibels On Your Cell Phone?
          </a>
        </>,
      ],
    },
    {
      siValue: ({ time }) => time * 1e-10,
      desc: function Desc({ time }) {
        return (
          <>
            Minimum Wi-Fi signal power for reliable packet delivery, receiver
            side (-70&nbsp;dBm).
          </>
        );
      },
      more: [
        <>
          <a
            href={
              "https://www.metageek.com/training/resources/wifi-signal-strength-basics.html"
            }
            target={"_blank"}
            rel={"noreferrer noopener"}
          >
            Source
          </a>
        </>,
      ],
    },
    {
      siValue: ({ time }) => time * 3e-8,
      desc: function Desc({ time }) {
        return <>16-bit PIC microcontroller chips when in deep sleep mode</>;
      },
      more: [
        <>
          <a
            href={
              "http://ww1.microchip.com/downloads/en/AppNotes/00001267b.pdf"
            }
            target={"_blank"}
            rel={"noreferrer noopener"}
          >
            eXtreme Low-Power (XLP) PIC® Microcontrollers:
          </a>
        </>,
        <>10&nbsp;nA under 3&nbsp;V</>,
      ],
    },
    {
      siValue: ({ time }) => time * 1e-6,
      desc: function Desc({ time }) {
        return <>Excellent Wi-Fi signal, receiver side (-30&nbsp;dBm).</>;
      },
      more: [
        <>
          <a
            href={
              "https://www.metageek.com/training/resources/wifi-signal-strength-basics.html"
            }
            target={"_blank"}
            rel={"noreferrer noopener"}
          >
            Source
          </a>
        </>,
      ],
    },
    {
      siValue: ({ time }) => time * 1e-6,
      desc: function Desc({ time }) {
        return <>Typical quartz wristwatch</>;
      },
      more: [
        <>
          <a
            href={
              "https://global.epson.com/company/corporate_history/milestone_products/pdf/19_ags.pdf"
            }
            target={"_blank"}
            rel={"noreferrer noopener"}
          >
            The Seiko AGS Quartz Watch
          </a>
        </>,
        <>
          <a
            href={
              "https://www.megalithwatch.com/blogs/watch-knowledge/what-should-be-paid-attention-to-when-using-quartz-watch-battery"
            }
            target={"_blank"}
            rel={"noreferrer noopener"}
          >
            The current consumption of quartz watches is about 1 microamperes,
          </a>
          <> lithium battery between 1&nbsp;V and 3&nbsp;V.</>
        </>,
      ],
    },
    {
      siValue: ({ time }) => time * 1e-3,
      desc: function Desc({ time }) {
        return <>Laser in a DVD-ROM drive (read only).</>;
      },
      more: [
        <>
          <a
            href={"http://danyk.cz/laser_en.html"}
            target={"_blank"}
            rel={"noreferrer noopener"}
          >
            Source
          </a>
        </>,
      ],
    },
    {
      siValue: ({ time }) => time * 0.036,
      desc: function Desc({ time }) {
        return <>Standard red LED (1.8&nbsp;V, 20&nbsp;mA)</>;
      },
    },
    {
      siValue: ({ time }) => time * 1e-1,
      desc: function Desc({ time }) {
        return <>Laser in a DVD-RW drive (burning).</>;
      },
      more: [
        <>
          <a
            href={"http://danyk.cz/laser_en.html"}
            target={"_blank"}
            rel={"noreferrer noopener"}
          >
            Source
          </a>
        </>,
      ],
    },
    {
      siValue: ({ time }) => time * 1e-1,
      desc: function Desc({ time }) {
        return (
          <>
            Maximum allowed emitted power (EIRP) for typical consumer wireless
            access point in France (20&nbsp;dBm).
          </>
        );
      },
      more: [
        <>
          <a
            href={
              "https://www.atim.com/hrf_faq/quels-sont-les-aspects-reglementaires-du-wifi/"
            }
            target={"_blank"}
            rel={"noreferrer noopener"}
          >
            Source
          </a>
        </>,
      ],
    },
    {
      siValue: ({ time }) => time * 1,
      desc: function Desc({ time }) {
        return <>Cellphone camera light</>;
      },
      more: [
        <>
          <a
            href={
              "https://www.eetimes.com/driving-led-lighting-in-mobile-phones-and-pdas/"
            }
            target={"_blank"}
            rel={"noreferrer noopener"}
          >
            Source
          </a>
        </>,
      ],
    },
    {
      siValue: ({ time }) => time * 9,
      desc: function Desc({ time }) {
        return <>Typical LED light bulb</>;
      },
      more: [
        <>
          <a
            href={"https://www.1000bulbs.com/product/211298/PLT-11489.html"}
            target={"_blank"}
            rel={"noreferrer noopener"}
          >
            750 Lumens - LED A19 - 9 Watt - 60W Equal - 4000 Kelvin
          </a>
        </>,
      ],
    },
    {
      siValue: ({ time }) => time * 20,
      desc: function Desc({ time }) {
        return <>Typical human arm power output.</>;
      },
      more: [
        <>
          <a
            href={
              "https://www.lowtechmagazine.com/2017/05/could-we-run-modern-society-on-human-power-alone.html"
            }
            target={"_blank"}
            rel={"noreferrer noopener"}
          >
            Could We Run Modern Society on Human Power Alone?
          </a>
        </>,
      ],
    },
    {
      siValue: ({ time }) => time * 20,
      fmtValue: [30],
      desc: function Desc({ time }) {
        return <>Human brain.</>;
      },
      more: [
        <>
          <a
            href={"https://hypertextbook.com/facts/2001/JacquelineLing.shtml"}
            target={"_blank"}
            rel={"noreferrer noopener"}
          >
            Power of a Human Brain
          </a>
        </>,
      ],
    },
    {
      siValue: ({ time }) => time * 60,
      desc: function Desc({ time }) {
        return <>Typical household incandescent light bulb.</>;
      },
    },
    {
      siValue: ({ time }) => time * 75,
      desc: function Desc({ time }) {
        return (
          <>
            Sustainable long-term power available for mechanic work from a
            35-year-old laborer.
          </>
        );
      },
      more: [
        <>
          Marks&apos;s Standard Handbook for Mechanical Engineers, 11th edition,
          page 9-5
        </>,
      ],
    },
    {
      siValue: ({ time }) => time * 100,
      desc: function Desc({ time }) {
        return <>Typical basal metabolic rate (at rest) for a human being.</>;
      },
      more: [
        <>
          <a
            href={
              "https://academic.oup.com/ajcn/article-abstract/51/2/241/4695104?redirectedFrom=fulltext"
            }
            target={"_blank"}
            rel={"noreferrer noopener"}
          >
            A new predictive equation for resting energy expenditure in healthy
            individuals
          </a>
          <> Mifflin, St Jeor, Hill, Scott, Daugherty, Koh</>
        </>,
      ],
    },
    {
      siValue: ({ time }) => time * 200,
      desc: function Desc({ time }) {
        return <>Typical computer</>;
      },
    },
    {
      siValue: ({ time }) => time * 200,
      desc: function Desc({ time }) {
        return <>Stationary bicycle average power output (15 minutes).</>;
      },
      more: [
        <>
          <a
            href={
              "http://www.alternative-energy-news.info/pedal-a-watt-stationary-bicycle-generator/"
            }
            target={"_blank"}
            rel={"noreferrer noopener"}
          >
            Pedal-A-Watt stationary bicycle generator
          </a>
        </>,
      ],
    },
    {
      siValue: ({ time }) => time * 366,
      desc: function Desc({ time }) {
        return (
          <>
            Sustainable long-term power output (useful work plus heat) for
            mechanic work from a 35-year-old laborer.
          </>
        );
      },
      more: [
        <>
          Marks&apos;s Standard Handbook for Mechanical Engineers, 11th edition,
          page 9-5
        </>,
      ],
    },
    {
      siValue: ({ time }) => time * 850,
      desc: function Desc({ time }) {
        return (
          <>
            Peak mechanical output power of a well-trained man (non athlete)
            during a 30-second work (arms and legs)
          </>
        );
      },
      more: [
        <>
          Marks&apos;s Standard Handbook for Mechanical Engineers, 11th edition,
          page 9-5
        </>,
      ],
    },
    {
      siValue: ({ time }) => time * 900,
      desc: function Desc({ time }) {
        return <>Microwave oven</>;
      },
    },
    {
      siValue: ({ time }) => time * 1500,
      desc: function Desc({ time }) {
        return <>Heat output of a domestic electric kettle</>;
      },
    },
    {
      siValue: ({ time }) => time * 1500,
      desc: function Desc({ time }) {
        return (
          <>
            Short-time (up to 20&nbsp;s) power output of a well-trained athlete.
          </>
        );
      },
      more: [
        <>
          Marks&apos;s Standard Handbook for Mechanical Engineers, 11th edition,
          page 9-5
        </>,
      ],
    },
    {
      siValue: ({ time }) => time * 2000,
      desc: function Desc({ time }) {
        return <>Laundry machine</>;
      },
    },
    {
      siValue: ({ time }) => time * 2400,
      desc: function Desc({ time }) {
        return <>Average power consumption per person worldwide in 2008</>;
      },
    },
    {
      siValue: ({ time }) => time * 6000,
      desc: function Desc({ time }) {
        return <>Typical power of a domestic electricity meter</>;
      },
    },
    {
      siValue: ({ time }) => time * 3600,
      desc: function Desc({ time }) {
        return (
          <>
            Synchrotron radiation power lost per ring in the Large Hadron
            Collider at 7000 GeV
          </>
        );
      },
    },
    {
      siValue: ({ time }) => time * 10000,
      desc: function Desc({ time }) {
        return (
          <>
            Minimal radiated power of a clear channel AM station in North
            America (up to 100 kW)
          </>
        );
      },
    },
    {
      siValue: ({ time }) => time * 25000,
      desc: function Desc({ time }) {
        return (
          <>
            Gas boiler power output, well isolated house of 150&nbsp;m
            <sup>2</sup>
          </>
        );
      },
    },
    {
      siValue: ({ time }) => time * 75000,
      desc: function Desc({ time }) {
        return <>Maximal radiated power of a FM radio band in the USA</>;
      },
    },
    {
      siValue: ({ time }) => time * 100000,
      fmtValue: [<>100 kW</>, <>135 metric hp</>],
      desc: function Desc({ time }) {
        return (
          <>
            Typical peak power output of a typical car (40&nbsp;kW to
            200&nbsp;kW)
          </>
        );
      },
    },
    {
      siValue: ({ time }) => time * 300000,
      fmtValue: [<>300 kW</>, <>410 metric hp</>],
      desc: function Desc({ time }) {
        return <>Typical peak power output of a typical truck engine</>;
      },
    },
    {
      siValue: ({ time }) => time * 1300000,
      desc: function Desc({ time }) {
        return <>2nd WW P-51 Mustang fighter aircraft</>;
      },
    },
    {
      siValue: ({ time }) => time * 2000000,
      desc: function Desc({ time }) {
        return <>Peak power output of GE&apos;s standard wind turbine</>;
      },
    },
    {
      siValue: ({ time }) => time * 2400000,
      desc: function Desc({ time }) {
        return (
          <>
            Peak power output of a Princess Coronation class steam locomotive
            (1937)
          </>
        );
      },
    },
    {
      siValue: ({ time }) => time * 2500000,
      desc: function Desc({ time }) {
        return <>Peak power output of a blue whale</>;
      },
    },
    {
      siValue: ({ time }) => time * 3000000,
      desc: function Desc({ time }) {
        return <>Mechanical power output of a diesel locomotive</>;
      },
    },
    {
      siValue: ({ time }) => time * 4000000,
      desc: function Desc({ time }) {
        return <>Induction furnace, 5&nbsp;t of metal</>;
      },
    },
    {
      siValue: ({ time }) => time * 9100000,
      desc: function Desc({ time }) {
        return <>TGV duplex, 25&nbsp;kV AC</>;
      },
    },
    {
      siValue: ({ time }) => time * 10000000,
      desc: function Desc({ time }) {
        return <>Highest ERP allowed for an UHF television station</>;
      },
    },
    {
      siValue: ({ time }) => time * 16000000,
      desc: function Desc({ time }) {
        return (
          <>
            Rate at which a typical gasoline pump transfers chemical energy to a
            vehicle
          </>
        );
      },
    },
    {
      siValue: ({ time }) => time * 26000000,
      desc: function Desc({ time }) {
        return (
          <>
            Peak power output of the reactor of a Los Angeles-class nuclear
            submarine
          </>
        );
      },
    },
    {
      siValue: ({ time }) => time * 140000000,
      desc: function Desc({ time }) {
        return <>Power consumption of a Boeing 747 passenger aircraft</>;
      },
    },
    {
      siValue: ({ time }) => time * 190000000,
      desc: function Desc({ time }) {
        return <>Peak power output of a Nimitz-class aircraft carrier</>;
      },
    },
    {
      siValue: ({ time }) => time * 500000000,
      desc: function Desc({ time }) {
        return <>Typical power output of a Fossil fuel power station</>;
      },
    },
    {
      siValue: ({ time }) => time * 900000000,
      desc: function Desc({ time }) {
        return <>Electric power output of a CANDU nuclear reactor</>;
      },
    },
    {
      siValue: ({ time }) => time * 1600000000,
      desc: function Desc({ time }) {
        return <>Peak power output of EPR nuclear reactor</>;
      },
    },
    {
      siValue: ({ time }) => time * 2100000000,
      desc: function Desc({ time }) {
        return <>Peak power generation of Aswan Dam</>;
      },
    },
    {
      siValue: ({ time }) => time * 22500000000,
      desc: function Desc({ time }) {
        return <>peak electrical power generation of the Three Gorges Dam</>;
      },
    },
    {
      siValue: ({ time }) => time * 100000000000,
      desc: function Desc({ time }) {
        return (
          <>
            Peak electrical power consumption of France (February 8, 2012 at
            7:00 pm)
          </>
        );
      },
    },
    {
      siValue: ({ time }) => time * 166000000000,
      desc: function Desc({ time }) {
        return (
          <>
            Average power consumption of the first stage of the Saturn V rocket
          </>
        );
      },
    },
    {
      siValue: ({ time }) => time * 3340000000000,
      desc: function Desc({ time }) {
        return (
          <>
            Average total (gas, electricity, etc.) power consumption of the US
            in 2005
          </>
        );
      },
    },
    {
      siValue: ({ time }) => time * 6000000000000,
      desc: function Desc({ time }) {
        return <>Total tidal power at the Earth&apos;s scale</>;
      },
    },
    {
      siValue: ({ time }) => time * 18100000000000,
      desc: function Desc({ time }) {
        return <>Average total power consumption of the human world in 2013</>;
      },
    },
    {
      siValue: ({ time }) => time * 44000000000000,
      desc: function Desc({ time }) {
        return (
          <>
            Average total heat flux from Earth&apos;s interior, i.e. the total
            rate at which Earth naturally radiates thermal energy into space
            less the rate at which the Earth absorbs solar energy.
          </>
        );
      },
    },
    {
      siValue: ({ time }) => time * 75000000000000,
      desc: function Desc({ time }) {
        return (
          <>
            Global net primary production (= biomass production) via
            photosynthesis
          </>
        );
      },
    },
    {
      siValue: ({ time }) => time * 6e14,
      desc: function Desc({ time }) {
        return <>Rate of heat energy release by a hurricane</>;
      },
      more: [
        <>
          <a
            href={
              "https://www.aoml.noaa.gov/hrd-faq/#hurricane-energy-production"
            }
            target={"_blank"}
            rel={"noreferrer noopener"}
          >
            Source
          </a>
        </>,
      ],
    },
    {
      siValue: ({ time }) => time * 1400000000000000,
      desc: function Desc({ time }) {
        return <>Estimated heat flux transported by the Gulf Stream.</>;
      },
    },
    {
      siValue: ({ time }) => time * 4000000000000000,
      desc: function Desc({ time }) {
        return (
          <>
            Estimated total heat flux transported by Earth&apos;s atmosphere and
            oceans away from the equator towards the poles.
          </>
        );
      },
    },
    {
      siValue: ({ time }) => time * 7000000000000000,
      desc: function Desc({ time }) {
        return (
          <>
            Worlds most powerful laser in operation (claimed on February 7, 2019
            by Extreme Light Infrastructure)
          </>
        );
      },
    },
    {
      siValue: ({ time }) => time * 174000000000000000,
      desc: function Desc({ time }) {
        return <>Total power received by Earth from the Sun</>;
      },
    },
    {
      siValue: ({ time }) => time * 3.846e26,
      fmtValue: [
        <>
          3.846×10<sup>26</sup> W
        </>,
      ],
      desc: function Desc({ time }) {
        return <>Luminosity (radiated electromagnetic power) of the Sun</>;
      },
    },
    {
      siValue: ({ time }) => time * 3.31e31,
      fmtValue: [
        <>
          3.31×10<sup>31</sup> W
        </>,
      ],
      desc: function Desc({ time }) {
        return <>Luminosity of Beta Centauri</>;
      },
    },
    {
      siValue: ({ time }) => time * 5e36,
      fmtValue: [
        <>
          5×10<sup>36</sup> W
        </>,
      ],
      desc: function Desc({ time }) {
        return <>Luminosity of the Milky Way galaxy</>;
      },
    },
    {
      siValue: ({ time }) => time * 1e39,
      fmtValue: [
        <>
          10<sup>39</sup> W
        </>,
      ],
      desc: function Desc({ time }) {
        return <>Average luminosity of a quasar</>;
      },
    },
    {
      siValue: ({ time }) => time * 3.6e49,
      fmtValue: [
        <>
          3.6×10<sup>49</sup> W
        </>,
      ],
      desc: function Desc({ time }) {
        return (
          <>
            Peak power of GW150914, the first observation of gravitational waves
          </>
        );
      },
    },
  ],
};
