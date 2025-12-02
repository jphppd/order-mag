import { combineReducers, configureStore } from "@reduxjs/toolkit";

export const actionTypes = {
  SELECT_QTY: "SELECT_QTY",
  SELECT_UNIT: "SELECT_UNIT",
  HANDLE_QTY_DRAWER: "HANDLER_QTY_DRAWER",
  HANDLE_UNIT_DRAWER: "HANDLER_UNIT_DRAWER",
  HANDLE_VALUES_DRAWER: "HANDLE_VALUES_DRAWER",
  SET_TIME: "SET_TIME",
  SET_AMOUNT: "SET_AMOUNT",
  SET_MASS: "SET_MASS",
  SET_TEMPERATURE: "SET_TEMPERATURE",
  SET_SURFACE: "SET_SURFACE",
  SET_VOLUME: "SET_VOLUME",
};

const quantity = (
  state = {
    drawerOpened: false,
    selected: "energy",
  },
  action
) => {
  switch (action.type) {
    case actionTypes.SELECT_QTY: {
      return {
        ...state,
        selected: action.payload,
      };
    }

    case actionTypes.HANDLE_QTY_DRAWER: {
      return { ...state, drawerOpened: action.payload };
    }

    default:
      return state;
  }
};

const unit = (
  state = {
    drawerOpened: false,
    unit: null,
  },
  action
) => {
  switch (action.type) {
    case actionTypes.SELECT_UNIT: {
      return {
        ...state,
        unit: action.payload,
      };
    }

    case actionTypes.HANDLE_UNIT_DRAWER: {
      return { ...state, drawerOpened: action.payload };
    }

    default:
      return state;
  }
};

const values = (
  state = {
    drawerOpened: false,
    time: 1,
    mass: 1,
    amount: 1,
    temperature: 1,
    surface: 1,
    volume: 1,
  },
  action
) => {
  switch (action.type) {
    case actionTypes.HANDLE_VALUES_DRAWER:
      return { ...state, drawerOpened: action.payload };
    case actionTypes.SET_TIME:
      return { ...state, time: action.payload };
    case actionTypes.SET_AMOUNT:
      return { ...state, amount: action.payload };
    case actionTypes.SET_MASS:
      return { ...state, mass: action.payload };
    case actionTypes.SET_TEMPERATURE:
      return { ...state, temperature: action.payload };
    case actionTypes.SET_SURFACE:
      return { ...state, surface: action.payload };
    case actionTypes.SET_VOLUME:
      return { ...state, volume: action.payload };
    default:
      return state;
  }
};

export const store = configureStore({
  reducer: combineReducers({ quantity, unit, values }),
});
