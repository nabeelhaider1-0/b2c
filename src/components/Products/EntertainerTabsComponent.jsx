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

export default function BasicTabsEntertainer() {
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
          <Tab label="Entertainer" {...a11yProps(0)} />
          <Tab label="How It Works" {...a11yProps(1)} />
          <Tab label="Terms & Conditions" {...a11yProps(2)} />
          <Tab label="Customer Testimonials" {...a11yProps(3)} />
        </Tabs>
      </Box>
      <CustomTabPanel value={value} index={0}>
        <div className="pieceOfMind">
          <h3>Enhance Your Booking with Exciting Attraction </h3>
          <p>
            Transform your travel experience by adding a variety of attractions
            and activities to your itinerary. Our platform offers a curated
            selection of entertainment options designed to cater to all
            interests and preferences. Whether you're seeking thrilling
            adventures, cultural explorations, family-friendly activities, or
            gourmet dining experiences, we have something for everyone.
            Customize your trip effortlessly and enjoy a memorable journey
            tailored just for you.
          </p>
          <h3>Why Choose Entertainer?</h3>
          <div className="refundProtectPoints">
            <ul>
              <li>
                We provide a handpicked list of top-rated attractions and
                activities to ensure you have the best experiences at your
                destination.
              </li>
              <li>
                Our platform is designed to make browsing, selecting, and adding
                attractions to your booking quick and easy.
              </li>
              <li>
                Enjoy special deals and discounts available only through our
                service, giving you more value for your money.
              </li>
              <li>
                Benefit from authentic reviews and ratings from fellow travelers
                to help you make informed decisions.
              </li>
              <li>
                Our dedicated customer support team is available to assist you
                at every step, ensuring a seamless and enjoyable booking
                process.
              </li>
            </ul>
            <h3>Key Benefits of Entertainer:</h3>
            <ul>
              <li>
                <span className="refundProtectPointsBold">
                  Personalized Experience:
                </span>{" "}
                Tailor your trip to reflect your unique interests and
                preferences, making your travel experience truly your own.
              </li>
              <li>
                <span className="refundProtectPointsBold">Convenience:</span>{" "}
                Manage all your bookings in one place, simplifying your travel
                plans and reducing the hassle of multiple reservations.
              </li>
              <li>
                <span className="refundProtectPointsBold">
                  Exclusive Deals:
                </span>{" "}
                Access special offers and discounts that are not available
                elsewhere, ensuring you get the best value for your
                entertainment choices.
              </li>
              <li>
                <span className="refundProtectPointsBold">
                  Organized Travel:
                </span>{" "}
                Enjoy a well-structured itinerary that integrates all your
                activities smoothly, allowing you to focus on enjoying your
                trip.
              </li>
              <li>
                <span className="refundProtectPointsBold">
                  Unforgettable Memories:
                </span>{" "}
                Create lasting memories with unique and enriching experiences at
                each destination, making your travel truly unforgettable.
              </li>
              <li>
                <span className="refundProtectPointsBold">
                  RSeamless Integration:
                </span>{" "}
                Add attractions to your booking with just a few clicks,
                seamlessly incorporating them into your overall travel
                itinerary.
              </li>
            </ul>
          </div>
          <div className="signupRefund">
            <div className="signupRefundPortions row">
              <div className="signupRefundPortionsColLeft col-md-9">
                <h3>Add Attractions to Your Booking</h3>
                <p>
                  Enhance your travel experience by seamlessly integrating
                  exciting attractions and activities into your itinerary. Start
                  exploring our diverse selection today and create a journey
                  filled with unforgettable moments. With our easy-to-use
                  booking process and dedicated customer support, planning your
                  perfect trip has never been easier.
                </p>
              </div>
              <div className="signupRefundPortionsColRight col-md-3">
                <button>Discover Entertainment</button>
              </div>
            </div>
          </div>
        </div>
      </CustomTabPanel>
      <CustomTabPanel value={value} index={1}>
        <div className="howItWorksRefund">
          <p>
            Adding entertainers and attractions to your booking is quick and
            simple. Enhance your travel experience with just a few easy steps.
            Whether you're looking for adventure, culture, or relaxation, you
            can customize your trip to include the activities you love. Here’s
            how you can seamlessly add attractions to your itinerary:
          </p>
          <h3 className="smartStepByStep">
            Step-by-Step Guide to Adding Attractions to Your Booking
          </h3>
          <div className="refundSteps">
            <div className="stepRefund">
              <h1>1</h1>
              <p>Step 1</p>
            </div>
            <div className="stepRefundDescription">
              <h3>Add Entertainer to Your Booking:</h3>
              <p>
                Start by exploring our extensive list of attractions available
                at your destination. From sightseeing tours and adventure
                activities to live shows and culinary experiences, there’s
                something for everyone.
              </p>
            </div>
          </div>
          <div className="refundSteps">
            <div className="stepRefund">
              <h1>2</h1>
              <p>Step 2</p>
            </div>
            <div className="stepRefundDescription">
              <h3>Select Your Favorites:</h3>
              <p>
                Pick the activities and experiences that appeal to you and your
                travel companions. Each option comes with detailed descriptions
                and user reviews to help you decide.
              </p>
            </div>
          </div>
          <div className="refundSteps">
            <div className="stepRefund">
              <h1>3</h1>
              <p>Step 3</p>
            </div>
            <div className="stepRefundDescription">
              <h3>Add to Booking:</h3>
              <p>
                Click the 'Add to Booking' button next to each attraction you
                want to include. This will automatically update your itinerary
                with the selected activities.
              </p>
            </div>
          </div>
          <div className="refundSteps">
            <div className="stepRefund">
              <h1>4</h1>
              <p>Step 4</p>
            </div>
            <div className="stepRefundDescription">
              <h3>Review and Confirm:</h3>
              <p>
                Carefully review your updated itinerary to ensure all details
                are correct. Once satisfied, proceed to confirm your booking.
              </p>
            </div>
          </div>
          <div className="signupRefund">
            <div className="signupRefundPortions row">
              <div className="signupRefundPortionsColLeft col-md-9">
                <h3>Add Attractions to Your Booking</h3>
                <p className="signupRefundPortionsPara">
                  Enhance your travel experience by seamlessly integrating
                  exciting attractions and activities into your itinerary. Start
                  exploring our diverse selection today and create a journey
                  filled with unforgettable moments. With our easy-to-use
                  booking process and dedicated customer support, planning your
                  perfect trip has never been easier.
                </p>
              </div>
              <div className="signupRefundPortionsColRight col-md-3">
                <button>Discover Entertainment</button>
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
