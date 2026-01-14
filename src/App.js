import logo from "./logo.svg";
import "./App.css";
import ComponentA from "./components/ComponentA";
import ComponentB from "./components/ComponentB";
import ComponentC from "./components/ComponentC";
import React from "react";

export const UserContext = React.createContext();
export const EmailContext = React.createContext();

function App() {
  return (
    <div>
      <UserContext.Provider value="Sanjay M">
        <EmailContext.Provider value="sanjay@gmail.com">
          <ComponentA />
          <ComponentB />
          <ComponentC />
        </EmailContext.Provider>
      </UserContext.Provider>
    </div>
  );
}

export default App;
