import React from "react";
import { View, Text, FlatList, StyleSheet } from "react-native";
import { daftarPertemuan } from "../data/jadwalData";
import CardItem from "../components/CardItem";

export default function DaftarPertemuanScreen() {
  const renderItem = ({ item }) => (
    <CardItem
      title={`${item.matkul} — Pertemuan ${item.pertemuanKe}`}
      subtitle={`${item.topik} • ${item.tanggal}`}
    />
  );

  return (
    <View style={styles.container}>
      <Text style={styles.pageTitle}>Daftar Pertemuan</Text>

      <View style={styles.phoneFrame}>
        <View style={styles.phoneHeader}>
          <View style={styles.cameraDot} />
          <Text style={styles.phoneTitle}>Daftar Pertemuan</Text>
        </View>

        <View style={styles.content}>
          <FlatList
            data={daftarPertemuan}
            renderItem={renderItem}
            keyExtractor={(item) => item.id}
            ItemSeparatorComponent={() => <View style={styles.separator} />}
            ListHeaderComponent={() => (
              <View style={styles.listHeader}>
                <Text style={styles.listHeaderTitle}>Daftar Pertemuan</Text>
                <Text style={styles.listHeaderText}>
                  Total {daftarPertemuan.length} pertemuan • Semester Ganjil
                </Text>
              </View>
            )}
            ListEmptyComponent={() => (
              <View style={styles.emptyBox}>
                <Text style={styles.emptyText}>
                  Data pertemuan masih kosong.
                </Text>
              </View>
            )}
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
  separator: {
    height: 2,
  },
  listHeader: {
    backgroundColor: "#E3D0BE",
    padding: 15,
    borderRadius: 18,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#D1B79F",
  },
  listHeaderTitle: {
    fontSize: 16,
    fontWeight: "800",
    color: "#3F3028",
  },
  listHeaderText: {
    fontSize: 13,
    color: "#705F52",
    marginTop: 3,
  },
  emptyBox: {
    padding: 20,
    backgroundColor: "#E8D8C8",
    borderRadius: 16,
    alignItems: "center",
  },
  emptyText: {
    color: "#705F52",
    fontSize: 14,
  },
  listContent: {
    paddingBottom: 18,
  },
});