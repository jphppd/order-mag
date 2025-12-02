import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { actionTypes } from "../store";
import data from "../data";
import Drawer from "@material-ui/core/Drawer";
import { List, ListItem, ListItemText } from "@material-ui/core";

import Button from "@material-ui/core/Button";
import MenuIcon from "@material-ui/icons/Menu";

export const UnitDrawer = ({ item }) => {
  const drawerOpened = useSelector((state) => state.unit.drawerOpened);
  const quantitySelected = useSelector((state) => state.quantity.selected);
  const dispatch = useDispatch();

  if (quantitySelected === null) {
    return <></>;
  }

  const closeDrawer = () =>
    dispatch({ type: actionTypes.HANDLE_UNIT_DRAWER, payload: false });

  const selectAndCloseDrawer = (event, unit) => {
    dispatch({
      type: actionTypes.SELECT_UNIT,
      payload: unit,
    });
    closeDrawer();
  };

  return (
    <Drawer open={drawerOpened} onClose={closeDrawer} anchor={"right"}>
      <List>
        {Object.entries(data[quantitySelected].unit.other).map(
          ([key, unit], index) => {
            return (
              <ListItem key={`unit-${index}`} button>
                <ListItemText
                  key={`unit-text-${index}`}
                  onClick={(event) => selectAndCloseDrawer(event, key)}
                >
                  {unit.symbol}
                </ListItemText>
              </ListItem>
            );
          }
        )}
      </List>
    </Drawer>
  );
};

const Unit = ({ hasUnit }) => {
  const dispatch = useDispatch();
  const openDrawer = () =>
    dispatch({ type: actionTypes.HANDLE_UNIT_DRAWER, payload: true });

  return (
    <>
      <Button
        edge="start"
        color="inherit"
        aria-label="open drawer"
        size="small"
        endIcon={<MenuIcon />}
        onClick={openDrawer}
        disabled={!hasUnit}
      >
        Unit
      </Button>
      <UnitDrawer />
    </>
  );
};

export default Unit;
