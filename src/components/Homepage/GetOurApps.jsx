import React from "react";
import { GLOBAl } from "../../config/constants";
import { Link } from "react-router-dom";

const GetOurApps = () => {
  return (
    <>
      <div className="homePageGetApps">
        <div className="homePageGetAppsRow row">
          <div className="homePageGetAppsColLeft col-md-7">
            <h5>Get Our App for a more convenient experience!</h5>
            <p>
              With our app, all your needs are fully covered: secure payment
              channels ensure your transactions are safe, our easy booking
              process makes reservations effortless, and our modern user designs
              offer a sleek and intuitive experience. So, are you ready to
              upgrade your hotel booking experience?
            </p>
            <div className="QrCodeAndAppLink">
              <div className="qrcode">
                <img src={GLOBAl.appQrCode} alt="appQrCode" />
              </div>
              <div className="applinks">
                <Link
                  to="https://escapra-assets.s3.eu-west-1.amazonaws.com/AppComingSoon/appsComingSoon.html"
                  target="blank"
                >
                  <img
                    src={GLOBAl.appLinkGoogle}
                    className="appLinkGoogle"
                    alt="appLinkGoogle"
                  />
                </Link>
                <Link
                  to="https://escapra-assets.s3.eu-west-1.amazonaws.com/AppComingSoon/appsComingSoon.html"
                  target="blank"
                >
                  <img
                    src={GLOBAl.appLinkApple}
                    className="appLinkApple"
                    alt="appLinkApple"
                  />
                </Link>
              </div>
            </div>
          </div>
          <div className="homePageGetAppsColRight col-md-5">
            <img src={GLOBAl.mobileAppPic} alt="mobileAppPic" />
            {/* <img src="/downloadap.png" alt="mobileAppPic" /> */}
          </div>
        </div>
      </div>
    </>
  );
};

export default GetOurApps;
