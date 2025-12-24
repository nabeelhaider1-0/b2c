/* eslint-disable react/no-unescaped-entities */

import { useLayoutEffect, useState } from "react";
import "./MyBookingsMain.css";
import Navbar from "../navbar/Navbar";
import Footer from "../footer/Footer";
import MyBookingsTabs from "../Products/TabsComponent";
import { GLOBAl } from "../../config/constants";
import BookingsSearchFilters from "./BookingsSearchFilters";

const MyBookingsMain = () => {
  useLayoutEffect(() => {
    const aboutBgElements = document.getElementsByClassName(
      "MyBookingsMain-page"
    );
    if (aboutBgElements.length > 0) {
      // Access the first element
      const aboutBgElement = aboutBgElements[0];
      aboutBgElement.scrollIntoView({ behavior: "instant" });
    }
  }, []);
  const [activeTab, setActiveTab] = useState("Hotels");

  const handleTabChange = (tab) => {
    setActiveTab(tab);
  };
  return (
    <>
      <main className="MyBookingsMain-page">
        <section className="MyBookingsMainPage">
          <header className="headernav">
            <Navbar />
          </header>
          <div className="MyBookingsMainPageMain">
            <img
              src={GLOBAl.myBookingsSignOutBGTopLeft}
              className="MyBookingsMainBGTopLeft"
              alt="isuranceBGTopLeft"
            />
            <img
              src={GLOBAl.myBookingsMainBGBottomRight}
              className="MyBookingsMainBGBottomRight"
              alt="isuranceBGBottomRight"
            />
            <div className="myBookingsparentTabs">
              <div className="myBookingsparentTabsHeader">
                <div
                  className={`myBookingsparentTab ${
                    activeTab === "Hotels" ? "active" : ""
                  }`}
                  onClick={() => handleTabChange("Hotels")}
                >
                  Hotels
                  <span
                    className="homePageTabImg"
                    role="img"
                    aria-label="Hotels"
                  >
                    <img src={GLOBAl.hotelTabIcon} alt="Hotels" />
                  </span>
                </div>
                <div
                  className={`myBookingsparentTab ${
                    activeTab === "Flights" ? "active" : ""
                  }`}
                  onClick={() => handleTabChange("Flights")}
                >
                  Flights
                  <span
                    className="homePageTabImg"
                    role="img"
                    aria-label="Flights"
                  >
                    <img src={GLOBAl.flightTabIcon} alt="Flights" />
                  </span>
                </div>
                <div
                  className={`myBookingsparentTab ${
                    activeTab === "Umrah" ? "active" : ""
                  }`}
                  onClick={() => handleTabChange("Umrah")}
                >
                  Umrah
                  <span
                    className="homePageTabImg"
                    role="img"
                    aria-label="Umrah"
                  >
                    <img src={GLOBAl.UmrahTabIcon} alt="Umrah" />
                  </span>
                </div>
              </div>
            </div>

            <BookingsSearchFilters />
            <div className="myBookingsDetailsTabs">
              <div className="myBookingsDetailsTab">
                <MyBookingsTabs activeTab={activeTab} />
              </div>
            </div>
          </div>
        </section>
        <div className="footerPart">
          <Footer />
        </div>
      </main>
    </>
  );
};

export default MyBookingsMain;
