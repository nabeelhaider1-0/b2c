import { GLOBAl } from "../../config/constants";
import "./HomeDiscoveryDiscounts.css";

const cardData = [
  {
    img: `${GLOBAl.hotelsHomePageDefault}`,
    title: "Adress Jabal Omar Makkah",
    desc: "Makkah, KSA",
    price: "25.00",
    originalPrice: "48.00",
  },
  {
    img: `${GLOBAl.hotelsHomePageDefault}`,
    title: "Adress Jabal Omar Makkah",
    desc: "Makkah, KSA",
    price: "25.00",
    originalPrice: "48.00",
  },
  {
    img: `${GLOBAl.hotelsHomePageDefault}`,
    title: "Adress Jabal Omar Makkah",
    desc: "Makkah, KSA",
    price: "25.00",
    originalPrice: "48.00",
  },
  {
    img: `${GLOBAl.hotelsHomePageDefault}`,
    title: "Adress Jabal Omar Makkah",
    desc: "Makkah, KSA",
    price: "25.00",
    originalPrice: "48.00",
  },
];

const HomeDiscoveryDiscountsHotels = () => {
  return (
    <div className="homePageDiscovery homePageDiscoveryDicounts">
      <h5>Explore our best deals for hotels</h5>
      <p>
        Explore your ideal flight and stay on{" "}
        <span className="homePageDiscoveryOrange">Escapra</span>
      </p>
      <div className="discountHotels-cards-row">
        {cardData.map((card, idx) => (
          <div className="discountHotel-card" key={idx}>
            <img
              src={card.img}
              alt={card.title}
              className="discountHotel-card-img"
            />
            <div className="discountHotel-card-overlay">
              <div className="discountHotel-card-content">
                <div className="discountHotel-card-title">
                  <h5>{card.title}</h5>
                </div>
                <p>{card.desc}</p>
              </div>
            </div>
            <div className="HotelDealsPriceContainer">
              <span className="HotelDealsPriceFrom">From</span>
              <span className="HotelDealsPriceCurrentPrice">${card.price}</span>
              <span className="HotelDealsPriceOriginalPrice">
                ${card.originalPrice}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HomeDiscoveryDiscountsHotels;
