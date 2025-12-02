import React from "react";
import { createTheme, ThemeProvider } from "@material-ui/core/styles";
import Container from "@material-ui/core/Container";
import Toolbar from "@material-ui/core/Toolbar";
import blue from "@material-ui/core/colors/blue";
import { TitleBar } from "./Title";
import "./App.css";
import QuantityDataList from "./qtDataList";

const theme = createTheme({
  palette: {
    primary: {
      main: blue[700],
    },
  },
});

const App = () => {
  return (
    <ThemeProvider theme={theme}>
      <div className="App">
        <TitleBar />
        <Toolbar />
        <main>
          <Container maxWidth="lg">
            <QuantityDataList />
          </Container>
        </main>
      </div>
    </ThemeProvider>
  );
};

export default App;
