import React from "react";
import "./UmrahStaticIternerary.css";
import { HOTELS } from "../../../../config/constants";

const UmrahStaticIternerary = () => {
  const itinerary = [
    {
      day: "Day 1: Departure & Arrival",
      steps: [
        "Depart from Riyadh (RUH) to Cairo (CAI)",
        "Arrival at Cairo International Airport",
        "Airport transfer to hotel",
        "Check-in and rest",
      ],
    },
    {
      day: "Day 1: Departure & Arrival",
      steps: [
        "Depart from Riyadh (RUH) to Cairo (CAI)",
        "Arrival at Cairo International Airport",
        "Airport transfer to hotel",
        "Check-in and rest",
      ],
    },
    {
      day: "Day 1: Departure & Arrival",
      steps: [
        "Depart from Riyadh (RUH) to Cairo (CAI)",
        "Arrival at Cairo International Airport",
        "Airport transfer to hotel",
        "Check-in and rest",
      ],
    },
    {
      day: "Day 1: Departure & Arrival",
      steps: [
        "Depart from Riyadh (RUH) to Cairo (CAI)",
        "Arrival at Cairo International Airport",
        "Airport transfer to hotel",
        "Check-in and rest",
      ],
    },
    {
      day: "Day 1: Departure & Arrival",
      steps: [
        "Depart from Riyadh (RUH) to Cairo (CAI)",
        "Arrival at Cairo International Airport",
        "Airport transfer to hotel",
        "Check-in and rest",
      ],
    },
  ];

  return (
    <div className="umrahStaticPackagesIternerary">
      <h2 className="umrahStaticPackagesIterneraryTitle">Itinerary</h2>

      {itinerary.map((item, index) => (
        <div key={index} className="umrahStaticPackagesIterneraryDayMain">
          <h3 className="umrahStaticPackagesIterneraryDayMainTitle">
            {item.day}
          </h3>
          <div className="umrahStaticPackagesIterneraryStepsRow">
            {item.steps.map((step, i) => (
              <div key={i} className="umrahStaticPackagesIterneraryStep">
                <img
                  src={HOTELS.GREENTICK}
                  alt="tick"
                  className="umrahStaticPackagesIterneraryTickIcon"
                />
                <span className="umrahStaticPackagesIterneraryTickIconText">
                  {step}
                </span>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default UmrahStaticIternerary;
