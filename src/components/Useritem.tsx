import React from "react";
import { StyleSheet } from "react-native";
import { Card, Text } from "react-native-paper";

const UserItem = ({ user }: any) => {
  return (
    <Card style={styles.card}>
      <Card.Title title={user.nombre} subtitle={user.email} />
      {user.creadoEn && (
        <Card.Content>
          <Text style={styles.date}>
            {new Date(user.creadoEn).toLocaleString()}
          </Text>
        </Card.Content>
      )}
    </Card>
  );
};

const styles = StyleSheet.create({
  card: { marginVertical: 8, elevation: 3 },
  date: { fontStyle: "italic", color: "#555", marginTop: 6 },
});

export default UserItem;