import React from "react";
import { useSelector } from "react-redux";

import data from "./data";
import AppBar from "@material-ui/core/AppBar";
import Toolbar from "@material-ui/core/Toolbar";

import Typography from "@material-ui/core/Typography";

import { makeStyles } from "@material-ui/core/styles";
import Slide from "@material-ui/core/Slide";
import useScrollTrigger from "@material-ui/core/useScrollTrigger";
import { Quantity, Unit } from "./drawers";

const useStyles = makeStyles((theme) => ({
  title: {
    flexGrow: 1,
  },
}));

const formatDimension = (dimensions) => (
  <>
    {["T", "L", "M", "I", "Θ", "N", "J"].map((symbol, index) => {
      const power = dimensions[symbol];
      if (power !== 0) {
        return (
          <span key={index}>
            {symbol}
            <sup>{power}</sup>
          </span>
        );
      }
      return <span key={index} />;
    })}
  </>
);

export const TitleBar = () => {
  const selectedQtyKey = useSelector((state) => state.quantity.selected);
  const classes = useStyles();
  const selectedQty = data[selectedQtyKey];

  const title = selectedQty ? (
    <>
      {selectedQty.title} ({formatDimension(selectedQty.dimension)})
    </>
  ) : (
    <>Order of magnitudes</>
  );

  const hasUnit =
    selectedQty === undefined
      ? false
      : Object.values(selectedQty.unit.other).length > 1;

  const trigger = useScrollTrigger();
  return (
    <Slide appear={false} direction="down" in={!trigger}>
      <AppBar>
        <Toolbar>
          <Quantity />

          <Typography
            component="h1"
            variant="h6"
            color="inherit"
            noWrap
            className={classes.title}
          >
            {title}
          </Typography>
          <Unit hasUnit={hasUnit} />
        </Toolbar>
      </AppBar>
    </Slide>
  );
};
