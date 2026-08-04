import React, { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import AddressContext from "../context/AddressContext";
import "../styles/address.css";

const Address = () => {

  const navigate = useNavigate();
  const { setAddress } = useContext(AddressContext);

  const [form, setForm] = useState({
    fullName: "",
    mobile: "",
    house: "",
    street: "",
    city: "",
    state: "",
    pincode: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    setAddress(form);

    alert("Address Saved Successfully!");

    navigate("/cart");
  };

  return (
    <div className="address-container">

      <h1>Delivery Address</h1>

      <form className="address-form" onSubmit={handleSubmit}>

        <input
          type="text"
          name="fullName"
          placeholder="Full Name"
          value={form.fullName}
          onChange={handleChange}
        />

        <input
          type="tel"
          name="mobile"
          placeholder="Mobile Number"
          value={form.mobile}
          onChange={handleChange}
        />

        <input
          type="text"
          name="house"
          placeholder="House No / Flat No"
          value={form.house}
          onChange={handleChange}
        />

        <input
          type="text"
          name="street"
          placeholder="Street / Area"
          value={form.street}
          onChange={handleChange}
        />

        <input
          type="text"
          name="city"
          placeholder="City"
          value={form.city}
          onChange={handleChange}
        />

        <input
          type="text"
          name="state"
          placeholder="State"
          value={form.state}
          onChange={handleChange}
        />

        <input
          type="text"
          name="pincode"
          placeholder="Pincode"
          value={form.pincode}
          onChange={handleChange}
        />

        <button type="submit">
          Save Address
        </button>

      </form>

    </div>
  );
};

export default Address;