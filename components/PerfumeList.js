import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  Image,
  FlatList,
  StyleSheet,
  ActivityIndicator,
  SafeAreaView,
} from "react-native";

const PerfumeList = () => {
  const [perfumes, setPerfumes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://6864c98c5b5d8d03397e47c1.mockapi.io/perfume")
      .then((res) => res.json())
      .then((data) => {
        setPerfumes(data);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching perfumes:", error);
        setLoading(false);
      });
  }, []);

  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <Image source={{ uri: item.image }} style={styles.image} />
      <Text style={styles.name}>{item.perfumeName}</Text>
      <Text style={styles.description}>{item.perfumeDescription}</Text>
      <Text style={styles.price}>${item.price}</Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      {loading ? (
        <ActivityIndicator size="large" color="#0000ff" />
      ) : (
        <FlatList
          numColumns={2}
          data={perfumes}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
        />
      )}
    </SafeAreaView>
  );
};

export default PerfumeList;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "stretch", // or remove alignItems entirely
  },
  card: {
    flex: 1, // 👈 ensures equal width
    margin: 10,
    padding: 15,
    backgroundColor: "#fff",
    borderRadius: 10,
  },
  image: {
    width: "100%",
    height: 200,
    resizeMode: "contain",
  },
  name: {
    fontSize: 18,
    fontWeight: "bold",
  },
  description: {
    fontSize: 14,
    color: "#666",
    marginVertical: 5,
  },
  price: {
    fontSize: 16,
    color: "#333",
  },
});
