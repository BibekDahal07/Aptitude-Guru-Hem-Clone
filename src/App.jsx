import { Head } from "./front/head";
import { VisMon } from "./mid/vismon";
import { CapSoule } from "./capsoule/cap";
import React from "react";
import { Practice } from "./test/practice";
import { TrustedBy } from "./trustedby/trusted-by";
import  ContactUs  from "./get-in-touch/contact-us";
import { OurPromiseComponent } from "./our-promise/our-promise-component";
import { Course } from "./our-courses/course";

function App() {
  return (
    <div>
      {/* <Head />
      <VisMon />
      <CapSoule />
      <TrustedBy />
      <OurPromiseComponent />
      <ContactUs /> */}

      <Course/>
      




      {/* <Practice /> */}
    </div>
  );
}

export default App;
