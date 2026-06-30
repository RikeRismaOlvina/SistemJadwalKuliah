import React, { useState } from "react";
import {
  SafeAreaView,
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
} from "react-native";

import RingkasanMatkulScreen from "./src/screens/RingkasanMatkulScreen";
import DaftarPertemuanScreen from "./src/screens/DaftarPertemuanScreen";
import JadwalHarianScreen from "./src/screens/JadwalHarianScreen";

export default function App() {
  const [activePage, setActivePage] = useState("ringkasan");

  const renderPage = () => {
    if (activePage === "ringkasan") {
      return <RingkasanMatkulScreen />;
    }

    if (activePage === "pertemuan") {
      return <DaftarPertemuanScreen />;
    }

    return <JadwalHarianScreen />;
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#EFE4D6" />

      {renderPage()}

      <View style={styles.bottomNav}>
        <TouchableOpacity
          style={[
            styles.navButton,
            activePage === "ringkasan" && styles.activeNavButton,
          ]}
          onPress={() => setActivePage("ringkasan")}
        >
          <Text
            style={[
              styles.navText,
              activePage === "ringkasan" && styles.activeNavText,
            ]}
          >
            Ringkasan
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.navButton,
            activePage === "pertemuan" && styles.activeNavButton,
          ]}
          onPress={() => setActivePage("pertemuan")}
        >
          <Text
            style={[
              styles.navText,
              activePage === "pertemuan" && styles.activeNavText,
            ]}
          >
            Pertemuan
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.navButton,
            activePage === "jadwal" && styles.activeNavButton,
          ]}
          onPress={() => setActivePage("jadwal")}
        >
          <Text
            style={[
              styles.navText,
              activePage === "jadwal" && styles.activeNavText,
            ]}
          >
            Jadwal
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#EFE4D6",
  },
  bottomNav: {
    position: "absolute",
    left: 18,
    right: 18,
    bottom: 18,
    backgroundColor: "#F7EFE5",
    borderRadius: 24,
    padding: 8,
    flexDirection: "row",
    gap: 8,
    shadowColor: "#7A5A44",
    shadowOpacity: 0.22,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 5 },
    elevation: 7,
  },
  navButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 18,
    alignItems: "center",
    backgroundColor: "#E8D8C8",
  },
  activeNavButton: {
    backgroundColor: "#9B7257",
  },
  navText: {
    fontSize: 13,
    fontWeight: "700",
    color: "#6F5B4D",
  },
  activeNavText: {
    color: "#FFF8EF",
  },
});