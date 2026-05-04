import 'dotenv/config';
import { getListings } from "./services/sheets.js";

async function test() {
  try {
    const listings = await getListings();
    console.log("LISTINGS:", listings);
  } catch (error) {
    console.error("TEST FAILED:", error.message);
    if (error.response) {
      console.error("API ERROR DATA:", error.response.data);
    }
  }
}

test();