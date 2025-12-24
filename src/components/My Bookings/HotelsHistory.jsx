import { Link } from "react-router-dom";
import { GLOBAl } from "../../config/constants";

const HotelsHistory = () => {
  return (
    <>
      <div className="insurancePageHead">
        <img src={GLOBAl.hotelsBookingHistory} alt="comingSoon" />
        <h4>No Hotel Bookings Yet</h4>
        <p>
          Looks like you haven’t booked anything yet — why not find your next
          destination?
        </p>
        <Link to="/">
          <button
            type="button"
            data-bs-toggle="modal"
            data-bs-target="#exampleModal"
          >
            Book Now
          </button>
        </Link>
      </div>
    </>
  );
};

export default HotelsHistory;
