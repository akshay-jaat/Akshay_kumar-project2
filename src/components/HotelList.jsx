import HotelCard from "./HotelCard";

const HotelList = ({ hotels }) => {

  return (

    <div className="hotel-grid">

      {hotels.map((hotel) => (

        <HotelCard
          key={hotel.id}
          hotel={hotel}
        />

      ))}

    </div>

  );

};

export default HotelList;