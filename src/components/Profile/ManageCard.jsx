/* eslint-disable react/prop-types */
import { GLOBAl } from "../../config/constants";

const ManageCard = () => {
  return (
    <div className="profileTransactionHistory">
      <h3>Manage Cards</h3>
      <div className="profileSavedCardsContainer">
        <div className="savedCardBlue">
          <div className="chipVisa">
            <img src={GLOBAl.chipCard} alt="chip" />
            <img src={GLOBAl.visaCard} alt="Visa" />
          </div>
          <div className="savedCardNumber">**** **** **** 1234</div>
          <div className="savedCardName">Nabegha Qazi</div>
          <div className="savedCardValditiyMain">
            <div className="savedCardValidity">
              <h3>Valid Date</h3>
              <p>12/25</p>
            </div>
            <div className="savedCardValidityDelete">
              <i className="fa-solid fa-trash"></i>
            </div>
          </div>
        </div>
        <div className="savedCardOrange">
          <div className="chipVisa">
            <img src={GLOBAl.chipCard} alt="chip" />
            <img src={GLOBAl.visaCard} alt="Visa" />
          </div>
          <div className="savedCardNumber">**** **** **** 4567</div>
          <div className="savedCardName">Farhan Tariq</div>
          <div className="savedCardValditiyMain">
            <div className="savedCardValidity">
              <h3>Valid Date</h3>
              <p>06/25</p>
            </div>
            <div className="savedCardValidityDelete">
              <i className="fa-solid fa-trash"></i>
            </div>
          </div>
        </div>
      </div>
      <div className="profileAddCardMain">
        <button>Add New Card</button>
      </div>
    </div>
  );
};

export default ManageCard;