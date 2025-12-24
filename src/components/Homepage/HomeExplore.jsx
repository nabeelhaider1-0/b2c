import { GLOBAl } from "../../config/constants";

const HomeExplore = () => {
  // console.log("no change");

  return (
    <>
      <div className="homePageExplore">
        <h5>Explore Trending Destinations</h5>
        <p>Experience trending destinations with our curated stays.</p>
        <div className="homePageExploreRow row">
          <div className="homePageExploreRowCol col-md-3">
            <div className="homePageExploreRowImageText">
              <img src={GLOBAl.Dubai} alt="Dubai" />
              <div className="homePageExploreRowText">
                <h6>Dubai</h6>
                <p>429 Properties</p>
              </div>
            </div>
          </div>
          <div className="homePageExploreRowCol col-md-3">
            <div className="homePageExploreRowImageText">
              <img src={GLOBAl.Krakow} alt="Krakow" />
              <div className="homePageExploreRowText">
                <h6>Krakow</h6>
                <p>553 Properties</p>
              </div>
            </div>
          </div>
          <div className="homePageExploreRowCol col-md-3">
            <div className="homePageExploreRowImageText">
              <img src={GLOBAl.London} alt="London" />
              <div className="homePageExploreRowText">
                <h6>London</h6>
                <p>662 Properties</p>
              </div>
            </div>
          </div>
          <div className="homePageExploreRowCol col-md-3">
            <div className="homePageExploreRowImageText">
              <img src={GLOBAl.NewYork} alt="NewYork" />
              <div className="homePageExploreRowText">
                <h6>New York City</h6>
                <p>867 Properties</p>
              </div>
            </div>
          </div>
          <div className="homePageExploreRowCol col-md-3">
            <div className="homePageExploreRowImageText">
              <img src={GLOBAl.Rome} alt="Rome" />
              <div className="homePageExploreRowText">
                <h6>Rome</h6>
                <p>1542 Properties</p>
              </div>
            </div>
          </div>
          <div className="homePageExploreRowCol col-md-3">
            <div className="homePageExploreRowImageText">
              <img src={GLOBAl.Paris} alt="Paris" />
              <div className="homePageExploreRowText">
                <h6>Paris</h6>
                <p>893 Properties</p>
              </div>
            </div>
          </div>
          <div className="homePageExploreRowCol col-md-3">
            <div className="homePageExploreRowImageText">
              <img src={GLOBAl.Amsterdam} alt="Amsterdam" />
              <div className="homePageExploreRowText">
                <h6>Amsterdam</h6>
                <p>632 Properties</p>
              </div>
            </div>
          </div>
          <div className="homePageExploreRowCol col-md-3">
            <div className="homePageExploreRowImageText">
              <img src={GLOBAl.SanFransisco} alt="San Fransisco" />
              <div className="homePageExploreRowText">
                <h6>San Fransisco</h6>
                <p>255 Properties</p>
              </div>
            </div>
          </div>
          <div className="homePageExploreRowCol col-md-3">
            <div className="homePageExploreRowImageText">
              <img src={GLOBAl.Barcelona} alt="Barcelona" />
              <div className="homePageExploreRowText">
                <h6>Barcelona</h6>
                <p>814 Properties</p>
              </div>
            </div>
          </div>
          <div className="homePageExploreRowCol col-md-3">
            <div className="homePageExploreRowImageText">
              <img src={GLOBAl.NewOrleans} alt="New Orleans" />
              <div className="homePageExploreRowText">
                <h6>New Orleans</h6>
                <p>154 Properties</p>
              </div>
            </div>
          </div>
          <div className="homePageExploreRowCol col-md-3">
            <div className="homePageExploreRowImageText">
              <img src={GLOBAl.Florence} alt="Florence" />
              <div className="homePageExploreRowText">
                <h6>Florence</h6>
                <p>778 Properties</p>
              </div>
            </div>
          </div>
          <div className="homePageExploreRowCol col-md-3">
            <div className="homePageExploreRowImageText">
              <img src={GLOBAl.egypt} alt="Egypt" />
              <div className="homePageExploreRowText">
                <h6>Egypt</h6>
                <p>550 Properties</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default HomeExplore;
