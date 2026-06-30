import React from "react";
import { View, Text, SectionList, StyleSheet } from "react-native";
import { jadwalPerHari } from "../data/jadwalData";
import CardItem from "../components/CardItem";

export default function JadwalHarianScreen() {
  const renderItem = ({ item }) => (
    <CardItem
      title={item.matkul}
      subtitle={`${item.ruangan} • ${item.jam}`}
    />
  );

  return (
    <View style={styles.container}>
      <Text style={styles.pageTitle}>Jadwal Mingguan</Text>

      <View style={styles.phoneFrame}>
        <View style={styles.phoneHeader}>
          <View style={styles.cameraDot} />
          <Text style={styles.phoneTitle}>Jadwal Mingguan</Text>
        </View>

        <View style={styles.content}>
          <Text style={styles.sectionTitle}>Jadwal Kuliah Mingguan</Text>

          <SectionList
            sections={jadwalPerHari}
            renderItem={renderItem}
            keyExtractor={(item) => item.id}
            renderSectionHeader={({ section }) => (
              <View style={styles.dayHeader}>
                <Text style={styles.dayHeaderText}>{section.title}</Text>
              </View>
            )}
            stickySectionHeadersEnabled={false}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.listContent}
          />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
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
    flex: 1,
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
    flex: 1,
    padding: 14,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: "800",
    color: "#3F3028",
    marginBottom: 14,
  },
  dayHeader: {
    backgroundColor: "#E3D0BE",
    borderWidth: 1,
    borderColor: "#D1B79F",
    paddingVertical: 11,
    paddingHorizontal: 14,
    marginBottom: 10,
    marginTop: 6,
    borderRadius: 16,
  },
  dayHeaderText: {
    fontSize: 15,
    fontWeight: "900",
    color: "#3F3028",
  },
  listContent: {
    paddingBottom: 18,
  },
});