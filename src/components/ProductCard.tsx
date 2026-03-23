import React from "react";
import { View, Text, StyleSheet, Image } from "react-native";

interface Props {
  product: {
    id: number;
    name: string;
    price: number;
    image: string;
  };
}

const ProductCard = ({ product }: Props) => (
  <View style={styles.card}>
    <Image source={{ uri: product.image }} style={styles.image} />
    <Text style={styles.name}>{product.name}</Text>
    <Text style={styles.price}>${product.price}</Text>
  </View>
);

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    borderRadius: 10,
    padding: 12,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    alignItems: "center",
  },
  image: {
    width: "100%",
    height: 100,          // ✅ altura fija para uniformidad
    resizeMode: "contain", // ✅ ajusta sin deformar
    borderRadius: 8,
    marginBottom: 8,
  },
  name: {
    fontWeight: "bold",
    fontSize: 16,
    textAlign: "center",
  },
  price: {
    color: "#4CAF50",
    fontSize: 14,
    marginTop: 4,
    textAlign: "center",
  },
});

export default ProductCard;