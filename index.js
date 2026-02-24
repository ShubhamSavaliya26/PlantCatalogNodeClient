const axios = require("axios");

const API_BASE_URL = "https://plantcatalog-shubham-g5fnfhfedghyakb8.canadacentral-01.azurewebsites.net";

const ENDPOINT = "/api/Plants";

async function getPlants() {
  try {
    const response = await axios.get(`${API_BASE_URL}${ENDPOINT}`);

    console.log("API Response received:");
    console.log(JSON.stringify(response.data, null, 2));
  } catch (error) {
    console.error("Error calling PlantCatalog API");

    if (error.response) {
      console.error("Status:", error.response.status);
      console.error("Data:", error.response.data);
    } else {
      console.error(error.message);
    }
  }
}

getPlants();