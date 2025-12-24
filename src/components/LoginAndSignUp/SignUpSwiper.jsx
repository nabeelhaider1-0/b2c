// Import Swiper React components
import { Swiper, SwiperSlide } from "swiper/react";
// Import Swiper styles
import "swiper/css";
import "swiper/css/effect-fade";
import "./LoginSwiper.css";

// import required modules
import { EffectFade } from "swiper/modules";
import SwiperNavButtons from "./LoginSwiperButtons";
import { GLOBAl } from "../../config/constants";
const SignUpSwiper = () => {
  return (
    <>
      <Swiper
        spaceBetween={30}
        effect={"fade"}
        navigation={true}
        modules={[EffectFade]}
        className="tdoSwiper"
      >
        <SwiperSlide>
          <div className="signUpLeftContent">
            <img src={GLOBAl.signuppic} alt="signup" />
            <div className="loginSwipertext">
              <h5>“To Travel is to take a journey into yourself.”</h5>
              <p>Danny Kaye</p>
            </div>
          </div>
        </SwiperSlide>
        <SwiperSlide>
          <div className="loginLeftContent">
            <img src={GLOBAl.loginpic} alt="login" />
            <div className="loginSwipertext">
              <h5>“Life is short and the world is wide.”</h5>
              <p>Anonymous</p>
            </div>
          </div>
        </SwiperSlide>
        <SwiperNavButtons />
      </Swiper>
    </>
  );
};

export default SignUpSwiper;
