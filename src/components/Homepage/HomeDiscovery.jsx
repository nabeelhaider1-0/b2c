import { GLOBAl } from "../../config/constants";

const HomeDiscovery = () => {
  return (
    <>
      <div className="homePageDiscovery">
        <h5>Discover your new favorite stay</h5>
        <p>
          Explore your ideal stay on{" "}
          <span className="homePageDiscoveryOrange">Escapra</span>
        </p>

        <div className="homePageDiscoveryRow row">
          <div className="homePageDiscoveryCol col-md-3">
            <img src={GLOBAl.Hotel} alt="Hotel" />
            <div className="homePageDiscoveryPicsDescription">
              <h5>Hotel</h5>
              <p>Range of amenities and services.</p>
            </div>
          </div>
          <div className="homePageDiscoveryCol col-md-3">
            <img src={GLOBAl.Resort} alt="Resort" />
            <div className="homePageDiscoveryPicsDescription">
              <h5>Resort</h5>
              <p>Pools, spas, and recreational activities.</p>
            </div>
          </div>
          <div className="homePageDiscoveryCol col-md-3">
            <img src={GLOBAl.VacationRental} alt="VacationalRental" />
            <div className="homePageDiscoveryPicsDescription">
              <h5>Vacation Rental</h5>
              <p>More space and privacy than hotels.</p>
            </div>
          </div>
          <div className="homePageDiscoveryCol col-md-3">
            <img src={GLOBAl.Cabin} alt="Cabin" />
            <div className="homePageDiscoveryPicsDescription">
              <h5>Cabin</h5>
              <p>Natural settings, offering a cozy retreat.</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default HomeDiscovery;
