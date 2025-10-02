import React from "react";
import { View, TouchableOpacity, StyleSheet } from "react-native";
import { useRouter } from "expo-router";
import Icon from "react-native-vector-icons/FontAwesome5";
import Text from "../Text";
import { colors } from "@/styles/colors";

type HeaderProps = {
  route: string;
};

const Header = ({ route }: HeaderProps) => {
  const router = useRouter();

  const isHomeScreen = route === "index";

  return (
    <View style={styles.container}>
      {!isHomeScreen && (
        <TouchableOpacity
          onPress={() => router.back()}
          style={styles.backButton}
        >
          <Icon name="arrow-left" size={28} color={colors.darkBlue500} />
        </TouchableOpacity>
      )}
      <Text style={styles.title}>HealthManager</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    padding: 14,
    backgroundColor: "#f8f8f8",
    justifyContent: "space-between",
    borderBottomColor: "#ccc",
    borderBottomWidth: 1,
    position: "relative",
  },
  backButton: {
    backgroundColor: colors.softblue500,
    borderRadius: 6,
    paddingHorizontal: 12,
    paddingVertical: 7,
    shadowColor: "#ccc",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
    elevation: 5,
    justifyContent: "center",
    alignItems: "center",
    position: "absolute",
    zIndex: 10,
  },
  title: {
    flex: 1,
    fontSize: 38,
    fontWeight: "bold",
    color: colors.darkBlue500,
    textAlign: "center",
  },
});

export default Header;
