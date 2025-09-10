import React, { createContext, useState, useEffect } from "react";
import { fetchAllData, saveData, loadData } from "../services/DataService";
import { checkInternetConnection } from "../utils/checkInternet";

export const DataContext = createContext();

export const DataProvider = ({ children }) => {
  const [appData, setAppData] = useState(null);
{/*
  useEffect(() => {
     const initData = async () => {
      const isOnline = await checkInternetConnection();
      let data;

      if (isOnline) {
        console.log("🌐 Online: fetching data from API");
        data = await fetchAllData();
        await saveData(data); // save locally
      } else {
        console.log("📴 Offline: loading data from storage");
        data = await loadData();
      }

      setAppData(data);
    };

    initData();
  }, []);
*/ }
useEffect(() => {
    const loadLocal = async () => {
      const data = await loadData(); // only load local
      setAppData(data); // null if nothing saved
    };
    loadLocal();
  }, []);

  
  return (
    <DataContext.Provider value={{ appData, setAppData }}>
      {children}
    </DataContext.Provider>
  );
};
