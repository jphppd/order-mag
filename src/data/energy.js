import React from "react";

import { constants } from "./common";

export default {
  title: <>Energy</>,
  dimension: {
    T: -2,
    L: 2,
    M: 1,
    I: 0,
    Θ: 0,
    N: 0,
    J: 0,
  },
  unit: {
    main: { symbol: <>J</>, value: 1, name: <>Joule</> },
    other: {
      J: { symbol: <>J</>, value: 1 },
      eV: { symbol: <>eV</>, value: constants.elementaryCharge },
      Wh: { symbol: <>Wh</>, value: 3600 },
      toe: { symbol: <>toe</>, value: 41868000000 },
      K: { symbol: <>K</>, value: constants.boltzmannConstant },
    },
  },
  data: [
    {
      siValue: () => 2e-23,
      desc: function Desc() {
        return (
          <>
            Average kinetic energy of translational motion of a molecule in the
            Boomerang Nebula, the coldest place known outside of a laboratory,
            at a temperature of 1&nbsp;K.
          </>
        );
      },
      more: [
        <>
          <a
            href={
              "https://www.jpl.nasa.gov/news/boomerang-nebula-boasts-the-coolest-spot-in-the-universe"
            }
            target={"_blank"}
            rel={"noreferrer noopener"}
          >
            Boomerang Nebula Boasts the Coolest Spot in the Universe
          </a>
        </>,
        <>
          The average kinetic energy at temperature T is 3/2 k<sub>B</sub>T.
        </>,
      ],
    },
    {
      siValue: () => 2.1e-21,
      desc: function Desc() {
        return (
          <>Thermal energy in each degree of freedom of a molecule at 25°C.</>
        );
      },
      more: [
        <>
          The average kinetic energy at temperature T is 1/2 k<sub>B</sub>T per
          degree of freedom.
        </>,
      ],
    },
    {
      siValue: () => 5e-21,
      desc: function Desc() {
        return (
          <>
            Typical energy of a van der Waals interaction between atoms
            (0.02&nbsp;eV to 0.04&nbsp;eV).
          </>
        );
      },
      more: [
        <>
          <a
            href={
              "https://web.archive.org/web/20110823121639/https://www.doe-mbi.ucla.edu/CHEM125/bonds.html"
            }
            target={"_blank"}
            rel={"noreferrer noopener"}
          >
            Bond Lengths and Energies
          </a>
        </>,
        <>Chem 125 notes, UCLA.</>,
      ],
    },
    {
      siValue: () => 1e-20,
      desc: function Desc() {
        return (
          <>Typical energy of a hydrogen bond (0.04&nbsp;eV to 0.13&nbsp;eV).</>
        );
      },
      more: [
        <>
          <a
            href={
              "https://web.archive.org/web/20110823121639/https://www.doe-mbi.ucla.edu/CHEM125/bonds.html"
            }
            target={"_blank"}
            rel={"noreferrer noopener"}
          >
            Bond Lengths and Energies
          </a>
        </>,
        <>Chem 125 notes, UCLA.</>,
      ],
    },
    {
      siValue: () => constants.elementaryCharge,
      desc: function Desc() {
        return (
          <>
            1 electronvolt, the amount of kinetic energy gained by a single
            electron accelerating from rest through an electric potential
            difference of one volt in vacuum. Typical total thermal energy of a
            molecule at 11300°C.
          </>
        );
      },
    },
    {
      siValue: () => 4e-19,
      desc: function Desc() {
        return <>Typical energy of a photon in visible light.</>;
      },
    },
    {
      siValue: () => 1e-18,
      desc: function Desc() {
        return <>Typical energy of a covalent bond (2 to 8&nbsp;eV).</>;
      },
      more: [
        <>
          <a
            href={
              "https://web.archive.org/web/20110823121639/https://www.doe-mbi.ucla.edu/CHEM125/bonds.html"
            }
            target={"_blank"}
            rel={"noreferrer noopener"}
          >
            Bond Lengths and Energies
          </a>
        </>,
        <>Chem 125 notes, UCLA.</>,
      ],
    },
    {
      siValue: () => 13.6 * constants.elementaryCharge,
      desc: function Desc() {
        return <>Ground state ionization energy of hydrogen.</>;
      },
    },
    {
      siValue: () => 3e-15,
      desc: function Desc() {
        return <>Average kinetic energy of one human red blood cell.</>;
      },
      more: [
        <>
          <a
            href={"https://www.ncbi.nlm.nih.gov/pmc/articles/PMC3621783"}
            target={"_blank"}
            rel={"noreferrer noopener"}
          >
            Measurement of Single Cell Refractive Index, Dry Mass, Volume, and
            Density Using a Transillumination Microscope
          </a>
        </>,
        <>
          <a
            href={
              "https://www.discovermagazine.com/mind/our-bodies-velocities-by-the-numbers"
            }
            target={"_blank"}
            rel={"noreferrer noopener"}
          >
            Our Bodies&apos; Velocities, By The Numbers
          </a>
        </>,
      ],
    },
    {
      siValue: () => 8.2e-14,
      desc: function Desc() {
        return <>Rest mass-energy of an electron.</>;
      },
    },
    {
      siValue: () => 1e6 * constants.elementaryCharge,
      desc: function Desc() {
        return <>1 MeV.</>;
      },
    },
    {
      siValue: () => 3.4e-11,
      desc: function Desc() {
        return (
          <>
            Average total energy released in the nuclear fission of one
            Uranium-235 atom.
          </>
        );
      },
      more: [
        <>
          <a
            href={
              "http://hyperphysics.phy-astr.gsu.edu/hbase/NucEne/U235chn.html#c3"
            }
            target={"_blank"}
            rel={"noreferrer noopener"}
          >
            Energy From Uranium Fission
          </a>
        </>,
      ],
    },
    {
      siValue: () => 5e-11,
      desc: function Desc() {
        return (
          <>
            Energy required to raise a grain of sand (50&nbsp;µg) by 0.1&nbsp;mm
            (the thickness of a piece of paper).
          </>
        );
      },
    },
    {
      siValue: () => 1.5e-10,
      desc: function Desc() {
        return <>Mass-energy at rest of a nucleon (proton, neutron).</>;
      },
    },

    {
      siValue: () => 1.4e-8,
      desc: function Desc() {
        return (
          <>
            Initial operating energy per beam of the CERN Large Electron
            Positron Collider in 1989.
          </>
        );
      },
      more: [
        <>
          <a
            href={
              "https://home.cern/science/accelerators/large-electron-positron-collider"
            }
            target={"_blank"}
            rel={"noreferrer noopener"}
          >
            The Large Electron-Positron Collider
          </a>
        </>,
      ],
    },
    {
      siValue: () => 1.6e-7,
      desc: function Desc() {
        return <>About the kinetic energy of a flying mosquito.</>;
      },
      more: [
        <>
          <a
            href={"https://lhc-machine-outreach.web.cern.ch/lhc_glossary.htm"}
            target={"_blank"}
            rel={"noreferrer noopener"}
          >
            LHC glossary, TeV
          </a>
        </>,
      ],
    },
    {
      siValue: () => 0.000001,
      desc: function Desc() {
        return (
          <>Energy per proton in the CERN Large Hadron Collider in 2015.</>
        );
      },
      more: [
        <>
          <a
            href={
              "https://home.cern/news/news/accelerators/first-successful-beam-record-energy-65-tev"
            }
            target={"_blank"}
            rel={"noreferrer noopener"}
          >
            First successful beam at record energy of 6.5 TeV
          </a>
        </>,
      ],
    },
    {
      siValue: () => 0.07,
      desc: function Desc() {
        return <>Potential energy of a 1€ coin 1 meter above the ground.</>;
      },
      more: [
        <>
          <a
            href={
              "https://ec.europa.eu/info/business-economy-euro/euro-area/euro-coins-and-notes/euro-coins/common-sides-euro-coins_en#Onecent"
            }
            target={"_blank"}
            rel={"noreferrer noopener"}
          >
            Common sides of euro coins
          </a>
        </>,
      ],
    },
    {
      siValue: () => 1,
      desc: function Desc() {
        return (
          <>
            Potential energy of a small apple (100&nbsp;g) 1 meter above the
            ground.
          </>
        );
      },
      more: [<>Ep = mgh.</>],
    },
    {
      siValue: () => 5.5,
      desc: function Desc() {
        return <>Kinetic energy of a tennis ball at 50&nbsp;km/h.</>;
      },
      more: [
        <>
          Ek = 1/2mv<sup>2</sup>, m = 57&nbsp;g.
        </>,
      ],
    },
    {
      siValue: () => 10,
      desc: function Desc() {
        return (
          <>
            Flash energy of a typical pocket camera electronic flash capacitor
            (100–400&nbsp;µF at 330&nbsp;V).
          </>
        );
      },
      more: [
        <>
          <a
            href={"http://www.repairfaq.org/sam/strbfaq.htm"}
            target={"_blank"}
            rel={"noreferrer noopener"}
          >
            Source
          </a>
        </>,
      ],
    },
    {
      siValue: () => 142,
      desc: function Desc() {
        return (
          <>
            Kinetic energy of a standard .22 Long Rifle bullet (2.6&nbsp;g at
            330&nbsp;m/s).
          </>
        );
      },
    },
    {
      siValue: () => 300,
      desc: function Desc() {
        return <>Energy of a lethal dose of X-rays.</>;
      },
      more: [
        <>
          <a
            href={
              "http://chemed.chem.purdue.edu/genchem/topicreview/bp/ch23/radiation.php"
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
      siValue: () => 300,
      desc: function Desc() {
        return (
          <>Kinetic energy of an average person jumping as high as they can.</>
        );
      },
      more: [<>Ep = mgh, m = 75&nbsp;kg, h = 40&nbsp;cm.</>],
    },
    {
      siValue: () => 800,
      desc: function Desc() {
        return (
          <>
            Amount of work needed to lift a man (80&nbsp;kg) one meter above
            Earth.
          </>
        );
      },
    },
    {
      siValue: ({ mass, temperature }) =>
        (3.5 * constants.boltzmannConstant * constants.avogadroConstant) /
        0.0289655,
      desc: function Desc() {
        return (
          <>
            Energy required to heat 1&nbsp;kg of dry, cool air by 1 degree
            Celsius (1&nbsp;kcal).
          </>
        );
      },
      more: [<>See the specific heat capacity tab.</>],
    },
    {
      siValue: () => 4.18e3,
      desc: function Desc() {
        return (
          <>Energy required to heat 1&nbsp;kg of water by 1 degree Celsius.</>
        );
      },
      more: [<>See the specific heat capacity tab.</>],
    },
    {
      siValue: () => 2300,
      desc: function Desc() {
        return <>Energy of a Lithium CR2032 battery.</>;
      },
      more: [
        <>
          <a
            href={
              "https://www.all-batteries.fr/pile-bouton-lithium-blister-cr2032-maxell-3v-220mah-pbl5207.html"
            }
            target={"_blank"}
            rel={"noreferrer noopener"}
          >
            Typical values:
          </a>{" "}
          3&nbsp;V, 220&nbsp;mAh.
        </>,
      ],
    },
    {
      siValue: () => 14580,
      desc: function Desc() {
        return <>Energy of an Alkaline AA battery.</>;
      },
      more: [
        <>
          <a
            href={
              "https://www.all-batteries.fr/pile-alcaline-blister-x8-duracell-plus-power-lr6-aa-1-5v-2-7ah-pca2449.html"
            }
            target={"_blank"}
            rel={"noreferrer noopener"}
          >
            Typical values:
          </a>{" "}
          1.5&nbsp;V, 2.7&nbsp;Ah.
        </>,
      ],
    },
    {
      siValue: () => 44861,
      desc: function Desc() {
        return (
          <>
            Kinetic energy in a volume of 1&nbsp;dam<sup>3</sup> of air at
            30&nbsp;km/h.
          </>
        );
      },
      more: [
        <>
          Ek = 1/2ρVv<sup>2</sup>, ρ = 1.292&nbsp;kg/m<sup>3</sup>.
        </>,
      ],
    },
    {
      siValue: () => 80000,
      desc: function Desc() {
        return (
          <>
            Amount of work needed to lift a man (80&nbsp;kg) 100 meter above
            Earth.
          </>
        );
      },
    },
    {
      siValue: () => 333333,
      desc: function Desc() {
        return <>Energy to melt 1&nbsp;kg of ice into water.</>;
      },
      more: [<>See the molar enthalpy tab, M = 18&nbsp;g/mol.</>],
    },
    {
      siValue: () => 370370,
      desc: function Desc() {
        return <>Kinetic energy of a 1.5&nbsp;t car at 80&nbsp;km/h.</>;
      },
    },
    {
      siValue: () => 978000,
      desc: function Desc() {
        return <>Kinetic energy of a 1.5&nbsp;t car at 130&nbsp;km/h.</>;
      },
    },
    {
      siValue: () => 1000000,
      desc: function Desc() {
        return (
          <>
            Food energy of 45&nbsp;g of chocolate, 100&nbsp; of bread,
            310&nbsp;g of potato, or 1.5&nbsp;kg of cucumber.
          </>
        );
      },
      more: [
        <>
          <a
            href={"https://www.tableaudescalories.net/"}
            target={"_blank"}
            rel={"noreferrer noopener"}
          >
            Values:
          </a>{" "}
          Chocolate: 529&nbsp;kcal/100&nbsp;g, white bread:
          238&nbsp;kcal/100&nbsp;g, potato: 77&nbsp;kcal/100&nbsp;g, cucumber:
          16&nbsp;kcal/100&nbsp;g.
        </>,
      ],
    },
    {
      siValue: () => 1000000,
      desc: function Desc() {
        return <>Energy content of a dynamite stick (190&nbsp;g).</>;
      },
      more: [
        <>
          <a
            href={
              "https://www.chemistryviews.org/details/ezine/3622371/145_Years_of_Dynamite.html"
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
      siValue: () => 2258333,
      desc: function Desc() {
        return <>Energy to vaporize 1&nbsp;kg of water into steam.</>;
      },
      more: [<>See the molar enthalpy tab, M = 18&nbsp;g/mol.</>],
    },
    {
      siValue: () => 3e6,
      desc: function Desc() {
        return <>Energy in a car battery (12&nbsp;V, 70&nbsp;Ah).</>;
      },
    },
    {
      siValue: () => 3.4e6,
      desc: function Desc() {
        return (
          <>
            Amount of work needed to lift an AlphaJet (3.5&nbsp;t) 100 meter
            above Earth.
          </>
        );
      },
    },
    {
      siValue: () => 3.6e6,
      desc: function Desc() {
        return <>1&nbsp;kWh.</>;
      },
    },
    {
      siValue: () => 3.6e6,
      desc: function Desc() {
        return <>One typical cycle of a washing machine.</>;
      },
      more: [
        <>
          <a
            href={
              "https://www.fournisseurs-electricite.com/guides/consommation/lave-linge"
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
      siValue: () => 11e6,
      desc: function Desc() {
        return (
          <>
            Recommended food energy intake per day for a moderately active man.
          </>
        );
      },
      more: [
        <>
          <a
            href={
              "https://www.nhlbi.nih.gov/health/educational/wecan/healthy-weight-basics/balance.htm"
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
      siValue: () => 40e6,
      desc: function Desc() {
        return (
          <>
            Typical combustion energy for 1&nbsp;kg of fossile fuel (oil,
            charcoal, gas, ...).
          </>
        );
      },
      more: [
        <>CRC Handbook of chemistry and physics, 97th edition, page 5-68.</>,
      ],
    },
    {
      siValue: () => 41800000,
      desc: function Desc() {
        return (
          <>
            Thermal energy in a hot water system (200&nbsp;l, 65°C wrt. 15°C).
          </>
        );
      },
      more: [
        <>
          E = C<sub>p</sub>ρVΔT.
        </>,
      ],
    },
    {
      siValue: () => 42245972,
      desc: function Desc() {
        return (
          <>
            Compressed air energy contained in a 300&nbsp;l container at
            300&nbsp;bar for an isothermal process, working against ambient
            pressure.
          </>
        );
      },
      more: [
        <>
          E = p<sub>B</sub>V<sub>B</sub>ln(p<sub>A</sub>/p<sub>B</sub>) + (p
          <sub>B</sub>-p<sub>A</sub>)V<sub>B</sub>
        </>,
        <>
          p<sub>B</sub>, V<sub>B</sub>: pressure, volume of the container
        </>,
        <>
          p<sub>A</sub>: ambient pressure
        </>,
      ],
    },
    {
      siValue: () => 62563298,
      desc: function Desc() {
        return (
          <>
            Theoretical minimum energy required to accelerate 1 kg of matter to
            escape velocity from Earth&apos;s surface (ignoring atmosphere).
          </>
        );
      },
      more: [
        <>
          <a
            href={
              "https://www.nasa.gov/audience/foreducators/k-4/features/F_Escape_Velocity.html"
            }
            target={"_blank"}
            rel={"noreferrer noopener"}
          >
            Source
          </a>
        </>,
        <>
          Ek = 1/2mv<sup>2</sup>, v = 11.186&nbsp;km/s
        </>,
      ],
    },
    {
      siValue: () => 136538728,
      desc: function Desc() {
        return (
          <>
            Kinetic energy of an empty B737-200 aircraft at typical landing
            speed (240&nbsp;km/h).
          </>
        );
      },
      more: [
        <>
          <a
            href={
              "https://www.boeing.com/assets/pdf/commercial/airports/faqs/arcandapproachspeeds.pdf"
            }
            target={"_blank"}
            rel={"noreferrer noopener"}
          >
            Source
          </a>
        </>,
        <>
          Ek = 1/2mv<sup>2</sup>, v = 133&nbsp;kts, 128600&nbsp;klb.
        </>,
      ],
    },

    {
      siValue: () => 1.1e9,
      desc: function Desc() {
        return (
          <>
            Magnetic stored energy in the toroidal superconducting magnet of the
            ATLAS experiment at CERN.
          </>
        );
      },
      more: [
        <>
          <a
            href={
              "https://web.archive.org/web/20111130024727/http://user.web.cern.ch/public/en/Spotlight/SpotlightATLAS-en.html"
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
      siValue: () => 1.2e9,
      desc: function Desc() {
        return (
          <>Inflight 100-ton Boeing 757-200 at cruise speed (550&nbsp;km/h).</>
        );
      },
    },
    {
      siValue: () => 1.2e9,
      desc: function Desc() {
        return (
          <>
            Average annual energy usage of a modern-era Energy Star-rated
            refrigerator.
          </>
        );
      },
      more: [
        <>
          <a
            href={
              "https://www.directenergy.com/learning-center/how-much-electricity-does-my-refrigerator-use"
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
      siValue: () => 1.6e9,
      desc: function Desc() {
        return <>Energy of an ordinary 50&nbsp;liter gasoline tank of a car.</>;
      },
      more: [
        <>
          E = 40&nbsp;MJ/kg × 50&nbsp;l × 800&nbsp;kg/m<sup>3</sup>
        </>,
      ],
    },
    {
      siValue: () => 3.11e9,
      desc: function Desc() {
        return (
          <>
            Kinetic energy in a volume of 1&nbsp;dam<sup>3</sup> of air at
            250&nbsp;km/h (hurricane).
          </>
        );
      },
      more: [
        <>
          Ek = 1/2ρVv<sup>2</sup>, ρ = 1.292&nbsp;kg/m<sup>3</sup>.
        </>,
      ],
    },
    {
      siValue: () => 4200000000,
      desc: function Desc() {
        return <>Energy released by explosion of 1 ton of TNT.</>;
      },
      more: [
        <>
          <a
            href={
              "https://www.nist.gov/pml/special-publication-811/nist-guide-si-appendix-b-conversion-factors/nist-guide-si-appendix-b8"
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
      siValue: () => 5e9,
      desc: function Desc() {
        return <>Energy in an average lightning bolt.</>;
      },
      more: [
        <>
          <a
            href={
              "https://www.thenakedscientists.com/articles/science-features/how-do-thunderstorms-and-lightning-work"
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
      siValue: () => 18e9,
      desc: function Desc() {
        return (
          <>
            Annual energy consumption target of a french low energy house
            (100&nbsp;m<sup>2</sup>, 50&nbsp;kWh/an).
          </>
        );
      },
      more: [
        <>
          <a
            href={
              "https://www.edfenr.com/lexique/bbc-batiments-basse-consommation/"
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
      siValue: () => 42e9,
      desc: function Desc() {
        return (
          <>
            1 ton of oil equivalent, the amount of energy released by burning
            one tonne of crude oil.
          </>
        );
      },
      more: [
        <>
          <a
            href={
              "https://www.aps.org/policy/reports/popa-reports/energy/units.cfm"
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
      siValue: () => 8.827e10,
      desc: function Desc() {
        return (
          <>
            Average total energy released in the nuclear fission of one gram of
            Uranium-235.
          </>
        );
      },
      more: [
        <>
          <a
            href={
              "http://hyperphysics.phy-astr.gsu.edu/hbase/NucEne/U235chn.html#c3"
            }
            target={"_blank"}
            rel={"noreferrer noopener"}
          >
            Energy From Uranium Fission
          </a>
        </>,
        <>E = 215 MeV × Na / (235&nbsp;g/mol) × 1&nbsp;g</>,
      ],
    },
    {
      siValue: () => 2.4e12,
      desc: function Desc() {
        return (
          <>
            Potential energy stored in the limestone blocks of the Great Pyramid
            of Giza.
          </>
        );
      },
      more: [
        <>
          For a pyramid of base B and height h, Ep = 1/12ρgBh<sup>2</sup> with ρ
          = 2.5&nbsp;t/m<sup>3</sup>, B = 53061.1&nbsp;m<sup>2</sup>, h =
          146.58&nbsp;m.
        </>,
      ],
    },
    {
      siValue: () => 4.45e12,
      desc: function Desc() {
        return (
          <>
            Maximum fuel energy of an Airbus A330-300 (100&nbsp;m<sup>3</sup>).
          </>
        );
      },
      more: [
        <>
          <a
            href={
              "https://www.airbus.com/aircraft/passenger-aircraft/a330-family/a330-300.html#details"
            }
            target={"_blank"}
            rel={"noreferrer noopener"}
          >
            A330 data
          </a>
        </>,
        <>
          E = 40&nbsp;MJ/kg × 139090&nbsp;l × 800&nbsp;kg/m<sup>3</sup>
        </>,
      ],
    },

    {
      siValue: () => 12000000000000,
      desc: function Desc() {
        return (
          <>
            Orbital kinetic energy of the International Space Station
            (417&nbsp;t at 7.7&nbsp;km/s).
          </>
        );
      },
      more: [
        <>
          <a
            href={
              "https://www.nasa.gov/mission_pages/station/structure/isstodate.html"
            }
            target={"_blank"}
            rel={"noreferrer noopener"}
          >
            ISS weight
          </a>
        </>,
        <>
          <a
            href={
              "http://www.esa.int/Enabling_Support/Operations/The_wizards_of_orbits"
            }
            target={"_blank"}
            rel={"noreferrer noopener"}
          >
            ISS speed
          </a>
        </>,
        <>
          E = 1/2mv<sup>2</sup>, m = 417&nbsp;t, v = 7.7&nbsp;km/s
        </>,
      ],
    },
    {
      siValue: () => 63e12,
      desc: function Desc() {
        return (
          <>
            Yield of the Little Boy atomic bomb dropped on Hiroshima in World
            War II (15 kilotons).
          </>
        );
      },
      more: [
        <>
          <a
            href={"https://www.warbirdforum.com/hiroshim.htm"}
            target={"_blank"}
            rel={"noreferrer noopener"}
          >
            Yield of the Hiroshima bomb
          </a>
        </>,
      ],
    },
    {
      siValue: () => 375e12,
      desc: function Desc() {
        return <>Total radiated energy released by the Chelyabinsk meteor.</>;
      },
      more: [
        <>
          <a
            href={"https://cneos.jpl.nasa.gov/fireballs/"}
            target={"_blank"}
            rel={"noreferrer noopener"}
          >
            Source
          </a>
        </>,
      ],
    },
    {
      siValue: () => 3.78e16,
      desc: function Desc() {
        return (
          <>Estimated loss in the electricity grid network in France in 2012.</>
        );
      },
      more: [
        <>
          <a
            href={
              "https://www.rte-france.com/riverains/deperditions-denergies-ou-pertes-en-ligne-un-phenomene-naturel"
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
      siValue: () => 1.7e17,
      desc: function Desc() {
        return (
          <>
            Total energy from the Sun that strikes the face of the Earth each
            second.
          </>
        );
      },
      more: [
        <>
          The Earth has a cross section of 1.274×10<sup>14</sup>&nbsp;m
          <sup>2</sup>
          and the solar constant is 1361&nbsp;W/m<sup>2</sup>.
        </>,
      ],
    },
    {
      siValue: () => 2.1e17,
      desc: function Desc() {
        return (
          <>
            Yield of the Tsar Bomba, the largest nuclear weapon ever tested
            (50&nbsp;megatons of TNT).
          </>
        );
      },
      more: [
        <>
          <a
            href={"http://www.nuclearweaponarchive.org/Russia/TsarBomba.html"}
            target={"_blank"}
            rel={"noreferrer noopener"}
          >
            Source
          </a>
        </>,
      ],
    },
    {
      siValue: () => 800000000000000000,
      desc: function Desc() {
        return (
          <>
            Estimated energy released by the eruption of the Indonesian volcano,
            Krakatoa, in 1883.
          </>
        );
      },
      more: [
        <>
          Dynamics of Dinosaurs and Other Extinct Giants. Columbia University
          Press. p. 144. ISBN 978-0-231-06667-9
        </>,
        <>
          the explosion of the island volcano Krakatoa in 1883, had about 200
          megatonnes energy.
        </>,
      ],
    },
    {
      siValue: () => 2.2e18,
      desc: function Desc() {
        return (
          <>
            Energy radiated on the Earth&apos;s surface by the magnitude 9.1
            2004 Indian Ocean earthquake.
          </>
        );
      },
      more: [
        <>
          <a
            href={
              "https://earthquake.usgs.gov/earthquakes/eventpage/official20041226005853450_30/technical"
            }
            target={"_blank"}
            rel={"noreferrer noopener"}
          >
            Moment magnitude
          </a>
        </>,
        <>
          <a
            href={
              "https://www.usgs.gov/natural-hazards/earthquake-hazards/science/earthquake-magnitude-energy-release-and-shaking-intensity"
            }
            target={"_blank"}
            rel={"noreferrer noopener"}
          >
            Energy to moment relation
          </a>
        </>,
      ],
    },
    {
      siValue: () => 2e19,
      desc: function Desc() {
        return <>Electricity consumption in China as of 2016.</>;
      },
      more: [
        <>
          <a
            href={
              "https://www.cia.gov/the-world-factbook/field/electricity-consumption"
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
      siValue: () => 5.18e19,
      desc: function Desc() {
        return (
          <>
            Energy released in 1 day by an average hurricane in producing rain.
          </>
        );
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
      siValue: () => 550.6e18,
      desc: function Desc() {
        return <>Total world annual energy consumption in 2010.</>;
      },
      more: [
        <>
          <a
            href={
              "https://www.bp.com/content/dam/bp/business-sites/en/global/corporate/pdfs/energy-economics/statistical-review/bp-stats-review-2020-full-report.pdf"
            }
            target={"_blank"}
            rel={"noreferrer noopener"}
          >
            BP stat review
          </a>
        </>,
      ],
    },
    {
      siValue: () => 7.2e21,
      desc: function Desc() {
        return (
          <>
            Estimated energy contained in the world&apos;s natural gas reserves
            as of 2019.
          </>
        );
      },
      more: [
        <>
          <a
            href={
              "https://www.bp.com/content/dam/bp/business-sites/en/global/corporate/pdfs/energy-economics/statistical-review/bp-stats-review-2020-full-report.pdf"
            }
            target={"_blank"}
            rel={"noreferrer noopener"}
          >
            BP stat review
          </a>
        </>,
        <>
          198.8×10<sup>15</sup>&nbsp;m<sup>3</sup> × 36&nbsp;PJ/10<sup>12</sup>
          &nbsp;m<sup>3</sup>
        </>,
      ],
    },
    {
      siValue: () => 1.06e22,
      desc: function Desc() {
        return (
          <>
            Estimated energy contained in the world&apos;s petroleum reserves as
            of 2019.
          </>
        );
      },
      more: [
        <>
          <a
            href={
              "https://www.bp.com/content/dam/bp/business-sites/en/global/corporate/pdfs/energy-economics/statistical-review/bp-stats-review-2020-full-report.pdf"
            }
            target={"_blank"}
            rel={"noreferrer noopener"}
          >
            BP stat review
          </a>
        </>,
        <>
          1733.9×10<sup>9</sup>&nbsp;barrels × 6.119&nbsp;GJ/barrel
        </>,
      ],
    },
    {
      siValue: () => 1.498e22,
      desc: function Desc() {
        return (
          <>
            Total energy from the Sun that strikes the face of the Earth each
            day.
          </>
        );
      },
      more: [
        <>
          The Earth has a cross section of 1.274×10<sup>14</sup>&nbsp;m
          <sup>2</sup>
          and the solar constant is 1361&nbsp;W/m<sup>2</sup>.
        </>,
      ],
    },
    {
      siValue: () => 2.2e22,
      desc: function Desc() {
        return (
          <>
            Estimated energy contained in the world&apos;s coal reserves as of
            2019.
          </>
        );
      },
      more: [
        <>
          <a
            href={
              "https://www.bp.com/content/dam/bp/business-sites/en/global/corporate/pdfs/energy-economics/statistical-review/bp-stats-review-2020-full-report.pdf"
            }
            target={"_blank"}
            rel={"noreferrer noopener"}
          >
            BP stat review
          </a>
        </>,
        <>Hard coal: 749167&nbsp;Mton × 1&nbsp;EJ/40&nbsp;Mton</>,
        <>Lignite: 320469&nbsp;Mton × 1&nbsp;EJ/95&nbsp;Mton</>,
      ],
    },
    {
      siValue: () => 5e23,
      desc: function Desc() {
        return (
          <>
            Approximate energy released in the formation of the Chicxulub Crater
            in the Yucatán Peninsula.
          </>
        );
      },
      more: [
        <>
          <a
            href={
              "https://pubs.geoscienceworld.org/gsa/geology/article-abstract/26/4/331/206871/The-Cretaceous-Tertiary-boundary-cocktail"
            }
            target={"_blank"}
            rel={"noreferrer noopener"}
          >
            The Cretaceous-Tertiary boundary cocktail,
          </a>
          Bralower, Pauli, Leckie
        </>,
        <>
          The kinetic energy derived by the impact is estimated at 5×10
          <sup>30</sup>&nbsp;ergs.
        </>,
      ],
    },
    {
      siValue: () => 3.8e28,
      desc: function Desc() {
        return (
          <>
            Kinetic energy of the Moon in its orbit around the Earth (counting
            only its velocity relative to the Earth).
          </>
        );
      },
      more: [
        <>
          <a
            href={
              "https://nssdc.gsfc.nasa.gov/planetary/factsheet/moonfact.html"
            }
            target={"_blank"}
            rel={"noreferrer noopener"}
          >
            Moon fact sheet
          </a>
        </>,
        <>
          Ek = 1/2mv<sup>2</sup>, v = 1022&nbsp;m/s, m = 7.346×10<sup>22</sup>
          &nbsp;kg
        </>,
      ],
    },
    {
      siValue: () => 2.1e29,
      desc: function Desc() {
        return <>Rotational energy of the Earth.</>;
      },
      more: [
        <>
          <a
            href={
              "https://scienceworld.wolfram.com/physics/MomentofInertiaEarth.html"
            }
            target={"_blank"}
            rel={"noreferrer noopener"}
          >
            Moment of inertia
          </a>
        </>,
        <>
          <a
            href={
              "https://nssdc.gsfc.nasa.gov/planetary/factsheet/earthfact.html"
            }
            target={"_blank"}
            rel={"noreferrer noopener"}
          >
            Sidereal rotation period
          </a>
        </>,
        <>
          Ek = 1/2Iω<sup>2</sup>, I = 8.034×10<sup>37</sup>&nbsp;kg m
          <sup>2</sup>, ω = 7.29×10<sup>-5</sup>
          &nbsp;rad/s
        </>,
      ],
    },
    {
      siValue: () => 2e32,
      desc: function Desc() {
        return <>Gravitational binding energy of the Earth.</>;
      },
      more: [
        <>
          <a
            href={"http://typnet.net/Essays/EarthBind.htm"}
            target={"_blank"}
            rel={"noreferrer noopener"}
          >
            Earth&apos;s gravitational binding energy
          </a>
        </>,
      ],
    },
    {
      siValue: () => 2.7e33,
      desc: function Desc() {
        return <>Earth&apos;s kinetic energy in its orbit.</>;
      },
      more: [
        <>
          <a
            href={
              "https://nssdc.gsfc.nasa.gov/planetary/factsheet/earthfact.html"
            }
            target={"_blank"}
            rel={"noreferrer noopener"}
          >
            Earth fact sheet
          </a>
        </>,
        <>
          Ek = 1/2mv<sup>2</sup>, v = 30.29&nbsp;km/s, m = 5.9724×10
          <sup>24</sup>
          &nbsp;kg
        </>,
      ],
    },
    {
      siValue: () => 3.8e41,
      desc: function Desc() {
        return <>Gravitational binding energy of the Sun.</>;
      },
      more: [
        <>
          <a
            href={"http://typnet.net/Essays/EarthBind.htm"}
            target={"_blank"}
            rel={"noreferrer noopener"}
          >
            Earth&apos;s gravitational binding energy
          </a>
        </>,
        <>
          <a
            href={
              "https://nssdc.gsfc.nasa.gov/planetary/factsheet/sunfact.html"
            }
            target={"_blank"}
            rel={"noreferrer noopener"}
          >
            Sun fact sheet
          </a>
        </>,
        <>
          {" "}
          U = 3/5GM<sup>2</sup>/R
        </>,
      ],
    },
    {
      siValue: () => 1e44,
      desc: function Desc() {
        return (
          <>Typical estimated energy released in a supernova (1&nbsp;foe).</>
        );
      },
      more: [
        <>
          <a
            href={
              "https://permalink.lanl.gov/object/tr?what=info:lanl-repo/lareport/LA-UR-97-2534-14"
            }
            target={"_blank"}
            rel={"noreferrer noopener"}
          >
            Los Alamos Science, Number 25 1997
          </a>
        </>,
      ],
    },
    {
      siValue: () => 1.3e44,
      desc: function Desc() {
        return <>Approximate lifetime energy output of the Sun.</>;
      },
      more: [
        <>
          <a
            href={
              "http://curious.astro.cornell.edu/our-solar-system/51-our-solar-system/the-sun/birth-death-and-evolution-of-the-sun/167-how-do-you-calculate-the-lifetime-of-the-sun-advanced"
            }
            target={"_blank"}
            rel={"noreferrer noopener"}
          >
            How do you calculate the lifetime of the Sun? (Advanced)
          </a>
        </>,
      ],
    },
    {
      siValue: () => 5.4e47,
      desc: function Desc() {
        return (
          <>
            Mass-energy emitted as gravitational waves during the merger of two
            black holes, originally about 30 Solar masses each, as observed by
            LIGO (GW150914).
          </>
        );
      },
      more: [
        <>
          <a
            href={"https://arxiv.org/pdf/1602.03837.pdf"}
            target={"_blank"}
            rel={"noreferrer noopener"}
          >
            Observation of Gravitational Waves from a Binary Black Hole Merger,
            Abbott et al., PRL 116
          </a>
        </>,
      ],
    },
    {
      siValue: () => 1e59,
      desc: function Desc() {
        return (
          <>
            Total estimated mass-energy of our galaxy, the Milky Way, including
            dark matter and dark energy.
          </>
        );
      },
      more: [
        <>
          <a
            href={"https://arxiv.org/pdf/1912.02599.pdf"}
            target={"_blank"}
            rel={"noreferrer noopener"}
          >
            The mass of our Milky Way, Wang Han Cautun Li Ishigaki
          </a>
        </>,
      ],
    },
    {
      siValue: () => 1e62,
      desc: function Desc() {
        return (
          <>
            Total mass-energy of the Virgo Supercluster including dark matter,
            the Supercluster which contains the Milky Way.
          </>
        );
      },
    },
    {
      siValue: () => 4e69,
      desc: function Desc() {
        return <>Estimated total mass-energy of the observable universe.</>;
      },

      more: [
        <>
          <a
            href={"https://imagine.gsfc.nasa.gov/ask_astro/cosmology.html"}
            target={"_blank"}
            rel={"noreferrer noopener"}
          >
            How much energy was released in the Big Bang?
          </a>
        </>,
      ],
    },
  ],
};
