import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getHotels } from "../services/api";
import "../styles/Details.css";

const HotelDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [hotel, setHotel] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchHotel();
  }, [id]);

  const fetchHotel = async () => {
    try {
      setLoading(true);

      
      const response = await fetch(
        "https://demohotelsapi.pythonanywhere.com/hotels?limit=500&skip=0"
      );

      const result = await response.json();

      const foundHotel = result.data.find(
        (item) => item.id === Number(id)
      );

      setHotel(foundHotel);

      setLoading(false);

    } catch (err) {
      console.log(err);
      setLoading(false);
    }
  };

  if (loading) {
    return <h2 style={{ textAlign: "center", marginTop: "50px" }}>Loading...</h2>;
  }

  if (!hotel) {
    return <h2 style={{ textAlign: "center", marginTop: "50px" }}>Hotel Not Found</h2>;
  }

  return (
    <div className="details-container">

      <img
        src={hotel.thumbnail}
        alt={hotel.name}
      />

      <div className="details-content">

        <h1>{hotel.name}</h1>

        <h3>📍 {hotel.location}</h3>

        <h2>⭐ {hotel.rating}</h2>

        <h2>₹ {hotel.price}</h2>

        <p>
          Enjoy a luxurious stay with premium rooms,
          modern facilities, free Wi-Fi, delicious food,
          swimming pool and 24x7 room service.
        </p>

        <button
          className="book-btn"
          onClick={() => alert("Booking Feature Coming Soon")}
        >
          Book Now
        </button>

        <button
          className="back-btn"
          onClick={() => navigate(-1)}
        >
          Go Back
        </button>

      </div>

    </div>
  );
};

export default HotelDetails;