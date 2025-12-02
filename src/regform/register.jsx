import React from "react";
import { Regstyle } from "./redstyle";

const RegForm = () => {
  return (
    <Regstyle>
      <form>
        <h1>Registration Form</h1>

        <label htmlFor="name">Name</label>
        <input type="text" id="name" minLength={4} maxLength={50} required />

        <label htmlFor="email">Email</label>
        <input type="email" id="email" required />

        <label htmlFor="password">Password</label>
        <input type="password" id="password" minLength={8} required />

        <button type="submit">Submit</button>
      </form>
    </Regstyle>
  );
};

export default RegForm;
