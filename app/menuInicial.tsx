"use client";
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  Dimensions,
  TouchableOpacity,
} from "react-native";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

const MenuInicial = () => {
  const router = useRouter();
  const windowWidth = Dimensions.get("window").width;

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Sistema de Gestão de Pacientes</Text>
        <Text style={styles.subtitle}>Selecione uma opção para continuar</Text>
      </View>

      <View style={styles.menuContainer}>
        <TouchableOpacity
          style={[
            styles.menuCard,
            { width: windowWidth > 600 ? "45%" : "90%" },
          ]}
          onPress={() => router.push("/cadastrarPaciente")}
        >
          <View style={[styles.iconContainer, { backgroundColor: "#4CAF50" }]}>
            <Ionicons
              name="person-add"
              size={windowWidth > 600 ? 40 : 30}
              color="white"
            />
          </View>
          <Text style={styles.cardTitle}>Cadastrar Paciente</Text>
          <Text style={styles.cardDescription}>
            Adicione novos pacientes ao sistema com informações completas
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.menuCard,
            { width: windowWidth > 600 ? "45%" : "90%" },
          ]}
          onPress={() => router.push("/acompanhamento")}
        >
          <View style={[styles.iconContainer, { backgroundColor: "#2196F3" }]}>
            <Ionicons
              name="clipboard"
              size={windowWidth > 600 ? 40 : 30}
              color="white"
            />
          </View>
          <Text style={styles.cardTitle}>Acompanhamento</Text>
          <Text style={styles.cardDescription}>
            Visualize e atualize informações de pacientes em tratamento
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8f9fa",
  },
  header: {
    padding: 20,
    paddingTop: 40,
    alignItems: "center",
    backgroundColor: "#fff",
    borderBottomWidth: 1,
    borderBottomColor: "#e0e0e0",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 8,
    textAlign: "center",
  },
  subtitle: {
    fontSize: 16,
    color: "#666",
    textAlign: "center",
  },
  menuContainer: {
    flex: 1,
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-evenly",
    alignItems: "center",
    padding: 20,
  },
  menuCard: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 20,
    marginVertical: 10,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    minHeight: 200,
    justifyContent: "center",
  },
  iconContainer: {
    width: 70,
    height: 70,
    borderRadius: 35,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 15,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 10,
    color: "#333",
    textAlign: "center",
  },
  cardDescription: {
    fontSize: 14,
    color: "#666",
    textAlign: "center",
    paddingHorizontal: 10,
  },
  footer: {
    padding: 15,
    alignItems: "center",
    borderTopWidth: 1,
    borderTopColor: "#e0e0e0",
  },
  footerText: {
    color: "#999",
    fontSize: 12,
  },
});

export default MenuInicial;
