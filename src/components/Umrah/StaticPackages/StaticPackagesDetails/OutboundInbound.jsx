import React from "react";
import "./OutboundInbound.css";
import { FLIGHTS } from "../../../../config/constants";

const OutboundInbound = () => {
  return (
    <div className="umrahStaticOutboundInboundWrapper">
      {/* Outbound */}
      <h3 className="umrahStaticOutboundInboundHeading">Outbound</h3>

      <div className="umrahStaticOutboundInboundRouteMain">
        <div className="umrahStaticOutboundInboundFlightLogo">
          <img src="/qr.png" alt="qr" />
          <p>Flight Number</p>
          <h6>PK9753</h6>
        </div>
        <div className="umrahStaticOutboundInboundTimeDateD">
          <h1>
            RUH <span>16:25</span>
          </h1>
          <p>Wed, Jan 24, 2025</p>
          <p>King Khaled Intl (RUH) Terminal:1</p>
        </div>
        <div className="umrahStaticOutboundInboundTimeLine">
          <div className="umrahStaticOutboundInboundDuration">2h 10m</div>
          <div className="umrahStaticOutboundInboundDurationTimeLine">
            <img src={FLIGHTS.destinationFlightPoints} alt="destinationPoint" />
            <div className="umrahStaticOutboundInboundDurationLine"></div>
            <img src={FLIGHTS.destinationFlightPoints} alt="arrivalPoint" />
          </div>
          <div className="umrahStaticOutboundInboundFlightType">Direct</div>
        </div>
        <div className="umrahStaticOutboundInboundTimeDateA">
          <h1>
            CAI <span>16:25</span>
          </h1>
          <p>Wed, Jan 24, 2025</p>
          <p>Cairo Intl Arpt Terminal:M</p>
        </div>
        <div className="umrahStaticOutboundInboundTravelClass">
          <p>Class of travel</p>
          <h6>Economy</h6>
          <p>Aircraft Type</p>
          <h6>AB320</h6>
        </div>
      </div>
      {/* Inbound */}

      <h3 className="umrahStaticOutboundInboundHeading">Inbound</h3>

      <div className="umrahStaticOutboundInboundRouteMain">
        <div className="umrahStaticOutboundInboundFlightLogo">
          <img src="/qr.png" alt="qr" />
          <p>Flight Number</p>
          <h6>PK9753</h6>
        </div>
        <div className="umrahStaticOutboundInboundTimeDateD">
          <h1>
            RUH <span>16:25</span>
          </h1>
          <p>Wed, Jan 24, 2025</p>
          <p>King Khaled Intl (RUH) Terminal:1</p>
        </div>
        <div className="umrahStaticOutboundInboundTimeLine">
          <div className="umrahStaticOutboundInboundDuration">2h 10m</div>
          <div className="umrahStaticOutboundInboundDurationTimeLine">
            <img src={FLIGHTS.destinationFlightPoints} alt="destinationPoint" />
            <div className="umrahStaticOutboundInboundDurationLine"></div>
            <img src={FLIGHTS.destinationFlightPoints} alt="arrivalPoint" />
          </div>
          <div className="umrahStaticOutboundInboundFlightType">Direct</div>
        </div>
        <div className="umrahStaticOutboundInboundTimeDateA">
          <h1>
            CAI <span>16:25</span>
          </h1>
          <p>Wed, Jan 24, 2025</p>
          <p>Cairo Intl Arpt Terminal:M</p>
        </div>
        <div className="umrahStaticOutboundInboundTravelClass">
          <p>Class of travel</p>
          <h6>Economy</h6>
          <p>Aircraft Type</p>
          <h6>AB320</h6>
        </div>
      </div>
    </div>
  );
};

export default OutboundInbound;
