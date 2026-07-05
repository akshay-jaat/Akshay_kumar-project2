import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";

import HotelList from "../components/HotelList";
import Pagination from "../components/Pagination";
import Loader from "../components/Loader";

import { getHotels } from "../services/api";

import "../styles/Hotels.css";

const Hotels = () => {

  const [hotels, setHotels] = useState([]);
  const [loading, setLoading] = useState(true);
  const [current, setCurrent] = useState(0);
  const [error, setError] = useState("");

  const [searchParams] = useSearchParams();

  const [search, setSearch] = useState("");
  const [location, setLocation] = useState("");
  const [sortBy, setSortBy] = useState("");

  useEffect(() => {

    setSearch(searchParams.get("search") || "");

    setLocation(searchParams.get("location") || "");

  }, [searchParams]);

  useEffect(() => {

    fetchHotels();

  }, [current]);

  const fetchHotels = async () => {

    try {

      setLoading(true);

      const result = await getHotels(current);

      setHotels(result.data);

      setLoading(false);

    } catch (err) {

      console.log(err);

      setError("Unable to Load Hotels");

      setLoading(false);

    }

  };

  const filteredHotels = useMemo(() => {

    let data = [...hotels];

    if (search) {

      data = data.filter((hotel) => {

        const text = `
          ${hotel.name || ""}
          ${hotel.location || ""}
          ${hotel.city || ""}
          ${hotel.country || ""}
        `
          .toLowerCase();

        return text.includes(search.toLowerCase());

      });

    }

    if (location) {

      data = data.filter((hotel) => {

        const place = `
          ${hotel.location || ""}
          ${hotel.city || ""}
          ${hotel.country || ""}
        `
          .toLowerCase();

        return place.includes(location.toLowerCase());

      });

    }

    if (sortBy === "rating") {

      data.sort((a, b) => b.rating - a.rating);

    }

    if (sortBy === "price-low") {

      data.sort((a, b) => Number(a.price) - Number(b.price));

    }

    if (sortBy === "price-high") {

      data.sort((a, b) => Number(b.price) - Number(a.price));

    }

    return data;

  }, [hotels, search, location, sortBy]);

  if (loading) return <Loader />;

  if (error) return <h2>{error}</h2>;

  return (

    <div className="hotels-page">

      <div className="filter-bar">

        <input
          className="search-box"
          type="text"
          placeholder="🔍 Search Hotel"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <input
          className="search-box"
          type="text"
          placeholder="📍 Location"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
        />

        <select
          className="sort-select"
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
        >

          <option value="">
            Sort By
          </option>

          <option value="rating">
            Highest Rating
          </option>

          <option value="price-low">
            Price : Low → High
          </option>

          <option value="price-high">
            Price : High → Low
          </option>

        </select>

      </div>

      {filteredHotels.length === 0 ? (

        <div
          style={{
            textAlign: "center",
            marginTop: "80px",
            fontSize: "26px",
            fontWeight: "600",
            color: "#3C1A47",
          }}
        >
          😔 No Hotels Found
        </div>

      ) : (

        <HotelList hotels={filteredHotels} />

      )}

      <Pagination
        current={current}
        setCurrent={setCurrent}
      />

    </div>

  );

};

export default Hotels;