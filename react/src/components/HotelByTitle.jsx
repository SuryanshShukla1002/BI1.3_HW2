import useFetch from "../useFetch";

const HotelByTitle = ({ name }) => {
  const { data, loading, error } = useFetch(
    `http://localhost:3000/hotels/${name}`
  );

  return (
    <>
      <div>
        <h1>{data?.name}</h1>
        <p>
          <b>Location: </b>
          {data?.location}
        </p>
        <p>
          <b>Rating: </b>
          {data?.rating}
        </p>
        <p>
          <b>Price Range: </b>
          {data?.priceRange}
        </p>
      </div>
    </>
  );
};
export default HotelByTitle;
