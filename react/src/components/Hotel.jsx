import { useState } from "react";
import useFetch from "../useFetch";

const Hotel = () => {
  const { data, loading, error } = useFetch("http://localhost:3000/hotels");
  const [successMessage, setSuccessMessage] = useState("");
  const handleDelete = async (hotelId) => {
    try {
      const res = await fetch(
        `http://localhost:3000/hotels/delete/${hotelId}`,
        {
          method: "DELETE",
        }
      );

      if (!res.ok) {
        throw "Failed to fetch Data";
      }
      const data = res.json();
      if (data) {
        setSuccessMessage("Hotel deleted Successfully");
        window.location.reload();
      }
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <>
      <div>
        <h1>All Hotels</h1>
        <ul>
          {data?.map((hotel) => (
            <li key={hotel._id}>
              {hotel.name}{" "}
              <button onClick={() => handleDelete(hotel._id)}>Delete</button>
            </li>
          ))}
        </ul>
        <p>{successMessage}</p>
      </div>
    </>
  );
};
export default Hotel;
