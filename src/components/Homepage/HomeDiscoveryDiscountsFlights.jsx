import { GLOBAl } from "../../config/constants";
import "./HomeDiscoveryDiscounts.css";

const cardData = [
  {
    img: `${GLOBAl.hotelsHomePageDiscounts2}`,
    imgPoint: `${GLOBAl.homediscountPoint2}`,
    badge: "46% off",
    title: "Cheapest Flight to DXB",
    desc: "Reputed airlines with best rates",
    price: "$568",
    sub: "(Limited time offer)",
  },
  {
    img: `${GLOBAl.hotelsHomePageDiscounts2}`,
    imgPoint: `${GLOBAl.homediscountPoint2}`,
    badge: "46% off",
    title: "Cheapest Flight to DXB",
    desc: "Reputed airlines with best rates",
    price: "$568",
    sub: "(Limited time offer)",
  },
  {
    img: `${GLOBAl.hotelsHomePageDiscounts2}`,
    imgPoint: `${GLOBAl.homediscountPoint2}`,
    badge: "46% off",
    title: "Cheapest Flight to DXB",
    desc: "Reputed airlines with best rates",
    price: "$568",
    sub: "(Limited time offer)",
  },
  {
    img: `${GLOBAl.hotelsHomePageDiscounts2}`,
    imgPoint: `${GLOBAl.homediscountPoint2}`,
    badge: "46% off",
    title: "Cheapest Flight to DXB",
    desc: "Reputed airlines with best rates",
    price: "$568",
    sub: "(Limited time offer)",
  },
];

const HomeDiscoveryDiscounts = () => {
  return (
    <div className="homePageDiscovery homePageDiscoveryDicounts">
      <h5>Explore our best deals for flights</h5>
      <p>
        Explore your ideal flight and stay on{" "}
        <span className="homePageDiscoveryOrange">Escapra</span>
      </p>
      <div className="discount-cards-row">
        {cardData.map((card, idx) => (
          <div className="discount-card" key={idx}>
            <img
              src={card.img}
              alt={card.title}
              className="discount-card-img"
            />
            <div className="discount-badge">
              {/* <img
                src={GLOBAl.discountBadgeImg}
                alt={card.title}
                className="discount-badge-img"
              /> */}
              <svg
                className="discount-badge-img"
                width="58"
                height="80"
                viewBox="0 0 58 80"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M0.408903 0.119465L0.354487 52.6351C0.206508 54.8302 1.07867 56.8309 2.67984 58.3594L23.0584 77.8127C26.2608 80.8697 31.5064 80.6204 34.7154 77.2588L55.1363 55.8667C56.7408 54.1859 57.6172 52.1021 57.4737 49.9209L57.5281 -2.59474C57.5303 -4.63701 56.804 -6.79054 55.2028 -8.31902C53.6016 -9.8475 51.4167 -10.473 49.3767 -10.3761L8.57726 -8.43737C6.53728 -8.34044 4.35084 -7.5072 2.74635 -5.82639C1.14185 -4.14558 0.411017 -1.92281 0.408903 0.119465ZM33.2779 58.3641C35.7525 60.7263 35.7485 64.5191 33.2689 67.1167C30.7892 69.7143 27.0007 69.8943 24.5261 67.5321C22.0516 65.1699 22.0555 61.3771 24.5352 58.7795C27.0149 56.1819 30.8034 56.0019 33.2779 58.3641Z"
                  fill="var(--primary-color)"
                />
              </svg>

              <span className="discount-badge-text">{card.badge}</span>
            </div>
            <div className="discount-card-overlay">
              <div className="discount-card-content">
                <div className="discount-card-title">
                  <img src={card.imgPoint} alt={card.imgPoint} />
                  <h5>{card.title}</h5>
                </div>
                <p>{card.desc}</p>
                <h6>
                  Starting from <span>{card.price}</span> {card.sub}
                </h6>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HomeDiscoveryDiscounts;
