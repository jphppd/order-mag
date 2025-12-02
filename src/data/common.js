import React from "react";
import { makeStyles } from "@material-ui/core/styles";
import Typography from "@material-ui/core/Typography";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogContentText,
} from "@material-ui/core";
import Box from "@material-ui/core/Box";
import Button from "@material-ui/core/Button";
import Paper from "@material-ui/core/Paper";

import { useSelector } from "react-redux";
import data from "./index";

const constants = {
  elementaryCharge: 1.602176634e-19,
  boltzmannConstant: 1.380648e-23,
  avogadroConstant: 6.02214076e23,
  lightSpeed: 299792458,
};

const valueFmt = (value, symbol) => {
  const log10 = Math.log10(value);

  const roundMantissa = (mantissa) => {
    if (Math.abs(mantissa - Math.round(mantissa)) <= 1e-6) {
      return mantissa.toFixed(0);
    } else if (Math.abs(10 * mantissa - Math.round(10 * mantissa)) <= 1e-6) {
      return mantissa.toFixed(1);
    } else {
      return mantissa.toFixed(1);
    }
  };

  if (log10 < -9 || log10 >= 15) {
    const exponent = Math.floor(log10);
    const mantissa = roundMantissa(value / Math.pow(10, exponent));

    return mantissa === "1" ? (
      <>
        10
        <sup>{exponent}</sup> {symbol}
      </>
    ) : (
      <>
        {mantissa}×10
        <sup>{exponent}</sup> {symbol}
      </>
    );
  } else {
    const exponent = 3 * Math.floor(log10 / 3);
    let prefix = "";
    switch (exponent) {
      case -9:
        prefix = "n";
        break;
      case -6:
        prefix = "µ";
        break;
      case -3:
        prefix = "m";
        break;
      case 0:
        prefix = "";
        break;
      case 3:
        prefix = "k";
        break;
      case 6:
        prefix = "M";
        break;
      case 9:
        prefix = "G";
        break;
      case 12:
        prefix = "T";
        break;
      default:
        console.error(`Bad formatting for exponent ${exponent}`);
    }

    const mantissa = roundMantissa(value / Math.pow(10, exponent));

    return mantissa === "1" ? (
      <>
        1 {prefix}
        {symbol}
      </>
    ) : (
      <>
        {mantissa} {prefix}
        {symbol}
      </>
    );
  }
};

const NumericalValue = ({ siValue, values }) => {
  const quantitySelected = useSelector((state) => state.quantity.selected);
  const unitSelected = useSelector((state) => state.unit.unit);
  const valuesSelected = useSelector((state) => state.values);

  const unit =
    unitSelected === null
      ? data[quantitySelected].unit.main
      : data[quantitySelected].unit.other[unitSelected];

  const value = siValue(valuesSelected);
  return valueFmt(value / unit.value, unit.symbol);
};

const useStyles = makeStyles((theme) => ({
  box: {
    padding: "5px",
    textTransform: "none",
  },
}));

const QtListItem = ({ siValue, numVals, desc, more }) => {
  const [open, setOpen] = React.useState(false);
  const selectedValues = useSelector((state) => state.values);
  const handleDialogOpen = () => {
    setOpen(true);
  };

  const handleDialogClose = (value) => {
    setOpen(false);
  };

  const hasMore = more !== undefined && more.length !== 0;
  const classes = useStyles();
  return (
    <Box className={classes.box}>
      {hasMore && (
        <Dialog open={open} onClose={handleDialogClose}>
          <DialogTitle>More...</DialogTitle>
          <DialogContent>
            {more.map((elt, index) => (
              <DialogContentText key={index}>{elt}</DialogContentText>
            ))}
          </DialogContent>
        </Dialog>
      )}
      <Paper elevation={4}>
        <Button
          onClick={handleDialogOpen}
          disabled={!hasMore}
          className={classes.box}
        >
          <Typography variant="h6" component="h1" color={"textPrimary"}>
            {numVals}
          </Typography>
        </Button>
        <Typography>{desc(selectedValues)}</Typography>
      </Paper>
    </Box>
  );
};

export { constants, valueFmt, QtListItem, NumericalValue };
