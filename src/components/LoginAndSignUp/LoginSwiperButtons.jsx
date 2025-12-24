import { useSwiper } from "swiper/react";
import "./LoginSwiperButtons.css";
import { useEffect, useRef } from "react";

export default function SwiperNavButtons() {
  const swiper = useSwiper();
  const prevButtonRef = useRef(null);
  const nextButtonRef = useRef(null);

  useEffect(() => {
    const handleSlideChange = () => {
      // Use refs instead of querySelector
      if (prevButtonRef.current) {
        prevButtonRef.current.disabled =
          swiper.isBeginning || swiper.slides.length <= 1;
      }

      if (nextButtonRef.current) {
        nextButtonRef.current.disabled =
          swiper.isEnd || swiper.slides.length <= 1;
      }
    };

    swiper.on("slideChange", handleSlideChange);
    // Initial state
    handleSlideChange();

    return () => {
      swiper.off("slideChange", handleSlideChange);
    };
  }, [swiper]);

  return (
    <div className="button-container">
      <div className="SwiperNavButtons">
        <button
          className="arrow-button prev"
          onClick={() => swiper.slidePrev()}
        >
          <i className="bx bx-left-arrow-alt"></i>
        </button>
        <button
          className="arrow-button next"
          onClick={() => swiper.slideNext()}
        >
          <i className="bx bx-right-arrow-alt"></i>
        </button>
      </div>
    </div>
  );
}
