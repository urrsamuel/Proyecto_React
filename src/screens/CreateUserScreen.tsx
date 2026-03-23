import React, { useState } from "react";
import { View, StyleSheet, Alert } from "react-native";
import { TextInput, Button } from "react-native-paper";
import { createUsers } from "../services/userService";

const CreateUserScreen = ({ navigation }: any) => {
  const [nombre, setNombre] = useState("");
  const [email, setEmail] = useState("");

  const handleCreate = async () => {
    try {
      await createUsers({ nombre, email });
      Alert.alert("✅ Éxito", "Usuario creado");
      navigation.goBack();
    } catch (e) {
      Alert.alert("❌ Error", "No se pudo crear el usuario");
    }
  };

  return (
    <View style={styles.container}>
      <TextInput
        label="Nombre"
        value={nombre}
        onChangeText={setNombre}
        style={styles.input}
      />
      <TextInput
        label="Email"
        value={email}
        onChangeText={setEmail}
        style={styles.input}
        keyboardType="email-address"
      />
      <Button mode="contained" onPress={handleCreate}>
        Crear
      </Button>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, justifyContent: "center", backgroundColor: "#0b3e15" },
  input: { marginBottom: 12 },
 });
 
export default CreateUserScreen;