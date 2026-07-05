import { Link } from "react-router-dom";
import BookingForm from "../components/BookingForm";
import "../styles/Home.css";

const Home = () => {
  return (
    <div className="home">

      <section className="hero">

        <div className="overlay">

          <h1>Welcome to HotelStays</h1>

          <p>
            Discover Luxury Hotels Across India
          </p>

          <Link
            to="/hotels"
            className="hero-btn"
          >
            Explore Hotels
          </Link>

        </div>

      </section>

      <BookingForm />

      <section className="home-content">

        <h2>Why Choose HotelStays?</h2>

        <div className="features">

          <div className="feature-card">

            <h3>🏨 500+ Hotels</h3>

            <p>
              Explore hundreds of luxury hotels across India at the best prices.
            </p>

          </div>

          <div className="feature-card">

            <h3>⭐ Best Ratings</h3>

            <p>
              Stay at highly rated hotels trusted by thousands of travellers.
            </p>

          </div>

          <div className="feature-card">

            <h3>💰 Best Deals</h3>

            <p>
              Get exclusive offers and affordable prices every day.
            </p>

          </div>

        </div>

      </section>

    </div>
  );
};

export default Home;