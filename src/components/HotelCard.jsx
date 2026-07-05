import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import { addToWishlist } from "../utils/wishlist";

const HotelCard = ({ hotel }) => {

  const handleWishlist = () => {

    const added = addToWishlist(hotel);

    if (added) {

      toast.success("Added to Wishlist", {

        position: "top-right",
        autoClose: 2500,

      });

    } else {

      toast.warning("Already Added to Wishlist", {

        position: "top-right",
        autoClose: 2500,

      });

    }

  };

  return (

    <div className="hotel-card">

      <img
        src={hotel.thumbnail}
        alt={hotel.name}
        className="hotel-image"
      />

      <div className="hotel-info">

        <h2>{hotel.name}</h2>

        <p className="location">
          📍 {hotel.location}
        </p>

        <div className="hotel-meta">

          <span>⭐ {hotel.rating}</span>

          <span className="price">
            ₹ {hotel.price}
          </span>

        </div>

        <div className="btn-group">

          <Link
            to={`/hotel/${hotel.id}`}
            className="details-btn"
          >
            View Details
          </Link>

          <button
            className="wish-btn"
            onClick={handleWishlist}
          >
            ❤️ Wishlist
          </button>

        </div>

      </div>

    </div>

  );

};

export default HotelCard;