import Navbar from "../navbar/Navbar";
import "./SignUp.css";
import Footer from "../footer/Footer";

const Callback = () => {
  return (
    <>
      <main className="signUp-page">
        <section className="signUppage">
          <header className="headernav">
            <Navbar />
          </header>
        </section>
        <h2  className="text-center">Callback Page Testing</h2>
        <div className="footerPart">
          <Footer />
        </div>
      </main>
    </>
  );
};

export default Callback;
