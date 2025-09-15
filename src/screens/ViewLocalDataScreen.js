import React, { useEffect, useState } from "react";
import { View, Text, ScrollView, StyleSheet } from "react-native";
import { getTableData } from "../services/DataServiceLocal";

const ViewLocalDataScreen = () => {
  const [data, setData] = useState({});

  useEffect(() => {
    const load = async () => {
      const tables = ["institutes", "classes", "students"];
      const result = {};
      for (const t of tables) {
        result[t] = await getTableData(t);
      }
      setData(result);
    };
    load();
  }, []);

  return (
    <ScrollView style={styles.container}>
      {Object.keys(data).map((table) => (
        <View key={table} style={styles.tableBlock}>
          <Text style={styles.heading}>{table.toUpperCase()}</Text>
          {data[table].length === 0 ? (
            <Text>No data</Text>
          ) : (
            data[table].map((row, idx) => (
              <Text key={idx}>{JSON.stringify(row)}</Text>
            ))
          )}
        </View>
      ))}
    </ScrollView>
  );
};

export default ViewLocalDataScreen;

const styles = StyleSheet.create({
  container: { flex: 1, padding: 10 },
  tableBlock: { marginBottom: 20, borderBottomWidth: 1, paddingBottom: 10 },
  heading: { fontWeight: "bold", fontSize: 16, marginBottom: 5 },
});
