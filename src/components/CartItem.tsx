import React, { useContext } from "react";
import { View, Text, StyleSheet, Image, TouchableOpacity } from "react-native";
import { CartContext } from "../Context/CartContext";

const CartItem = ({ item }: any) => {
  const { increaseQuantity, decreaseQuantity } = useContext(CartContext);

  return (
    <View style={styles.card}>
      <Image source={{ uri: item.image }} style={styles.image} />
      <View style={styles.info}>
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.price}>${item.price} x {item.quantity}</Text>
        <View style={styles.controls}>
          <TouchableOpacity onPress={() => decreaseQuantity(item.id)}>
            <Text style={styles.button}>➖</Text>
          </TouchableOpacity>
          <Text style={styles.quantity}>{item.quantity}</Text>
          <TouchableOpacity onPress={() => increaseQuantity(item.id)}>
            <Text style={styles.button}>➕</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    backgroundColor: "#fff",
    borderRadius: 10,
    padding: 12,
    marginVertical: 8,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  image: { width: 60, height: 60, borderRadius: 8, marginRight: 12 },
  info: { flex: 1, justifyContent: "center" },
  name: { fontWeight: "bold", fontSize: 16 },
  price: { color: "#4CAF50", fontSize: 14, marginTop: 4 },
  controls: { flexDirection: "row", alignItems: "center", marginTop: 6 },
  button: { fontSize: 20, paddingHorizontal: 10, color: "#4CAF50" },
  quantity: { fontSize: 16, fontWeight: "bold", marginHorizontal: 8 },
});

export default CartItem;