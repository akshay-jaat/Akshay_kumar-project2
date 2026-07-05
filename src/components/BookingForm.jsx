import { useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  FaSearch,
  FaMapMarkerAlt,
  FaUser,
  FaChild,
  FaBed,
  FaCalendarAlt,
} from "react-icons/fa";

import "../styles/BookingForm.css";

const BookingForm = () => {

  const navigate = useNavigate();

  const [search, setSearch] = useState("");
  const [location, setLocation] = useState("");

  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const [rooms, setRooms] = useState(1);

  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");

  const handleSearch = () => {

    const params = new URLSearchParams();

    if (search) params.set("search", search);

    if (location) params.set("location", location);

    params.set("adults", adults);

    params.set("children", children);

    params.set("rooms", rooms);

    if (checkIn) params.set("checkin", checkIn);

    if (checkOut) params.set("checkout", checkOut);

    navigate(`/hotels?${params.toString()}`);

  };

  return (

    <div className="booking-container">

      <div className="booking-box">

        <div className="booking-field">

          <label>
            <FaSearch className="label-icon" />
            Search Hotel
          </label>

          <input
            type="text"
            placeholder="Search Hotel"
            value={search}
            onChange={(e)=>setSearch(e.target.value)}
          />

        </div>

        <div className="booking-field">

          <label>
            <FaMapMarkerAlt className="label-icon" />
            Location
          </label>

          <input
            type="text"
            placeholder="Location"
            value={location}
            onChange={(e)=>setLocation(e.target.value)}
          />

        </div>

        <div className="booking-counter">

          <label>
            <FaUser className="label-icon"/>
            Adults
          </label>

          <div className="counter">

            <button onClick={()=>setAdults(adults>1?adults-1:1)}>
              −
            </button>

            <span>{adults}</span>

            <button onClick={()=>setAdults(adults+1)}>
              +
            </button>

          </div>

        </div>

        <div className="booking-counter">

          <label>
            <FaChild className="label-icon"/>
            Children
          </label>

          <div className="counter">

            <button onClick={()=>setChildren(children>0?children-1:0)}>
              −
            </button>

            <span>{children}</span>

            <button onClick={()=>setChildren(children+1)}>
              +
            </button>

          </div>

        </div>

        <div className="booking-counter">

          <label>
            <FaBed className="label-icon"/>
            Rooms
          </label>

          <div className="counter">

            <button onClick={()=>setRooms(rooms>1?rooms-1:1)}>
              −
            </button>

            <span>{rooms}</span>

            <button onClick={()=>setRooms(rooms+1)}>
              +
            </button>

          </div>

        </div>

        <div className="booking-field">

          <label>
            <FaCalendarAlt className="label-icon"/>
            Check-In
          </label>

          <input
            type="date"
            value={checkIn}
            onChange={(e)=>setCheckIn(e.target.value)}
          />

        </div>

        <div className="booking-field">

          <label>
            <FaCalendarAlt className="label-icon"/>
            Check-Out
          </label>

          <input
            type="date"
            value={checkOut}
            onChange={(e)=>setCheckOut(e.target.value)}
          />

        </div>

        <button
          className="search-btn"
          onClick={handleSearch}
        >
          Search
        </button>

      </div>

    </div>

  );

};

export default BookingForm;