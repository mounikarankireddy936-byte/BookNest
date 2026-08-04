import React, { useState } from "react";
import Nav from "./components/Nav";
import AllRoutes from "./AllRoutes";

const App = () => {

  const [search, setSearch] = useState("");

  return (
    <>
      <Nav search={search} setSearch={setSearch} />
      <AllRoutes search={search} />
    </>
  );
};

export default App;