"use client";

import { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  Dimensions,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from "react-native";
import { useRouter } from "expo-router";
import { colors } from "@/styles/colors";
import { Ionicons } from "@expo/vector-icons";
import ButtonWithIcon from "@/components/Button";
import AsyncStorage from "@react-native-async-storage/async-storage";

const Exames = () => {
  const router = useRouter();
  const windowWidth = Dimensions.get("window").width;

  const [glicemia, setGlicemia] = useState("");
  const [dataGlicemia, setDataGlicemia] = useState("");
  const [hemoglobina, setHemoglobina] = useState("");
  const [dataHemoglobina, setDataHemoglobina] = useState("");

  const handleRegister = async () => {
    if (!glicemia.trim() || !dataGlicemia.trim() || !hemoglobina.trim() || !dataHemoglobina.trim()) {
      Alert.alert("Erro", "Todos os campos devem ser preenchidos.");
      return;
    }
  
    const examsData = {
      glicemia,
      dataGlicemia,
      hemoglobina,
      dataHemoglobina,
    };
  
    try {
      // Adiciona os exames ao AsyncStorage
      await AsyncStorage.mergeItem("@paciente", JSON.stringify({ examsData }));
      Alert.alert("Sucesso", "Exames registrados com sucesso!", [
        { text: "OK", onPress: () => router.back() },
      ]);
    } catch (error) {
      console.error("Erro ao salvar exames:", error);
      Alert.alert("Erro", "Não foi possível salvar os exames.");
    }
  };  

  const handleBack = () => {
    router.back();
  };

  const isFormValid = () => {
    return (
      glicemia.trim() !== "" &&
      dataGlicemia.trim() !== "" &&
      hemoglobina.trim() !== "" &&
      dataHemoglobina.trim() !== ""
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={{ flex: 1 }}
      >
        <ScrollView contentContainerStyle={styles.scrollContent}>
          <View
            style={[styles.card, { width: windowWidth > 600 ? "90%" : "95%" }]}
          >
            <View style={styles.cardHeader}>
              <Ionicons name="water" size={24} color="white" />
              <Text style={styles.cardTitle}>Glicemia Capilar</Text>
            </View>

            <View style={styles.cardContent}>
              <View style={styles.inputGroup}>
                <Text style={styles.label}>Valor da Glicemia (mg/dl):</Text>
                <View style={styles.inputContainer}>
                  <TextInput
                    style={styles.input}
                    placeholder="Ex: 100"
                    placeholderTextColor="rgba(0, 0, 0, 0.3)"
                    value={glicemia}
                    onChangeText={setGlicemia}
                    keyboardType="numeric"
                  />
                  <Text style={styles.inputUnit}>mg/dl</Text>
                </View>
              </View>

              <View style={styles.divider} />

              <View style={styles.inputGroup}>
                <Text style={styles.label}>Data da Consulta:</Text>
                <View style={styles.inputContainer}>
                  <TextInput
                    style={styles.input}
                    placeholder="DD/MM/AAAA"
                    placeholderTextColor="rgba(0, 0, 0, 0.3)"
                    value={dataGlicemia}
                    onChangeText={setDataGlicemia}
                  />
                  <Ionicons
                    name="calendar"
                    size={24}
                    color="#666"
                    style={styles.inputIcon}
                  />
                </View>
              </View>

              <View style={styles.infoBox}>
                <Ionicons
                  name="information-circle"
                  size={20}
                  color="#2196F3"
                  style={styles.infoIcon}
                />
                <Text style={styles.infoText}>
                  Valores normais de glicemia em jejum: entre 70 e 99 mg/dl
                </Text>
              </View>
            </View>
          </View>

          <View
            style={[styles.card, { width: windowWidth > 600 ? "90%" : "95%" }]}
          >
            <View style={[styles.cardHeader, { backgroundColor: "#4CAF50" }]}>
              <Ionicons name="fitness" size={24} color="white" />
              <Text style={styles.cardTitle}>Hemoglobina Glicada</Text>
            </View>

            <View style={styles.cardContent}>
              <View style={styles.inputGroup}>
                <Text style={styles.label}>Valor da Hemoglobina (%):</Text>
                <View style={styles.inputContainer}>
                  <TextInput
                    style={styles.input}
                    placeholder="Ex: 5.7"
                    placeholderTextColor="rgba(0, 0, 0, 0.3)"
                    value={hemoglobina}
                    onChangeText={setHemoglobina}
                    keyboardType="numeric"
                  />
                  <Text style={styles.inputUnit}>%</Text>
                </View>
              </View>

              <View style={styles.divider} />

              <View style={styles.inputGroup}>
                <Text style={styles.label}>Data da Consulta:</Text>
                <View style={styles.inputContainer}>
                  <TextInput
                    style={styles.input}
                    placeholder="DD/MM/AAAA"
                    placeholderTextColor="rgba(0, 0, 0, 0.3)"
                    value={dataHemoglobina}
                    onChangeText={setDataHemoglobina}
                  />
                  <Ionicons
                    name="calendar"
                    size={24}
                    color="#666"
                    style={styles.inputIcon}
                  />
                </View>
              </View>

              <View style={styles.infoBox}>
                <Ionicons
                  name="information-circle"
                  size={20}
                  color="#4CAF50"
                  style={styles.infoIcon}
                />
                <Text style={styles.infoText}>
                  Valores normais de hemoglobina glicada: abaixo de 5.7%
                </Text>
              </View>
            </View>
          </View>

          <View style={styles.buttonContainer}>
            <ButtonWithIcon
              title="Registrar Exames"
              iconName="save"
              onPress={handleRegister}
              backgroundColor={colors.darkBlue500}
              width={windowWidth > 600 ? "60%" : "90%"}
              disabled={!isFormValid()}
            />
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8f9fa",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 20,
    paddingTop: 40,
    backgroundColor: "#fff",
    borderBottomWidth: 1,
    borderBottomColor: "#e0e0e0",
  },
  backButton: {
    padding: 8,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#333",
    textAlign: "center",
  },
  scrollContent: {
    alignItems: "center",
    paddingVertical: 20,
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 12,
    marginBottom: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    overflow: "hidden",
  },
  cardHeader: {
    backgroundColor: "#2196F3",
    padding: 15,
    flexDirection: "row",
    alignItems: "center",
  },
  cardTitle: {
    color: "white",
    fontSize: 18,
    fontWeight: "bold",
    marginLeft: 10,
  },
  cardContent: {
    padding: 15,
  },
  inputGroup: {
    marginBottom: 15,
  },
  label: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#555",
    marginBottom: 8,
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    backgroundColor: "#fff",
  },
  input: {
    flex: 1,
    padding: 12,
    fontSize: 16,
  },
  inputUnit: {
    paddingRight: 12,
    fontSize: 16,
    color: "#666",
    fontWeight: "bold",
  },
  inputIcon: {
    paddingRight: 12,
  },
  divider: {
    height: 1,
    backgroundColor: "#e0e0e0",
    marginVertical: 15,
  },
  infoBox: {
    backgroundColor: "#f5f5f5",
    borderRadius: 8,
    padding: 12,
    marginTop: 10,
    flexDirection: "row",
    alignItems: "center",
  },
  infoIcon: {
    marginRight: 8,
  },
  infoText: {
    fontSize: 14,
    color: "#666",
    flex: 1,
  },
  buttonContainer: {
    alignItems: "center",
    marginTop: 10,
    marginBottom: 30,
    width: "100%",
  },
});

export default Exames;
