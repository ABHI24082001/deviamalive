import React from "react";
import { TouchableOpacity, StyleSheet, Text } from "react-native";

type Props = {
  onPress: () => void;
};

const ScrollNudge: React.FC<Props> = ({ onPress }) => {
  return (
    <TouchableOpacity
      style={styles.container}
      onPress={onPress}
      activeOpacity={0.8}
    >
      <Text style={{ color: "#fff", fontSize: 12 }}>Swipe to view more</Text>
    </TouchableOpacity>
  );
};

export default React.memo(ScrollNudge);

const styles = StyleSheet.create({
  container: {
    position: "absolute",
    margin: 20,
    marginBottom: 40,
    right: 10,
    bottom: 10,
    backgroundColor: "#000",
    padding: 10,
    borderRadius: 20,
  },
});