// import React from "react";
// import "./UmrahBookSteps.css";

// const steps = [
//   {
//     num: "01",
//     title: "Book Your Flight",
//     note: "We use Braintree, a subsidiary of PayPal, to make payments safe and secure.",
//   },
//   {
//     num: "02",
//     title: "Book Your Hotel",
//     note: "We use Braintree, a subsidiary of PayPal, to make payments safe and secure.",
//   },
//   {
//     num: "03",
//     title: "Your Transfer",
//     note: "We use Braintree, a subsidiary of PayPal, to make payments safe and secure.",
//   },
//   {
//     num: "04",
//     title: "Book Extras",
//     note: "We use Braintree, a subsidiary of PayPal, to make payments safe and secure.",
//   },
// ];

// const UmrahBookSteps = () => {
//   return (
//     <section className="ums">
//       <div className="ums__head">
//         <h2 className="ums__title">How to Book Your Umrah?</h2>
//         <p className="ums__subtitle">Get the best umrah plan from us.</p>
//       </div>
//       <div className="umsStep1">
//         <div className="ums__line">
//           {steps.map((s, i) => (
//             <React.Fragment key={s.num}>
//               <div className="ums__node">
//                 <div className="ums__badge">{s.num}</div>
//               </div>
//               {i !== steps.length - 1 && <div className="ums__connector" />}
//             </React.Fragment>
//           ))}
//         </div>

//         <div className="umsStep2">
//           <div className="ums__row ums__row--titles">
//             {steps.map((s) => (
//               <h3 key={s.num} className="ums__stepTitle">
//                 {s.title}
//               </h3>
//             ))}
//           </div>

//           <div className="ums__row ums__row--notes">
//             {steps.map((s) => (
//               <p key={s.num} className="ums__note">
//                 {s.note}
//               </p>
//             ))}
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default UmrahBookSteps;

import React from "react";
import "./UmrahBookSteps.css";

const steps = [
  {
    num: "01",
    title: "Book Your Flight",
    note: "We use Braintree, a subsidiary of PayPal, to make payments safe and secure.",
  },
  {
    num: "02",
    title: "Book Your Hotel",
    note: "We use Braintree, a subsidiary of PayPal, to make payments safe and secure.",
  },
  {
    num: "03",
    title: "Your Transfer",
    note: "We use Braintree, a subsidiary of PayPal, to make payments safe and secure.",
  },
  {
    num: "04",
    title: "Book Extras",
    note: "We use Braintree, a subsidiary of PayPal, to make payments safe and secure.",
  },
];

const UmrahBookSteps = () => {
  return (
    <section className="ums">
      <div className="ums__head">
        <h2 className="ums__title">How to Book Your Umrah?</h2>
        <p className="ums__subtitle">Get the best umrah plan from us.</p>
      </div>
      <div className="umsStep1">
        <div className="ums__line">
          {steps.map((s, i) => (
            <React.Fragment key={s.num}>
              <div className="ums__node">
                <div className="ums__badge">{s.num}</div>
              </div>
              {i !== steps.length - 1 && <div className="ums__connector" />}
            </React.Fragment>
          ))}
        </div>

        <div className="umsStep2">
          {steps.map((s) => (
            <div className="ums__step" key={s.num}>
              <h3 className="ums__stepTitle">{s.title}</h3>
              <p className="ums__note">{s.note}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default UmrahBookSteps;
