import React from "react";
import { View, Text, StyleSheet } from "react-native";

export default function CardItem({ title, subtitle }) {
  return (
    <View style={styles.card}>
      <Text style={styles.cardTitle}>{title}</Text>
      <Text style={styles.cardSubtitle}>{subtitle}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#FFF7EE",
    borderWidth: 1,
    borderColor: "#D7C2AE",
    borderRadius: 18,
    paddingVertical: 13,
    paddingHorizontal: 16,
    marginBottom: 11,
    shadowColor: "#7A5A44",
    shadowOpacity: 0.13,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
    elevation: 3,
  },
  cardTitle: {
    fontSize: 15,
    fontWeight: "800",
    color: "#3F3028",
    marginBottom: 5,
  },
  cardSubtitle: {
    fontSize: 13,
    color: "#705F52",
    lineHeight: 18,
  },
});