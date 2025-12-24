/* eslint-disable react/no-unescaped-entities */
/* eslint-disable react/prop-types */
import React from "react";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import Box from "@mui/material/Box";
import "./TabsComponent.css";
import CustomerTestimonials from "./CustomerTestimonials";
import ProductstermsAndConditions from "./ProductstermsAndConditions";

function CustomTabPanel({ children, value, index, ...other }) {
  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`simple-tabpanel-${index}`}
      aria-labelledby={`simple-tab-${index}`}
      {...other}
    >
      {value === index && <Box className="tab-content">{children}</Box>}
    </div>
  );
}

function a11yProps(index) {
  return {
    id: `simple-tab-${index}`,
    "aria-controls": `simple-tabpanel-${index}`,
  };
}

export default function BasicTabsSmart() {
  const [value, setValue] = React.useState(0);

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  return (
    <Box className="refundTabsContainer">
      <Box className="refundTabsHeader">
        <Tabs
          value={value}
          onChange={handleChange}
          aria-label="basic tabs example"
        >
          <Tab label="Smart Delay" {...a11yProps(0)} />
          <Tab label="How It Works" {...a11yProps(1)} />
          <Tab label="Terms & Conditions" {...a11yProps(2)} />
          <Tab label="Customer Testimonials" {...a11yProps(3)} />
        </Tabs>
      </Box>
      <CustomTabPanel value={value} index={0}>
        <div className="pieceOfMind">
          <h3>Enhance Your Travel Experience with Smart Delay</h3>
          <p>
            Traveling can be unpredictable, and flight delays are an unfortunate
            reality. However, with our Smart Delay service, you can transform a
            potentially stressful situation into a relaxing and enjoyable
            experience. Smart Delay offers you exclusive access to premium
            airport lounges whenever your flight is delayed, ensuring that you
            wait in comfort and style.
          </p>
          <h3>Why Choose Smart Delay?</h3>
          <div className="refundProtectPoints">
            <p>
              Smart Delay is designed to provide you with peace of mind and an
              enhanced travel experience. Whether you're a frequent flyer or an
              occasional traveler, Smart Delay ensures that you can travel
              confidently, knowing that you'll have a comfortable place to wait
              if your flight is delayed.
            </p>
            <p>
              Upgrade your journey today with Smart Delay and experience the
              benefits of premium lounge access during flight delays. Book now
              and travel with the assurance that your comfort and convenience
              are our top priorities.
            </p>
            <h3>Key Benefits of Smart Delay:</h3>
            <ul>
              <li>
                <span className="refundProtectPointsBold">
                  Comfortable Lounges:
                </span>{" "}
                Gain entry to plush, tranquil lounges equipped with comfortable
                seating, perfect for unwinding during a delay.
              </li>
              <li>
                <span className="refundProtectPointsBold">
                  Complimentary Refreshments:
                </span>{" "}
                Enjoy a wide selection of snacks, beverages, and gourmet meals
                at no extra cost.
              </li>
              <li>
                <span className="refundProtectPointsBold">Stay Connected:</span>{" "}
                Make the most of free high-speed Wi-Fi to keep in touch with
                loved ones, catch up on work, or browse the internet.
              </li>
              <li>
                <span className="refundProtectPointsBold">
                  Productivity Spaces:
                </span>{" "}
                Utilize quiet workspaces with charging stations to stay
                productive while you wait.
              </li>
              <li>
                <span className="refundProtectPointsBold">
                  Entertainment Options:
                </span>{" "}
                Access to a variety of entertainment options, including TV,
                magazines, and newspapers to pass the time pleasantly.
              </li>
              <li>
                <span className="refundProtectPointsBold">
                  Stress-Free Travel:
                </span>{" "}
                Reduce the stress of unexpected delays with a comfortable and
                convenient place to relax.
              </li>
            </ul>
          </div>
          <div className="signupRefund">
            <div className="signupRefundPortions row">
              <div className="signupRefundPortionsColLeft smartBookingPara col-md-8">
                <h3>Upgrade Your Journey Today</h3>
                <p>
                  Upgrade your journey today with Smart Delay and experience the
                  benefits of premium lounge access during flight delays. Click
                  the button below to add Smart Delay to your booking and travel
                  with the assurance that your comfort and convenience are our
                  top priorities.
                </p>
              </div>
              <div className="signupRefundPortionsColRight col-md-4">
                <button className="smartBookingButton">
                  Add Smart Delay to Your Booking
                </button>
              </div>
            </div>
          </div>
        </div>
      </CustomTabPanel>
      <CustomTabPanel value={value} index={1}>
        <div className="howItWorksRefund">
          <p>
            Adding Smart Delay to your booking is simple and hassle-free. When
            you book your flight, select the Smart Delay option to ensure that
            you are covered in case of a delay. If your flight is delayed by the
            specified duration, you will receive an instant notification,
            allowing you to access the airport lounge immediately.
          </p>
          <p>
            With Smart Delay, you no longer need to worry about the
            inconveniences of flight delays. Instead, you can look forward to a
            premium travel experience that turns delays into opportunities for
            relaxation and productivity.
          </p>
          <h3 className="smartStepByStep">
            Step-by-Step Guide to Using Smart Delay
          </h3>
          <div className="refundSteps">
            <div className="stepRefund">
              <h1>1</h1>
              <p>Step 1</p>
            </div>
            <div className="stepRefundDescription">
              <h3>Add Smart Delay to Your Booking:</h3>
              <p>
                When you book your flight on our website, you will see an option
                to add Smart Delay to your itinerary. Simply select this option
                to include it in your booking. Once selected, Smart Delay will
                be added to your total fare, providing you with coverage for
                lounge access in case of a flight delay.
              </p>
            </div>
          </div>
          <div className="refundSteps">
            <div className="stepRefund">
              <h1>2</h1>
              <p>Step 2</p>
            </div>
            <div className="stepRefundDescription">
              <h3>Confirmation and Details:</h3>
              <p>
                After completing your booking, you will receive a confirmation
                email that includes all details of your Smart Delay coverage.
                This email will outline the terms, the duration of delay
                required for eligibility, and a list of participating lounges.
              </p>
            </div>
          </div>
          <div className="refundSteps">
            <div className="stepRefund">
              <h1>3</h1>
              <p>Step 3</p>
            </div>
            <div className="stepRefundDescription">
              <h3>Flight Delay Notification:</h3>
              <p>
                Monitor your flight status as your travel date approaches. You
                will also receive real-time updates via SMS or email if there
                are any changes to your flight schedule. If your flight is
                delayed beyond the specified threshold (typically 2 hours or
                more), you will receive an instant notification informing you
                that your Smart Delay coverage is activated.
              </p>
            </div>
          </div>
          <div className="refundSteps">
            <div className="stepRefund">
              <h1>4</h1>
              <p>Step 4</p>
            </div>
            <div className="stepRefundDescription">
              <h3>Accessing the Lounge:</h3>
              <p>
                Upon arrival at the airport, head to the designated lounge
                included in your Smart Delay coverage. Present your Smart Delay
                confirmation (digital or printed) along with your boarding pass
                and a valid ID. Once verified, you will be granted access to the
                lounge. Enjoy the comfortable seating, complimentary
                refreshments, high-speed Wi-Fi, workspaces, and entertainment
                options available.
              </p>
            </div>
          </div>
          <div className="refundSteps">
            <div className="stepRefund">
              <h1>5</h1>
              <p>Step 5</p>
            </div>
            <div className="stepRefundDescription">
              <h3>Relax and Wait in Comfort:</h3>
              <p>
                Use the lounge facilities to relax, catch up on work, or enjoy
                some entertainment. Whether you need to rest, eat, or stay
                productive, the lounge provides a serene environment away from
                the busy terminal. Keep an eye on the flight information screens
                in the lounge or use the lounge's Wi-Fi to check your flight
                status.
              </p>
            </div>
          </div>
          <div className="refundSteps">
            <div className="stepRefund">
              <h1>6</h1>
              <p>Step 6</p>
            </div>
            <div className="stepRefundDescription">
              <h3>Boarding Your Flight:</h3>
              <p>
                As your flight gets ready for boarding, you will receive updates
                through the airport's announcement system or via your airline’s
                app. Leave the lounge with ample time to reach your boarding
                gate. Enjoy a stress-free transition from the lounge to your
                flight, feeling refreshed and ready for your journey.
              </p>
            </div>
          </div>
          <div className="signupRefund">
            <div className="signupRefundPortions row">
              <div className="signupRefundPortionsColLeft smartBookingPara col-md-8">
                <h3>Upgrade Your Journey Today</h3>
                <p className="signupRefundPortionsPara">
                  Upgrade your journey today with Smart Delay and experience the
                  benefits of premium lounge access during flight delays. Click
                  the button below to add Smart Delay to your booking and travel
                  with the assurance that your comfort and convenience are our
                  top priorities.
                </p>
              </div>
              <div className="signupRefundPortionsColRight col-md-4">
                <button className="smartBookingButton">
                  Add Smart Delay to Your Booking
                </button>
              </div>
            </div>
          </div>
        </div>
      </CustomTabPanel>
      <CustomTabPanel value={value} index={2}>
        <ProductstermsAndConditions />
      </CustomTabPanel>
      <CustomTabPanel value={value} index={3}>
        <CustomerTestimonials />
      </CustomTabPanel>
    </Box>
  );
}
