import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { actionTypes } from "../store";
import data from "../data";
import Drawer from "@material-ui/core/Drawer";
import { List, ListItem, ListItemText } from "@material-ui/core";
import Button from "@material-ui/core/Button";
import MenuIcon from "@material-ui/icons/Menu";

export const QuantityDrawer = ({ item }) => {
  const dispatch = useDispatch();
  const drawerOpened = useSelector((state) => state.quantity.drawerOpened);

  const closeDrawer = () =>
    dispatch({ type: actionTypes.HANDLE_QTY_DRAWER, payload: false });

  const selectAndCloseDrawer = (event, value) => {
    dispatch({
      type: actionTypes.SELECT_QTY,
      payload: value,
    });
    dispatch({
      type: actionTypes.SELECT_UNIT,
      payload: null,
    });
    closeDrawer();
  };

  const physQuants = Object.entries(data).map((entry) => {
    const [id, { title }] = entry;
    return { id, title };
  });

  return (
    <Drawer open={drawerOpened} onClose={closeDrawer}>
      <List>
        {physQuants.map((physQuant, index) => {
          return (
            <ListItem key={`qty-${index}`} button>
              <ListItemText
                key={`qty-text-${index}`}
                value={physQuant.id}
                onClick={(event) => selectAndCloseDrawer(event, physQuant.id)}
                primary={physQuant.title}
              />
            </ListItem>
          );
        })}
      </List>
    </Drawer>
  );
};

const Quantity = () => {
  const dispatch = useDispatch();
  const openDrawer = () =>
    dispatch({ type: actionTypes.HANDLE_QTY_DRAWER, payload: true });

  return (
    <>
      <Button
        edge="start"
        color="inherit"
        aria-label="open drawer"
        size="small"
        startIcon={<MenuIcon />}
        onClick={openDrawer}
      >
        Quantity
      </Button>
      <QuantityDrawer />
    </>
  );
};

export default Quantity;
