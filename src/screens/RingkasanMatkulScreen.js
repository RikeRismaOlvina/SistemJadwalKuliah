import React from "react";
import { View, Text, ScrollView, StyleSheet } from "react-native";
import { mataKuliah } from "../data/jadwalData";
import CardItem from "../components/CardItem";

export default function RingkasanMatkulScreen() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.pageTitle}>Ringkasan Matkul</Text>

      <View style={styles.phoneFrame}>
        <View style={styles.phoneHeader}>
          <View style={styles.cameraDot} />
          <Text style={styles.phoneTitle}>Jadwal Kuliah</Text>
        </View>

        <View style={styles.content}>
          <Text style={styles.sectionTitle}>Mata Kuliah Semester Ini</Text>

          {mataKuliah.map((item) => (
            <CardItem
              key={item.id}
              title={item.nama}
              subtitle={`${item.kode} • ${item.sks} SKS • ${item.dosen}`}
            />
          ))}
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingTop: 48,
    paddingHorizontal: 18,
    paddingBottom: 110,
    alignItems: "center",
    backgroundColor: "#EFE4D6",
  },
  pageTitle: {
    fontSize: 25,
    lineHeight: 34,
    fontWeight: "800",
    color: "#3F3028",
    marginBottom: 18,
    paddingTop: 2,
    textAlign: "center",
  },
  phoneFrame: {
    width: "100%",
    maxWidth: 430,
    minHeight: 560,
    borderWidth: 2,
    borderColor: "#C8AD95",
    borderRadius: 32,
    backgroundColor: "#F3E7D8",
    overflow: "hidden",
  },
  phoneHeader: {
    height: 44,
    borderBottomWidth: 1,
    borderBottomColor: "#D7C2AE",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#E8D8C8",
  },
  cameraDot: {
    position: "absolute",
    left: 24,
    width: 9,
    height: 9,
    borderRadius: 5,
    backgroundColor: "#B99B82",
  },
  phoneTitle: {
    fontSize: 15,
    fontWeight: "800",
    color: "#6F513B",
  },
  content: {
    padding: 14,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: "800",
    color: "#3F3028",
    marginBottom: 14,
  },
});