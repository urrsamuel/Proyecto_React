import React from "react";
import { View, FlatList, StyleSheet, TouchableOpacity } from "react-native";
import ProductCard from "../components/ProductCard";

const products = [
  { id: 1, name: "Manzana Roja", price: 2500, image: "https://img.icons8.com/color/96/apple.png" },
  { id: 2, name: "Banano", price: 1800, image: "https://img.icons8.com/color/96/banana.png" },
  { id: 3, name: "Leche", price: 3500, image: "https://img.icons8.com/color/96/milk-bottle.png" },
  { id: 4, name: "Pan", price: 2000, image: "https://img.icons8.com/color/96/bread.png" },
  { id: 5, name: "Huevos", price: 12000, image: "https://img.icons8.com/color/96/eggs.png" },
  { id: 6, name: "Arroz", price: 4500, image: "https://img.icons8.com/color/96/rice-bowl.png" },
  { id: 7, name: "Tomate", price: 3000, image: "https://img.icons8.com/color/96/tomato.png" },
  { id: 8, name: "Queso", price: 8000, image: "https://img.icons8.com/color/96/cheese.png" },
  { id: 9, name: "Agua", price: 1500, image: "https://img.icons8.com/color/96/water-bottle.png" },
  { id: 10, name: "Café", price: 7000, image: "https://img.icons8.com/color/96/coffee.png" },
];

const ProductListScreen = ({ navigation }: any) => {
  return (
    <View style={styles.container}>
      <FlatList
        data={products}
        keyExtractor={(item) => item.id.toString()}
        numColumns={2} // ✅ muestra en dos columnas
        columnWrapperStyle={{ justifyContent: "space-between" }} // ✅ distribuye columnas
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.cardWrapper} // ✅ asegura que cada tarjeta tenga espacio uniforme
            onPress={() => navigation.navigate("ProductDetail", { product: item })}
          >
            <ProductCard product={item} />
          </TouchableOpacity>
        )}
        contentContainerStyle={{ paddingBottom: 16 }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0f8525",
    padding: 12,
  },
  cardWrapper: {
    flex: 1, // ✅ cada tarjeta ocupa el mismo ancho dentro de la fila
    margin: 6,
  },
});

export default ProductListScreen;