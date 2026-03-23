import React, { useContext } from "react";
import { View, Text, StyleSheet, Image } from "react-native";
import ButtonPrimary from "../components/ButtonPrimary";
import { CartContext } from "../Context/CartContext";

const ProductDetailScreen = ({ route }: any) => {
  const { product } = route.params;
  const { addToCart } = useContext(CartContext);

  return (
    <View style={styles.container}>
      <Image source={{ uri: product.image }} style={styles.image} />
      <Text style={styles.name}>{product.name}</Text>
      <Text style={styles.price}>${product.price}</Text>
      <Text style={styles.description}>
        Producto fresco y de calidad, ideal para tu minimercado digital.
      </Text>
      <ButtonPrimary
        title="Agregar al carrito 🛒"
        onPress={() => addToCart(product)}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000000",
    padding: 20,
    alignItems: "center",
  },
  image: {
    width: 150,
    height: 150,
    borderRadius: 12,
    marginBottom: 20,
  },
  name: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#4CAF50",
    marginBottom: 10,
  },
  price: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#FFC107",
    marginBottom: 20,
  },
  description: {
    fontSize: 14,
    color: "#555",
    textAlign: "center",
    marginBottom: 30,
  },
});

export default ProductDetailScreen;