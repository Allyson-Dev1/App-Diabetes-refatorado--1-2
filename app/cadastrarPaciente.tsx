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

const CadastroPaciente = () => {
  const router = useRouter();
  const windowWidth = Dimensions.get("window").width;

  const [nome, setNome] = useState("");
  const [nomeSocial, setNomeSocial] = useState("");
  const [cpf, setCpf] = useState("");
  const [dataNascimento, setDataNascimento] = useState("");
  const [numeroSUS, setNumeroSUS] = useState("");

  const handleBack = () => {
    router.back();
  };

  const handleSave = async () => {
    if (!nome.trim() || !cpf.trim() || !dataNascimento.trim() || !numeroSUS.trim()) {
      Alert.alert("Erro", "Todos os campos obrigatórios devem ser preenchidos");
      return;
    }
  
    const patientData = {
      nome,
      nomeSocial,
      cpf,
      dataNascimento,
      numeroSUS,
    };
  
    try {
      // Salva os dados no AsyncStorage
      await AsyncStorage.setItem("@paciente", JSON.stringify(patientData));
      Alert.alert("Sucesso", "Paciente cadastrado com sucesso!", [
        { text: "OK", onPress: () => router.push("/infosClinicas") },
      ]);
    } catch (error) {
      console.error("Erro ao salvar dados do paciente:", error);
      Alert.alert("Erro", "Não foi possível salvar os dados do paciente.");
    }
  };  

  const formatCPF = (text: string) => {
    const cleaned = text.replace(/\D/g, "");

    let formatted = cleaned;
    if (cleaned.length > 3) {
      formatted = cleaned.substring(0, 3) + "." + cleaned.substring(3);
    }
    if (cleaned.length > 6) {
      formatted = formatted.substring(0, 7) + "." + formatted.substring(7);
    }
    if (cleaned.length > 9) {
      formatted = formatted.substring(0, 11) + "-" + formatted.substring(11);
    }

    // Limita a 14 caracteres (incluindo pontos e hífen)
    if (formatted.length > 14) {
      formatted = formatted.substring(0, 14);
    }

    return formatted;
  };

  const formatDate = (text: string) => {
    const cleaned = text.replace(/\D/g, "");

    let formatted = cleaned;
    if (cleaned.length > 2) {
      formatted = cleaned.substring(0, 2) + "/" + cleaned.substring(2);
    }
    if (cleaned.length > 4) {
      formatted = formatted.substring(0, 5) + "/" + formatted.substring(5);
    }

    if (formatted.length > 10) {
      formatted = formatted.substring(0, 10);
    }

    return formatted;
  };

  const isFormValid = () => {
    return (
      nome.trim() !== "" &&
      cpf.trim() !== "" &&
      dataNascimento.trim() !== "" &&
      numeroSUS.trim() !== ""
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
              <Ionicons name="person-add" size={24} color="white" />
              <Text style={styles.cardTitle}>Informações Pessoais</Text>
            </View>

            <View style={styles.cardContent}>
              <View style={styles.inputGroup}>
                <Text style={styles.label}>
                  Nome Completo: <Text style={styles.required}>*</Text>
                </Text>
                <View style={styles.inputContainer}>
                  <TextInput
                    style={styles.input}
                    placeholder="Digite o nome completo"
                    placeholderTextColor="rgba(0, 0, 0, 0.3)"
                    value={nome}
                    onChangeText={setNome}
                  />
                </View>
              </View>

              <View style={styles.divider} />

              <View style={styles.inputGroup}>
                <Text style={styles.label}>Nome Social:</Text>
                <View style={styles.inputContainer}>
                  <TextInput
                    style={styles.input}
                    placeholder="Digite o nome social (se aplicável)"
                    placeholderTextColor="rgba(0, 0, 0, 0.3)"
                    value={nomeSocial}
                    onChangeText={setNomeSocial}
                  />
                </View>
              </View>

              <View style={styles.divider} />

              <View style={styles.inputGroup}>
                <Text style={styles.label}>
                  CPF: <Text style={styles.required}>*</Text>
                </Text>
                <View style={styles.inputContainer}>
                  <TextInput
                    style={styles.input}
                    placeholder="000.000.000-00"
                    placeholderTextColor="rgba(0, 0, 0, 0.3)"
                    value={cpf}
                    onChangeText={(text) => setCpf(formatCPF(text))}
                    keyboardType="numeric"
                    maxLength={14}
                  />
                  <Ionicons
                    name="card"
                    size={24}
                    color="#666"
                    style={styles.inputIcon}
                  />
                </View>
              </View>

              <View style={styles.divider} />

              <View style={styles.inputGroup}>
                <Text style={styles.label}>
                  Data de Nascimento: <Text style={styles.required}>*</Text>
                </Text>
                <View style={styles.inputContainer}>
                  <TextInput
                    style={styles.input}
                    placeholder="DD/MM/AAAA"
                    placeholderTextColor="rgba(0, 0, 0, 0.3)"
                    value={dataNascimento}
                    onChangeText={(text) => setDataNascimento(formatDate(text))}
                    keyboardType="numeric"
                    maxLength={10}
                  />
                  <Ionicons
                    name="calendar"
                    size={24}
                    color="#666"
                    style={styles.inputIcon}
                  />
                </View>
              </View>

              <View style={styles.divider} />

              <View style={styles.inputGroup}>
                <Text style={styles.label}>
                  Número do SUS: <Text style={styles.required}>*</Text>
                </Text>
                <View style={styles.inputContainer}>
                  <TextInput
                    style={styles.input}
                    placeholder="Digite o número do cartão SUS"
                    placeholderTextColor="rgba(0, 0, 0, 0.3)"
                    value={numeroSUS}
                    onChangeText={setNumeroSUS}
                    keyboardType="numeric"
                  />
                  <Ionicons
                    name="medical"
                    size={24}
                    color="#666"
                    style={styles.inputIcon}
                  />
                </View>
                <Text style={styles.helperText}>
                  O cartão SUS possui 15 dígitos numéricos
                </Text>
              </View>
            </View>
          </View>

          <View style={styles.buttonContainer}>
            <ButtonWithIcon
              title="Salvar Cadastro"
              iconName="save"
              onPress={handleSave}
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
    backgroundColor: "#4CAF50",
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
    marginBottom: 5,
  },
  label: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#555",
    marginBottom: 8,
  },
  required: {
    color: "#F44336",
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
  inputIcon: {
    paddingRight: 12,
  },
  helperText: {
    fontSize: 12,
    color: "#666",
    marginTop: 4,
    marginLeft: 4,
  },
  divider: {
    height: 1,
    backgroundColor: "#e0e0e0",
    marginVertical: 15,
  },
  buttonContainer: {
    alignItems: "center",
    marginTop: 10,
    marginBottom: 30,
    width: "100%",
  },
});

export default CadastroPaciente;
