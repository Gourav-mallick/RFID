import React from "react";
import { View, Text, StyleSheet } from "react-native";
import DateTimeDisplay from "../../common/DateTimeDisplay/DateTimeDisplay";
import DumyCardButton from "../../common/Button/SecondaryButton";

export default function ReadyStep({ onCardScan }) {
  return (
    <View style={styles.container}>
      <DateTimeDisplay />
      <Text style={styles.status}>Ready to scan</Text>

      {/* Dummy Class Scan */}
      <DumyCardButton
        title="Dummy Class Scan1 "
        onPress={() => onCardScan("CLS001")} // match classId from DB
      />
      <DumyCardButton
        title="Dummy Class Scan 2"
        onPress={() => onCardScan("CLS002")} // match classId from DB
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { alignItems: "center", justifyContent: "center", padding: 20 },
  status: { fontSize: 18, fontWeight: "700", marginBottom: 20 },
});
