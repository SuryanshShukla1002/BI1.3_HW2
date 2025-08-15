import express from "express";
const app = express();
import connectDb from "./db/db.connect.js";
import cors from "cors";
import Hotel from "./models/hotel.model.js";


connectDb();
app.use(cors());
app.use(express.json());

const newHotel = {
  name: "New Hotel 1",
  category: "Resort",
  location: "222 Main Street, Sheen Town",
  rating: 3.5,
  reviews: [],
  website: "https://sunset-example.com",
  phoneNumber: "+1299655890",
  checkInTime: "2:00 PM",
  checkOutTime: "11:00 AM",
  amenities: [
    "Room Service",
    "Horse riding",
    "Boating",
    "Kids Play Area",
    "Bar",
  ],
  priceRange: "$$$$ (61+)",
  reservationsNeeded: true,
  isParkingAvailable: true,
  isWifiAvailable: true,
  isPoolAvailable: true,
  isSpaAvailable: true,
  isRestaurantAvailable: true,
  photos: [
    "https://example.com/hotel2-photo1.jpg",
    "https://example.com/hotel2-photo2.jpg",
  ],
};

async function addNewData(newHotel) {
  const data = new Hotel(newHotel);
  const hotelSavedData = await data.save();
  return hotelSavedData;
}
// addNewData(newHotel);

app.post("/hotels", async (req, res) => {
  try {
    const savedHotel = await addNewData(req.body);
    res.status(201).json({
      message: "Successfully added new hotel data",
      hotel: savedHotel,
    });
  } catch (error) {
    res.status(500).json({ error: "Unable to add new hotel data" });
  }
});

// Question - 3
async function readAllHotels() {
  try {
    const readAllHotel = await Hotel.find();
    return readAllHotel;
  } catch (error) {
    throw error;
  }
}
// readAllHotels();
app.get("/hotels", async (req, res) => {
  try {
    const hotelread = await readAllHotels();
    if (hotelread.length != 0) {
      res.json(hotelread);
    } else {
      res.status(401).json({ error: "No hotel found" });
    }
  } catch (error) {
    res.status(500).json({ error: "Unable to fetch data" });
  }
});

// Question - 4
async function readHotelByName(hotelName) {
  try {
    const readByName = await Hotel.findOne({ name: hotelName });
    return readByName;
  } catch (error) {
    throw error;
  }
}
// readHotelByName("Lake View");
app.get("/hotels/:hotelName", async (req, res) => {
  try {
    const hotalName = await readHotelByName(req.params.hotelName);
    if (hotalName.length != 0) {
      res.json(hotalName);
    } else {
      res.status(401).json({ error: "No name hotel found" });
    }
  } catch (error) {
    res.status(500).json({ error: "Unable to fetch data" });
  }
});

// Question - 5
async function offersParkingSpaceHotel(offersparking) {
  try {
    const offerParking = await Hotel.find({
      isParkingAvailable: offersparking,
    });
    console.log(
      "function to read all hotels which offers parking space",
      offerParking
    );
  } catch (error) {
    throw error;
  }
}
// offersParkingSpaceHotel(true);

// Question - 6
async function hotelRestaurantAvailable(restaurantAvalabale) {
  try {
    const isRestaurantAvailable = await Hotel.find({
      isRestaurantAvailable: restaurantAvalabale,
    });
    console.log(
      "function to read all hotels which has restaurant available",
      isRestaurantAvailable
    );
  } catch (error) {
    throw error;
  }
}

// hotelRestaurantAvailable(true);

// Question - 7
async function hotelCategory(categoryAvailable) {
  try {
    const isCategory = await Hotel.find({ category: categoryAvailable });
    return isCategory;
  } catch (error) {
    throw error;
  }
}
// hotelCategory("Mid-Range");
app.get("/hotels/category/:hotelCategory", async (req, res) => {
  try {
    const categoryRead = await hotelCategory(req.params.hotelCategory);
    if (categoryRead.length != 0) {
      res.json(categoryRead);
    } else {
      res.status(401).json({ error: "No hotel category same found" });
    }
  } catch (error) {
    res.status(500).json({ error: "Unable to fetch data" });
  }
});

// Question - 8
async function readHotelByPrice(priceRangess) {
  try {
    const readByPriceRange = await Hotel.find({ priceRange: priceRangess });
    console.log("function to read all hotels by price range", readByPriceRange);
  } catch (error) {
    throw error;
  }
}
// readHotelByPrice("$$$$ (61+)");

// Question - 9
async function readHotelByRating(ratingRange) {
  try {
    const hotleByRating = await Hotel.find({ rating: ratingRange });
    return hotleByRating;
  } catch (error) {
    throw error;
  }
}
// readHotelByRating(4);
app.get("/hotels/rating/:hotelRating", async (req, res) => {
  try {
    const ratinghotel = await readHotelByRating(req.params.hotelRating);
    if (ratinghotel.length != 0) {
      res.json(ratinghotel);
    } else {
      res.status(401).json({ error: "No hotel phone same found" });
    }
  } catch (error) {
    res.status(500).json({ error: "Unable to fetch data" });
  }
});

// Question - 10
async function readHotelByPhone(phone) {
  try {
    const phoneNumberss = await Hotel.findOne({ phoneNumber: phone });
    return phoneNumberss;
  } catch (error) {
    throw error;
  }
}
// readHotelByPhone(1299655890);
app.get("/hotels/directory/:phoneNumber", async (req, res) => {
  try {
    const hotelPhoneRead = await readHotelByPhone(req.params.phoneNumber);
    if (hotelPhoneRead.length != 0) {
      res.json(hotelPhoneRead);
    } else {
      res.status(401).json({ error: "No hotel phone same found" });
    }
  } catch (error) {
    res.status(500).json({ error: "Unable to fetch data" });
  }
});

// ******----***********
// BE2.3_HW2_Assignment
// Question 1

async function updateHotelOnId(hotelId, dataUpdate) {
  try {
    const updatedhotelId = await Hotel.findByIdAndUpdate(
      { _id: hotelId },
      dataUpdate,
      { new: true }
    );
    return updatedhotelId;
  } catch (error) {
    throw error;
  }
}
// updateHotelOnId("688d47200ac22d4de234e382", { checkOutTime: "11:00 AM" });

app.post("/hotels/rating/:ratingId", async (req, res) => {
  try {
    const updatedRating = await updateHotelOnId(req.params.ratingId, req.body);
    if (updatedRating) {
      res
        .status(201)
        .json({
          message: "Successfully updated the hotel data",
          rating: updatedRating,
        });
    } else {
      res.status(404).json({ error: "Unable to update the hotel data" });
    }
  } catch (error) {
    res.status(500).json({ error: "Unable to fetch the data" });
  }
});

// Question 2
async function updateHotelName(hotelName, dataUpdate) {
  try {
    const updatedHotelName = await Hotel.findOneAndUpdate(
      { name: hotelName },
      dataUpdate,
      { new: true }
    );
    console.log(
      "function that accepts a hotel name and an object with updated data",
      updatedHotelName
    );
  } catch (error) {
    throw error;
  }
}
// updateHotelName("Sunset Resort", { rating: 4.2 });

// Question 3
async function updateHotelPhone(hotelPhone, dataUpdate) {
  try {
    const updatedPhone = await Hotel.findOneAndUpdate(
      { phoneNumber: hotelPhone },
      dataUpdate,
      { new: true }
    );
    console.log("function that accepts a hotel's phone number", updatedPhone);
  } catch (error) {
    throw error;
  }
}
// updateHotelPhone("+1299655890", { phoneNumber: +1997687392 });

async function deleteHotelById(hotelID) {
  try {
    const deletedId = await Hotel.findByIdAndDelete(hotelID);
    console.log(
      "function that accepts a hotel ID and deletes the hotel data",
      deletedId
    );
  } catch (error) {
    console.log("Error in deleting the hotel data", error);
  }
}
app.use("/hotels/delete/:deleteId", async (req, res) => {
  try {
    const deleteIdAPI = await deleteHotelById(req.params.deleteId);
    res.status(200).json({ message: "Successfully deleted the Id", movie: deleteIdAPI });
  } catch (error) {
    res.status(500).json({ error: "Failed to delete a movie" });
  }
});
// deleteHotelById("688cec8a2e5f04f1cab39cac");

async function deleteHotelByPhoneNumber(hotelPhoneNumber) {
  try {
    const deleteHotelPhone = await Hotel.findOneAndDelete({
      phoneNumber: hotelPhoneNumber,
    });
    console.log(
      "function that accepts a hotel's phone number and deletes the hotel data",
      deleteHotelPhone
    );
  } catch (error) {
    console.log("Error in deleting the hotel data", error);
  }
}
// deleteHotelByPhoneNumber("+1299655890");
const PORT = 3000;
app.listen(PORT, () => {
  console.log("Server is listening on", PORT);
});
