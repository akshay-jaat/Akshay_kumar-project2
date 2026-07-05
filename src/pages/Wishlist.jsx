import { useEffect, useState } from "react";

import {
  getWishlist,
  removeFromWishlist,
} from "../utils/wishlist";

import "../styles/Wishlist.css";

const Wishlist = () => {

  const [wishlist, setWishlist] = useState([]);

  useEffect(() => {
    setWishlist(getWishlist());
  }, []);

  const handleRemove = (id) => {
    removeFromWishlist(id);
    setWishlist(getWishlist());
  };

  if (wishlist.length === 0) {
    return (
      <div className="empty-page">
        <h1>❤️ Wishlist is Empty</h1>
      </div>
    );
  }

  return (

    <div className="wishlist-container">

      {wishlist.map((hotel) => (

        <div
          className="wishlist-card"
          key={hotel.id}
        >

          <img
            src={hotel.thumbnail}
            alt={hotel.name}
          />

          <h2>{hotel.name}</h2>

          <p>{hotel.location}</p>

          <h3>⭐ {hotel.rating}</h3>

          <h2>₹ {hotel.price}</h2>

          <button
            onClick={() => handleRemove(hotel.id)}
          >
            Remove
          </button>

        </div>

      ))}

    </div>

  );
};

export default Wishlist;