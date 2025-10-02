"use client";

import { useState } from "react";
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  SafeAreaView,
  Dimensions,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { useRouter } from "expo-router";
import { colors } from "@/styles/colors";
import { Ionicons } from "@expo/vector-icons";
import ButtonWithIcon from "@/components/Button";

const AcompanhamentoExample = () => {
  const [susId, setSusId] = useState("");
  const router = useRouter();
  const windowWidth = Dimensions.get("window").width;

  const handleSearch = () => {
    console.log("Buscando paciente com ID SUS:", susId);
    if (susId.trim()) {
      router.push(`/idPaciente?id=${susId}`);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={styles.formContainer}
      >
        <View
          style={[styles.card, { width: windowWidth > 600 ? "70%" : "90%" }]}
        >
          <View style={styles.iconContainer}>
            <Ionicons
              name="search"
              size={windowWidth > 600 ? 40 : 30}
              color="white"
            />
          </View>

          <Text style={styles.cardTitle}>Busca de Paciente</Text>

          <Text style={styles.label}>
            Insira a identificação do SUS do Paciente
          </Text>

          <TextInput
            style={[styles.input, { width: windowWidth > 600 ? "80%" : "90%" }]}
            placeholder="Digite o ID SUS"
            placeholderTextColor="rgba(0, 0, 0, 0.5)"
            keyboardType="numeric"
            value={susId}
            onChangeText={setSusId}
          />

          {/* Using the new ButtonWithIcon component */}
          <ButtonWithIcon
            title="Buscar"
            iconName="search-outline"
            onPress={handleSearch}
            disabled={!susId.trim()}
            backgroundColor={colors.darkBlue500}
          />

          <Text style={styles.helperText}>
            O número do SUS possui 15 dígitos e pode ser encontrado no cartão do
            paciente
          </Text>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8f9fa",
  },
  formContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 20,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  iconContainer: {
    width: 70,
    height: 70,
    borderRadius: 35,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 15,
    backgroundColor: "#2196F3",
  },
  cardTitle: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 20,
    color: "#333",
    textAlign: "center",
  },
  label: {
    fontSize: 16,
    marginBottom: 15,
    color: "#555",
    textAlign: "center",
  },
  input: {
    height: 60,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    paddingHorizontal: 15,
    fontSize: 18,
    backgroundColor: "#fff",
    marginBottom: 20,
  },
  helperText: {
    fontSize: 14,
    color: "#666",
    textAlign: "center",
    marginTop: 10,
  },
});

export default AcompanhamentoExample;
