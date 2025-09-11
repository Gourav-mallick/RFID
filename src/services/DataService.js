// src/servics/DataServics.js
import AsyncStorage from "@react-native-async-storage/async-storage";

const API_URL = "http://192.168.1.57:3000"; // your PC IP

// List all endpoints you have in db.json
const endpoints = [
  "institution",
  "reports",
  "studentRegistrations",
  "subjectDetails",
  "rollNumbers",
  "attendance",
  "periods",
  "institutionData",
  "students",
  "classes",
  "subjects",
  "teachers",
  "login",
];

export async function fetchAllData() {
  try {
    console.log("🌐 Fetching all data from API...");

    // Fetch all endpoints in parallel
    const dataObj = {};
    await Promise.all(
      endpoints.map(async (endpoint) => {
        const res = await fetch(`${API_URL}/${endpoint}`);
        const data = await res.json();
        dataObj[endpoint] = data;
      })
    );

    console.log("✅ All data fetched from API");
    return dataObj;
  } catch (error) {
    console.log("❌ API not available, using local JSON fallback");
    return require("../data/db.json"); // fallback
  }
}

export async function saveData(value) {
  try {
    await AsyncStorage.setItem("appData", JSON.stringify(value));
    console.log("💾 Data saved locally");
  } catch (error) {
    console.error("❌ Error saving data:", error);
  }
}

export async function loadData() {
  try {
    const stored = await AsyncStorage.getItem("appData");
    return stored ? JSON.parse(stored) : null;
  } catch (error) {
    console.error("❌ Error loading data:", error);
    return null;
  }
}

