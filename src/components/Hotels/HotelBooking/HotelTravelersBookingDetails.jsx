/* eslint-disable react/prop-types */
import countriesData from "../../../assets/Places/Countries.json";
import { HOTELS } from "../../../config/constants";
import { format } from "date-fns"; // Add this import at the top
import { useNavigate } from "react-router-dom";
const HotelTravelersBookingDetails = ({
  Select,
  titleOptions,
  formData,
  handleInputChange,
  hotelTravelers,
  selectedHotelData,
  invalidFields,
  passengersInputsRef2,
  // errorMessages,
}) => {
  const nationalities = countriesData.map((country) => ({
    value: country.code.toLowerCase(),
    label: country.name,
  }));

  const navigate = useNavigate();
  // console.log(selectedHotelData, "selectedHotelData IS");

  return (
    <>
      <div className="hotelBookingDetailsSectionContainerRight2">
        <div className="hotelBookingDetailsHeading hotelBookingDetailsHeadinger">
          <h5>Booking Details</h5>
          {selectedHotelData?.hotelinfo?.searchedRoomDetails?.non_refundable ===
            "false" && (
            <div className="hotelDetailAvailableLabel1 refundable">
              Refundable
            </div>
          )}
        </div>
        <div className="hotelBookingDetailsBorder"></div>
        <div className="hotelCheckInOutMain">
          <div className="hotelCheckInOutDetails">
            <h6>Check In</h6>
            <h3>
              {selectedHotelData?.hotelinfo?.searchHotelDetails?.checkIn
                ? format(
                    new Date(
                      selectedHotelData.hotelinfo.searchHotelDetails.checkIn
                    ),
                    "EEE, MMM d, yyyy"
                  )
                : "Not available"}
            </h3>
            <h4>
              From{" "}
              {selectedHotelData?.hotelinfo?.searchedRoomDetails?.rules
                ?.ratePolicy?.checkinTime || "2:00 PM"}
            </h4>
          </div>
          <div className="hotelCheckInOutDetails">
            <h6>Check Out</h6>
            <h3>
              {selectedHotelData?.hotelinfo?.searchHotelDetails?.checkOut
                ? format(
                    new Date(
                      selectedHotelData.hotelinfo.searchHotelDetails.checkOut
                    ),
                    "EEE, MMM d, yyyy"
                  )
                : "Not available"}
            </h3>
            <h4>
              Until{" "}
              {selectedHotelData?.hotelinfo?.searchedRoomDetails?.rules
                ?.ratePolicy?.checkoutTime || "12:00 PM"}
            </h4>
          </div>
        </div>
        <div className="hotelTotalStayLength">
          <h6>Total length of stay:</h6>
          <h4>
            {selectedHotelData?.hotelinfo?.searchedRoomDetails?.rules?.nights ||
              1}{" "}
            {selectedHotelData?.hotelinfo?.searchedRoomDetails?.rules
              ?.nights === 1
              ? "Night"
              : "Nights"}
          </h4>
        </div>
        <div className="hotelBookingDetailsBorder"></div>
        <div className="hotelYourSelections">
          <p>You Selected</p>
          <div
            className="changeHotelSelectionButton"
            onClick={() => navigate(-1)}
          >
            Change Room
          </div>
        </div>
        <div className="hotelYourSelectionsBreakdown">
          {selectedHotelData?.hotelinfo?.searchedRoomDetails?.rooms.map(
            (room, index) => (
              <div key={index}>
                <p>{room.room_type}</p>
                <p>{room.description}</p>
                <p>
                  {room.no_of_adults} x{" "}
                  {room.no_of_adults === 1 ? "Adult" : "Adults"}
                  {room.no_of_children > 0 &&
                    `, ${room.no_of_children} x ${
                      room.no_of_children === 1 ? "Child" : "Children"
                    }`}
                </p>
              </div>
            )
          )}
          <div className="roomBoardingCheckOutDetails">
            <h4>Boarding Details</h4>
            {selectedHotelData?.hotelinfo?.searchedRoomDetails
              ?.boarding_details &&
            Array.isArray(
              selectedHotelData.hotelinfo.searchedRoomDetails.boarding_details
            ) &&
            selectedHotelData.hotelinfo.searchedRoomDetails.boarding_details
              .length > 0 ? (
              <ul>
                {selectedHotelData.hotelinfo.searchedRoomDetails.boarding_details.map(
                  (detail, index) => (
                    <li key={index}>{detail}</li>
                  )
                )}
              </ul>
            ) : (
              <p>No boarding details available.</p>
            )}
          </div>
          <div className="roomBoardingCheckOutDetails">
            <h4>Policies</h4>
            {selectedHotelData?.hotelinfo?.searchedRoomDetails?.rules
              ?.cancellation_rules ? (
              <>
                <p>
                  <strong>Status:</strong>{" "}
                  {selectedHotelData.hotelinfo.searchedRoomDetails.rules
                    .cancellation_rules.statusText || "N/A"}
                </p>
                <p>
                  <strong>No Show Fee :</strong>{" "}
                  {selectedHotelData.hotelinfo.searchedRoomDetails.rules
                    .cancellation_rules?.noShowFee?.text || "N/A"}
                </p>
                <p>
                  <strong>Price Per Night:</strong>{" "}
                  {selectedHotelData.hotelinfo.searchedRoomDetails.rules
                    .cancellation_rules.pricePerNight || "N/A"}
                </p>
                {/* <p>
                  <strong>Under Cancellation:</strong>{" "}
                  {selectedHotelData.hotelinfo.searchedRoomDetails.rules
                    .cancellation_rules.underCancellation
                    ? "Yes"
                    : "No"}
                </p> */}
                <p>
                  <strong>Amount Type:</strong>{" "}
                  {selectedHotelData.hotelinfo.searchedRoomDetails.rules.cancellation_rules?.amount_type
                    .charAt(0)
                    .toUpperCase() +
                    selectedHotelData.hotelinfo.searchedRoomDetails.rules.cancellation_rules?.amount_type
                      .slice(1)
                      .toLowerCase() || "N/A"}
                </p>
                <p>
                  <strong>No Cancellation Fee Message:</strong>{" "}
                  {selectedHotelData.hotelinfo.searchedRoomDetails.rules
                    .cancellation_rules.noCancellationFeeMessage || "N/A"}
                </p>
                <p>
                  <strong>Cancellation Details: </strong>
                  {selectedHotelData.hotelinfo.searchedRoomDetails.rules
                    .cancellation_rules.cancellationDetails.length > 0
                    ? selectedHotelData.hotelinfo.searchedRoomDetails.rules.cancellation_rules.cancellationDetails.map(
                        (detail, index) => (
                          <span key={index}>{detail.text} </span>
                        )
                      )
                    : "None"}
                </p>
              </>
            ) : (
              <p>No cancellation rules available.</p>
            )}
          </div>
        </div>
      </div>
      {[...Array(hotelTravelers.value.rooms.length)].map((_, roomIndex) => (
        <div
          className="hotelBookingDetailsSectionContainerRight2"
          key={`room-${roomIndex + 1}`}
        >
          <div className="hotelBookingDetailsHeading">
            <h5>Room {roomIndex + 1} Guest Details</h5>
          </div>
          <div className="hotelBookingDetailsBorder"></div>
          {/* Adults Section */}
          {[...Array(hotelTravelers.value.rooms[roomIndex].adults)].map(
            (_, adultIndex) => (
              <div
                className="hotelGuestBookingForm"
                key={`room-${roomIndex}-adult-${adultIndex}`}
                ref={roomIndex + 1 === 1 ? passengersInputsRef2 : null}
              >
                <h3>Adult {adultIndex + 1}</h3>
                <div className="flightBookingPassengersInputsRow">
                  <div className="passengersDatepickerContainer passengersDatepickerContainerMr">
                    <label>
                      Title <span>*</span>
                    </label>
                    <Select
                      options={titleOptions}
                      className={
                        invalidFields[
                          `room-${roomIndex}-adult-${adultIndex}-title`
                        ]
                          ? "passengersSelect passengersSelectMr invalidPassenger1"
                          : "passengersSelect passengersSelectMr"
                      }
                      placeholder="Select Title"
                      value={
                        formData.rooms[roomIndex]?.adults[adultIndex]?.title
                          ? titleOptions.find(
                              (option) =>
                                option.value ===
                                formData.rooms[roomIndex].adults[adultIndex]
                                  .title
                            )
                          : null
                      }
                      onChange={(selectedOption) =>
                        handleInputChange(
                          roomIndex,
                          "adults",
                          adultIndex,
                          "title",
                          selectedOption.value
                        )
                      }
                    />
                    {/* Display error message for title */}
                    {invalidFields[
                      `room-${roomIndex}-adult-${adultIndex}-title`
                    ] && (
                      <span className="hotelPassengerErrorText">
                        Title is Missing
                      </span>
                    )}
                  </div>
                  <div className="passengersFieldsLabel">
                    <label>
                      First Name <span>*</span>
                    </label>
                    <input
                      type="text"
                      placeholder="First name"
                      maxLength={28}
                      className={
                        invalidFields[
                          `room-${roomIndex}-adult-${adultIndex}-firstName`
                        ]
                          ? "invalidPassenger"
                          : ""
                      }
                      value={
                        formData.rooms[roomIndex]?.adults[adultIndex]
                          ?.firstName || ""
                      }
                      onChange={(e) =>
                        handleInputChange(
                          roomIndex,
                          "adults",
                          adultIndex,
                          "firstName",
                          e.target.value
                        )
                      }
                    />
                    {invalidFields[
                      `room-${roomIndex}-adult-${adultIndex}-firstName`
                    ] && (
                      <span className="hotelPassengerErrorText">
                        First Name is Missing
                      </span>
                    )}
                  </div>
                  <div className="passengersFieldsLabel">
                    <label>
                      Last Name <span>*</span>
                    </label>
                    <input
                      type="text"
                      placeholder="Last name"
                      maxLength={28}
                      className={
                        invalidFields[
                          `room-${roomIndex}-adult-${adultIndex}-lastName`
                        ]
                          ? "invalidPassenger"
                          : ""
                      }
                      value={
                        formData.rooms[roomIndex]?.adults[adultIndex]
                          ?.lastName || ""
                      }
                      onChange={(e) =>
                        handleInputChange(
                          roomIndex,
                          "adults",
                          adultIndex,
                          "lastName",
                          e.target.value
                        )
                      }
                    />
                    {invalidFields[
                      `room-${roomIndex}-adult-${adultIndex}-lastName`
                    ] && (
                      <span className="hotelPassengerErrorText">
                        Last Name is Missing
                      </span>
                    )}
                  </div>
                </div>
                {/* Only show nationality for first adult in first room */}
                {roomIndex === 0 && adultIndex === 0 && (
                  <div className="flightBookingPassengersInputsRow">
                    <div className="passengersDatepickerContainer passengersDatepickerContainerMr passengersDatepickerContainerHoteler">
                      <label>
                        Country
                        {/* Add asterisk only for first adult in first room */}
                        {roomIndex === 0 && adultIndex === 0 && <span> *</span>}
                      </label>
                      <Select
                        options={nationalities}
                        className={
                          invalidFields[
                            `room-${roomIndex}-adult-${adultIndex}-nationality`
                          ]
                            ? "passengersSelect passengersSelectNationalitytip invalidPassenger1"
                            : "passengersSelect passengersSelectNationalitytip"
                        }
                        placeholder="Country"
                        value={
                          formData.rooms[roomIndex]?.adults[adultIndex]
                            ?.nationality
                            ? nationalities.find(
                                (option) =>
                                  option.value ===
                                  formData.rooms[roomIndex].adults[adultIndex]
                                    .nationality
                              )
                            : null
                        }
                        onChange={(selectedOption) =>
                          handleInputChange(
                            roomIndex,
                            "adults",
                            adultIndex,
                            "nationality",
                            selectedOption.value
                          )
                        }
                      />
                      {/* <img
                        src={HOTELS.PASSENGERSNATIONALITY}
                        className="passengersNationality"
                        alt="passengersNationality"
                      /> */}
                      {invalidFields[
                        `room-${roomIndex}-adult-${adultIndex}-nationality`
                      ] && (
                        <span className="hotelPassengerErrorText">
                          Nationality is Missing
                        </span>
                      )}
                    </div>
                  </div>
                )}
              </div>
            )
          )}
          {/* Children Section */}
          {[...Array(hotelTravelers.value.rooms[roomIndex].children)].map(
            (_, childIndex) => (
              <div
                className="hotelGuestBookingForm"
                key={`room-${roomIndex}-child-${childIndex}`}
              >
                <div className="hotelBookingDetailsBorder"></div>
                <div className="hotelGuestBookingForm">
                  <h3>Child {childIndex + 1} </h3>
                  <div className="flightBookingPassengersInputsRow">
                    <div className="passengersDatepickerContainer passengersDatepickerContainerMr">
                      <label>
                        Title <span>*</span>
                      </label>
                      <Select
                        options={titleOptions}
                        className={
                          invalidFields[
                            `room-${roomIndex}-child-${childIndex}-title`
                          ]
                            ? "passengersSelect passengersSelectMr invalidPassenger1"
                            : "passengersSelect passengersSelectMr"
                        }
                        placeholder="Select Title"
                        value={
                          formData.rooms[roomIndex]?.children[childIndex]?.title
                            ? titleOptions.find(
                                (option) =>
                                  option.value ===
                                  formData.rooms[roomIndex].children[childIndex]
                                    .title
                              )
                            : null
                        }
                        onChange={(selectedOption) =>
                          handleInputChange(
                            roomIndex,
                            "children",
                            childIndex,
                            "title",
                            selectedOption.value
                          )
                        }
                      />
                      {invalidFields[
                        `room-${roomIndex}-child-${childIndex}-title`
                      ] && (
                        <span className="hotelPassengerErrorText">
                          Title is Missing
                        </span>
                      )}
                    </div>
                    <div className="passengersFieldsLabel">
                      <label>
                        First Name <span>*</span>
                      </label>
                      <input
                        type="text"
                        placeholder="First name"
                        maxLength={28}
                        className={
                          invalidFields[
                            `room-${roomIndex}-child-${childIndex}-firstName`
                          ]
                            ? "invalidPassenger"
                            : ""
                        }
                        value={
                          formData.rooms[roomIndex]?.children[childIndex]
                            ?.firstName || ""
                        }
                        onChange={(e) =>
                          handleInputChange(
                            roomIndex,
                            "children",
                            childIndex,
                            "firstName",
                            e.target.value
                          )
                        }
                      />
                      {invalidFields[
                        `room-${roomIndex}-child-${childIndex}-firstName`
                      ] && (
                        <span className="hotelPassengerErrorText">
                          First Name is Missing
                        </span>
                      )}
                    </div>
                    <div className="passengersFieldsLabel">
                      <label>
                        Last Name <span>*</span>
                      </label>
                      <input
                        type="text"
                        placeholder="Last name"
                        maxLength={28}
                        className={
                          invalidFields[
                            `room-${roomIndex}-child-${childIndex}-lastName`
                          ]
                            ? "invalidPassenger"
                            : ""
                        }
                        value={
                          formData.rooms[roomIndex]?.children[childIndex]
                            ?.lastName || ""
                        }
                        onChange={(e) =>
                          handleInputChange(
                            roomIndex,
                            "children",
                            childIndex,
                            "lastName",
                            e.target.value
                          )
                        }
                      />
                      {invalidFields[
                        `room-${roomIndex}-child-${childIndex}-lastName`
                      ] && (
                        <span className="hotelPassengerErrorText">
                          Last Name is Missing
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            )
          )}
        </div>
      ))}
    </>
  );
};

export default HotelTravelersBookingDetails;
// Hint
// {errorMessages.rooms[roomIndex]?.children[childIndex]
//   ?.firstName
