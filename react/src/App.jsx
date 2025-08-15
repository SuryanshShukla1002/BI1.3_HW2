import Hotel from "./components/Hotel";
import HotelByTitle from "./components/HotelByTitle";
import HotelForm from "./components/HotelForm";

const App = () => {
  return (
    <main>
      <HotelForm />
      <Hotel />
      <HotelByTitle name="New Hotel 1" />
    </main>
  );
};
export default App;
