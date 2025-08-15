import { useState } from "react";

const HotelForm = () => {
  const [fomdata, setFomdata] = useState({
    name: "",
    category: "",
    location: "",
    rating: "",
    reviews: "",
    website: "",
    phoneNumber: "",
    checkInTime: "",
    checkOutTime: "",
    amenities: "",
    priceRange: "",
    reservationsNeeded: false,
    isParkingAvailable: false,
    isWifiAvailable: false,
    isPoolAvailable: false,
    isSpaAvailable: false,
    isRestaurantAvailable: false,
    photos: "",
  });

  const onforSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch("http://localhost:3000/hotels", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(fomdata),
      });
      if (!res.ok) {
        throw "Failed to fetch the data";
      }
      const data = await res.json();
      console.log(data);
    } catch (error) {
      console.log(error);
    }
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFomdata((prevState) => ({
      ...prevState,
      [name]:
        type === "checkbox"
          ? checked
          : name === "rating" || name === "phoneNumber"
          ? parseInt(value)
          : value,
    }));
  };
  return (
    <>
      <main>
        <h2>Add a new Hotel</h2>
        <form onSubmit={onforSubmit}>
          <label htmlFor="">Name:</label>
          <br />
          <input
            type="text"
            name="name"
            value={fomdata.name}
            onChange={handleChange}
          />
          <br />
          <br />
          <label htmlFor="">Category:</label>{" "}
          <select
            name="category"
            value={fomdata.category}
            onChange={handleChange}
          >
            <option value="Budget">Budget</option>
            <option value="Mid-Range">Mid-Range</option>
            <option value="Luxury">Luxury</option>
            <option value="Boutique">Boutique</option>
            <option value="Resort">Resort</option>
            <option value="Other">Other</option>
          </select>
          <br />
          <br />
          <label htmlFor="">Location:</label>
          <br />
          <input
            type="text"
            name="location"
            value={fomdata.location}
            onChange={handleChange}
          />
          <br />
          <br />
          <label htmlFor="">Rating:</label>
          <br />
          <input
            type="number"
            name="rating"
            value={fomdata.rating}
            onChange={handleChange}
          />
          <br />
          <br />
          <label htmlFor="">Reviews:</label>
          <br />
          <input
            type="text"
            name="reviews"
            value={fomdata.reviews}
            onChange={handleChange}
          />
          <br />
          <br />
          <label htmlFor="">Website:</label>
          <br />
          <input
            type="text"
            name="website"
            value={fomdata.website}
            onChange={handleChange}
          />
          <br />
          <br />
          <label htmlFor="">phoneNumber:</label>
          <br />
          <input
            type="number"
            name="phoneNumber"
            value={fomdata.phoneNumber}
            onChange={handleChange}
          />
          <br />
          <br />
          <label htmlFor="">checkInTime:</label>
          <br />
          <input
            type="text"
            name="checkInTime"
            value={fomdata.checkInTime}
            onChange={handleChange}
          />
          <br />
          <br />
          <label htmlFor="">checkOutTime:</label>
          <br />
          <input
            type="text"
            name="checkOutTime"
            value={fomdata.checkOutTime}
            onChange={handleChange}
          />
          <br />
          <br />
          <label htmlFor="">amenities:</label>
          <br />
          <input
            type="text"
            name="amenities"
            value={fomdata.amenities}
            onChange={handleChange}
          />
          <br />
          <br />
          <label htmlFor="">priceRange:</label>{" "}
          <select
            type="text"
            name="priceRange"
            value={fomdata.priceRange}
            onChange={handleChange}
          >
            <option value="$$ (11-30)">$$ (11-30)</option>
            <option value="$$$ (31-60)">$$$ (31-60)</option>
            <option value="$$$$ (61+)">$$$$ (61+)</option>
            <option value="Other">Other</option>
          </select>
          <br />
          <br />
          <label htmlFor="">ReservationsNeeded:</label>{" "}
          <input
            type="checkbox"
            name="reservationsNeeded"
            checked={fomdata.reservationsNeeded}
            onChange={handleChange}
          />
          <br />
          <br />
          <label htmlFor="">IsParkingAvailable:</label>{" "}
          <input
            type="checkbox"
            name="isParkingAvailable"
            checked={fomdata.isParkingAvailable}
            onChange={handleChange}
          />
          <br />
          <br />
          <label htmlFor="">IsWifiAvailable:</label>{" "}
          <input
            type="checkbox"
            name="isWifiAvailable"
            checked={fomdata.isWifiAvailable}
            onChange={handleChange}
          />
          <br />
          <br />
          <label htmlFor="">IsPoolAvailable:</label>{" "}
          <input
            type="checkbox"
            name="isPoolAvailable"
            checked={fomdata.isPoolAvailable}
            onChange={handleChange}
          />
          <br />
          <br />
          <label htmlFor="">IsSpaAvailable:</label>{" "}
          <input
            type="checkbox"
            name="isSpaAvailable"
            checked={fomdata.isSpaAvailable}
            onChange={handleChange}
          />
          <br />
          <br />
          <label htmlFor="">IsRestaurantAvailable:</label>{" "}
          <input
            type="checkbox"
            name="isRestaurantAvailable"
            checked={fomdata.isRestaurantAvailable}
            onChange={handleChange}
          />
          <br />
          <br />
          <label htmlFor="">photos:</label>
          <br />
          <input
            type="text"
            name="photos"
            value={fomdata.photos}
            onChange={handleChange}
          />
          <br />
          <br />
          <input type="submit" value="Submit" />
        </form>
      </main>
    </>
  );
};
export default HotelForm;
