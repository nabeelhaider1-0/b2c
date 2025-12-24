import { GLOBAl } from "../../config/constants";
import "./NotFoundPage.css";

const OfflinePage = () => {
  return (
    <>
      <main>
        <section className="notFoundPage">
          <img
            src={GLOBAl.notFoundTopLeft}
            className="notFoundTopLeft"
            alt="notFoundTopLeft"
          />
          <img
            src={GLOBAl.isuranceBGBottomRight}
            className="notFoundBottomRight"
            alt="isuranceBGBottomRight"
          />
          <div className="notFoundPageMain">
            <img
              className="noInternet"
              src={GLOBAl.noInternet}
              alt="noInternet"
            />
            <h1>Connection Lost</h1>
            <p>Please check your connection and try again</p>
            <button onClick={() => window.location.reload()}>Retry</button>
          </div>
        </section>
      </main>
    </>
  );
};

export default OfflinePage;
