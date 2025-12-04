import { Head } from "./front/head";
import { VisMon } from "./mid/vismon";
import { CapSoule } from "./capsoule/cap";
import React from "react";
import { Practice } from "./test/practice";
import { TrustedBy } from "./trustedby/trusted-by";
import  ContactUs  from "./get-in-touch/contact-us";
import { OurPromiseComponent } from "./our-promise/our-promise-component";

function App() {
  return (
    <div>
      <Head />
      <VisMon />
      <CapSoule />
      <TrustedBy />
      <ContactUs />
      <OurPromiseComponent />




      {/* <Practice /> */}
    </div>
  );
}

export default App;
