import React, { useContext } from "react";
import { View, FlatList, Text, StyleSheet, TouchableOpacity } from "react-native";
import CartItem from "../components/CartItem";
import ButtonPrimary from "../components/ButtonPrimary";
import { CartContext } from "../Context/CartContext";

const CartScreen = () => {
  const { cart, removeFromCart } = useContext(CartContext);

    const total = cart.reduce((sum: number, item: { price: number; quantity: number }) => {
  return sum + item.price * item.quantity;}, 0);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🛒 Carrito de Compras</Text>

      <FlatList
        data={cart}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View>
            <CartItem item={item} />
            <TouchableOpacity onPress={() => removeFromCart(item.id)}>
              <Text style={styles.remove}>❌ Eliminar</Text>
            </TouchableOpacity>
          </View>
        )}
      />

      <Text style={styles.total}>Total: ${total}</Text>
      <ButtonPrimary
        title="Finalizar compra ✅"
        onPress={() => alert("Compra realizada con éxito")}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#daffd2",
    padding: 16,
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#4CAF50",
    marginBottom: 12,
    textAlign: "center",
  },
  total: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#FFC107",
    marginVertical: 20,
    textAlign: "center",
  },
  remove: {
    color: "red",
    textAlign: "center",
    marginVertical: 4,
  },
});

export default CartScreen;