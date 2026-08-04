import React from "react";
import { Routes, Route } from "react-router-dom";

import Address from "./pages/Address";
import Payment from "./pages/Payment";
import OrderSuccess from "./pages/OrderSuccess";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import History from "./pages/History";
import Comics from "./pages/Comics";
import Poetry from "./pages/Poetry";
import Biography from "./pages/Biography";
import Cart from "./pages/Cart";

const AllRoutes = ({ search }) => {
  return (
    <Routes>

      <Route path="/" element={<Login />} />
      <Route path="/reg" element={<Register />} />

      <Route path="/home" element={<Home search={search} />} />
      <Route path="/history" element={<History search={search} />} />
      <Route path="/comics" element={<Comics search={search} />} />
      <Route path="/poetry" element={<Poetry search={search} />} />
      <Route path="/bio" element={<Biography search={search} />} />

      <Route path="/cart" element={<Cart />} />
      <Route path="/address" element={<Address />} />
      <Route path="/payment" element={<Payment />} />
      <Route path="/success" element={<OrderSuccess />} />

    </Routes>
  );
};

export default AllRoutes;