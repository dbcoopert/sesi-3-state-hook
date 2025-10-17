import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ImageBackground,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function LabuanBajoScreen() {
  const [count, setCount] = useState(1);
  const price = 10000;

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <ImageBackground
          source={{ uri: "https://source.unsplash.com/800x600/?labuanbajo" }}
          style={styles.headerImage}
          imageStyle={{
            borderBottomLeftRadius: 30,
            borderBottomRightRadius: 30,
          }}
        >
          <View style={styles.headerTop}>
            <TouchableOpacity style={styles.backButton}>
              <Ionicons name="arrow-back" size={22} color="white" />
            </TouchableOpacity>
            <View style={styles.tempContainer}>
              <Ionicons name="sunny-outline" size={18} color="white" />
              <Text style={styles.tempText}>24°C</Text>
            </View>
          </View>

          <View style={styles.headerTextContainer}>
            <Text style={styles.title}>Labuan Bajo</Text>
            <Text style={styles.subtitle}>
              From crystal-clear waters to breathtaking sunsets, Labuan Bajo is
              calling!
            </Text>
          </View>
        </ImageBackground>

        <View style={styles.card}>
          <View style={styles.countryRow}>
            <Text style={styles.flag}>🇮🇩</Text>
            <Text style={styles.country}>Indonesia</Text>
          </View>

          <Text style={styles.sectionTitle}>
            Discover the Beauty of Labuan Bajo
          </Text>

          <View style={styles.reviewBox}>
            <Text style={styles.reviewBy}>By Rifqi starboy</Text>
            <Text style={styles.reviewText}>
              Wow amazing yahh, best experience in my life very very worth it! I
              like it! Very good very well.
            </Text>
          </View>

          <TouchableOpacity style={styles.viewAllButton}>
            <Text style={styles.viewAllText}>View All</Text>
          </TouchableOpacity>
        </View>

        {/* Recommendation */}
        <View style={styles.recommendationContainer}>
          <Text style={styles.recommendationTitle}>Recommendation in Bajo</Text>

          <View style={styles.recommendationCard}>
            <ImageBackground
              source={{ uri: "https://source.unsplash.com/600x400/?phinisi" }}
              style={styles.recommendationImage}
              imageStyle={{ borderRadius: 15 }}
            />
            <Text style={styles.recommendationName}>
              Phinisi Luxury Private Trip
            </Text>
            <Text style={styles.recommendationDesc}>
              Complimentary pick-up & adventure boat
            </Text>
          </View>
        </View>
      </ScrollView>

      <View style={styles.bottomBar}>
        <View style={styles.counterContainer}>
          <TouchableOpacity
            style={styles.counterButton}
            onPress={() => setCount(count > 1 ? count - 1 : 1)}
          >
            <Text style={styles.counterText}>-</Text>
          </TouchableOpacity>
          <Text style={styles.count}>{count}</Text>
          <TouchableOpacity
            style={[styles.counterButton, styles.counterPlus]}
            onPress={() => setCount(count + 1)}
          >
            <Text style={[styles.counterText, { color: "white" }]}>+</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.totalContainer}>
          <Text style={styles.totalLabel}>Total Amount</Text>
          <Text style={styles.totalPrice}>
            ${(price * count).toLocaleString()}
          </Text>
        </View>
      </View>

      <TouchableOpacity style={styles.bookButton}>
        <Text style={styles.bookText}>Book Now</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f2f2f2",
  },
  headerImage: {
    height: 380,
    width: "100%",
    justifyContent: "space-between",
  },
  headerTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginHorizontal: 20,
    marginTop: 10,
  },
  backButton: {
    backgroundColor: "rgba(0,0,0,0.3)",
    padding: 8,
    borderRadius: 20,
  },
  tempContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(0,0,0,0.3)",
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 20,
  },
  tempText: {
    color: "white",
    marginLeft: 5,
    fontWeight: "500",
  },
  headerTextContainer: {
    paddingHorizontal: 20,
    marginBottom: 40,
  },
  title: {
    color: "white",
    fontSize: 30,
    fontWeight: "bold",
  },
  subtitle: {
    color: "white",
    marginTop: 5,
    lineHeight: 20,
  },
  card: {
    backgroundColor: "white",
    borderRadius: 25,
    padding: 20,
    marginHorizontal: 15,
    marginTop: -30,
    elevation: 5,
  },
  countryRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 10,
  },
  flag: {
    fontSize: 20,
  },
  country: {
    fontSize: 16,
    color: "#333",
    fontWeight: "600",
    marginLeft: 5,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 10,
  },
  reviewBox: {
    backgroundColor: "#f7f7f7",
    padding: 12,
    borderRadius: 15,
  },
  reviewBy: {
    fontStyle: "italic",
    color: "#777",
  },
  reviewText: {
    color: "#444",
    marginTop: 5,
    lineHeight: 18,
  },
  viewAllButton: {
    alignSelf: "center",
    marginTop: 12,
    backgroundColor: "#f6e8b8",
    paddingVertical: 8,
    paddingHorizontal: 25,
    borderRadius: 20,
  },
  viewAllText: {
    color: "#333",
    fontWeight: "600",
  },
  recommendationContainer: {
    paddingHorizontal: 20,
    marginTop: 15,
  },
  recommendationTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 10,
  },
  recommendationCard: {
    backgroundColor: "white",
    borderRadius: 20,
    padding: 15,
    elevation: 3,
  },
  recommendationImage: {
    height: 160,
    borderRadius: 15,
  },
  recommendationName: {
    fontSize: 16,
    fontWeight: "600",
    marginTop: 10,
  },
  recommendationDesc: {
    color: "#666",
    fontSize: 13,
    marginTop: 3,
  },
  bottomBar: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "white",
    paddingHorizontal: 25,
    paddingVertical: 15,
    borderTopLeftRadius: 25,
    borderTopRightRadius: 25,
    elevation: 10,
  },
  counterContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  counterButton: {
    backgroundColor: "#fde3c9",
    width: 35,
    height: 35,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  counterPlus: {
    backgroundColor: "#ff7b00",
  },
  counterText: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#333",
  },
  count: {
    fontSize: 18,
    fontWeight: "bold",
    marginHorizontal: 12,
  },
  totalContainer: {
    alignItems: "flex-end",
  },
  totalLabel: {
    fontSize: 13,
    color: "#888",
  },
  totalPrice: {
    fontSize: 18,
    fontWeight: "bold",
  },
  bookButton: {
    backgroundColor: "#ff7b00",
    marginHorizontal: 25,
    marginBottom: 25,
    marginTop: 10,
    paddingVertical: 15,
    borderRadius: 30,
    elevation: 5,
  },
  bookText: {
    color: "white",
    fontSize: 18,
    textAlign: "center",
    fontWeight: "bold",
  },
});
