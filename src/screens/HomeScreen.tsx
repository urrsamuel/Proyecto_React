import React from "react";
import { View, Text, StyleSheet, Image } from "react-native";
import ButtonPrimary from "../components/ButtonPrimary";

const HomeScreen = ({ navigation }: any) => {
  return (
    <View style={styles.container}>

      <Image
        source={{ uri: "https://img.icons8.com/color/96/shopping-cart.png" }}
        style={styles.logo}
      />

      <Text style={styles.titulo}>Bienvenido a tu Minimercado Digital</Text>

      <ButtonPrimary
        title="Ver usuarios 🥦"
        onPress={() => navigation.navigate("UserList")}
      />
      <ButtonPrimary
        title="Inicio 🏠"
        onPress={() => navigation.navigate("Home")}
      />
      <ButtonPrimary
        title="Lista De Productos 🏠"
        onPress={() => navigation.navigate("ProductList")}
      />
      <ButtonPrimary
        title="Crear Usuario 👤"
        onPress={() => navigation.navigate("CreateUser")}
      />
      <ButtonPrimary
        title="Carrito de Compras 🛒"
        onPress={() => navigation.navigate("Cart")}
      />

    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#013101", 
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  logo: {
    width: 200,
    height: 200,
    marginBottom: 50,
  },
  titulo: {
    fontSize: 40,
    fontWeight: "bold",
    color: "#4CAF50", 
    marginBottom: 30,
    textAlign: "center",
  },
});

export default HomeScreen;