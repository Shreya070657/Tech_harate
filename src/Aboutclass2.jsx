import React, { useEffect } from "react";
import About1 from "./components/about/About1";
import CommunityEco from "./components/about/CommunityEco";
import OpportunitySection from "./components/about/OpportunitySection";
import WhoCanJoin from "./components/about/WhoCanJoin";
import AnchorSection from "./components/about/AnchorSection";
import MissionSection from "./components/about/MissionSection";
import Navbar from "./components/HeroPage/Navbar";
import Footer from "./components/HeroPage/Footer";

function Aboutclass2() {
  useEffect(() => { window.scrollTo(0, 0); }, []);
  return (
    <>
      <Navbar />
      <About1 />
      <MissionSection />
      <WhoCanJoin />
      <CommunityEco />
      <AnchorSection />
      <Footer />
    </>
  );
}
export default Aboutclass2;
