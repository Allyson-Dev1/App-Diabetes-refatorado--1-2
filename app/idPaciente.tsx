"use client";

import { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  ActivityIndicator,
  ScrollView,
  SafeAreaView,
  Dimensions,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";
import { colors } from "@/styles/colors";
import { Ionicons } from "@expo/vector-icons";
import ButtonWithIcon from "@/components/Button";

type Paciente = {
  id: number;
  nome: string;
  CPF: string;
  dataNascimento: string;
  numeroSUS: string;
  glicemiaCapilar: number;
  hemoglobinaGlicada: number;
  ultimaConsultaGlicemia: string;
  ultimaConsultaHemoglobina: string;
  localUltimaConsulta: string;
  equipeUltimaConsulta: string;
};

const PacienteInfoScreen = () => {
  const [paciente, setPaciente] = useState<Paciente | null>(null);
  const [loading, setLoading] = useState(true);
  const windowWidth = Dimensions.get("window").width;
  const router = useRouter();

  const savePaciente = async (paciente: Paciente) => {
    try {
      await AsyncStorage.setItem("@paciente", JSON.stringify(paciente));
      console.log("Paciente salvo com sucesso!");
    } catch (error) {
      console.error("Erro ao salvar paciente:", error);
    }
  };

  const loadPaciente = async () => {
    try {
      const storedData = await AsyncStorage.getItem("@paciente");
      if (storedData) {
        const parsedData = JSON.parse(storedData);
        if (parsedData && typeof parsedData === "object") {
          setPaciente(parsedData as Paciente);
        }
      } else {
        const mockPaciente: Paciente = {
          id: 1,
          nome: "João Silva",
          CPF: "334.333.333-32",
          dataNascimento: "30/03/1990",
          numeroSUS: "13413414135",
          glicemiaCapilar: 0,
          hemoglobinaGlicada: 6,
          ultimaConsultaGlicemia: "30/03/2025",
          ultimaConsultaHemoglobina: "30/03/2025",
          localUltimaConsulta: "São Francisco",
          equipeUltimaConsulta: "Emergência",
        };
        console.warn("Nenhum dado encontrado. Usando mockPaciente.");
        setPaciente(mockPaciente);
        savePaciente(mockPaciente);
      }
    } catch (error) {
      console.error("Erro ao buscar paciente:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadPaciente();
  }, []);

  const handleNext = () => {
    router.push("/exames");
  };

  const handleBack = () => {
    router.back();
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#2196F3" />
        <Text style={styles.loadingText}>
          Carregando informações do paciente...
        </Text>
      </View>
    );
  }

  if (!paciente) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.errorCard}>
          <Ionicons name="alert-circle" size={48} color="#f44336" />
          <Text style={styles.errorText}>Nenhum paciente encontrado.</Text>
          <ButtonWithIcon
            title="Voltar"
            iconName="arrow-back"
            onPress={handleBack}
            backgroundColor="#f44336"
          />
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View
          style={[styles.card, { width: windowWidth > 600 ? "90%" : "95%" }]}
        >
          <View style={styles.cardHeader}>
            <Ionicons name="person" size={24} color="white" />
            <Text style={styles.cardTitle}>Informações do Paciente</Text>
          </View>

          <View style={styles.cardContent}>
            <View style={styles.infoRow}>
              <Text style={styles.label}>Nome:</Text>
              <Text style={styles.info}>{paciente.nome}</Text>
            </View>

            <View style={styles.divider} />

            <View style={styles.infoRowGroup}>
              <View style={styles.infoHalf}>
                <Text style={styles.label}>CPF:</Text>
                <Text style={styles.info}>{paciente.CPF}</Text>
              </View>

              <View style={styles.verticalDivider} />

              <View style={styles.infoHalf}>
                <Text style={styles.label}>Número SUS:</Text>
                <Text style={styles.info}>{paciente.numeroSUS}</Text>
              </View>
            </View>
          </View>
        </View>

        <View style={styles.buttonContainer}>
          <ButtonWithIcon
            title="Adicionar Novo Exame"
            iconName="add-circle"
            onPress={handleNext}
            backgroundColor={colors.darkBlue500}
            style={styles.buttonWithIcon}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f8f9fa" },
  scrollContent: { alignItems: "center", paddingVertical: 20 },
  loadingContainer: { flex: 1, justifyContent: "center", alignItems: "center" },
  loadingText: { marginTop: 15, fontSize: 16, color: "#666" },
  card: { backgroundColor: "#fff", borderRadius: 12, marginBottom: 20 },
  cardHeader: { backgroundColor: "#2196F3", padding: 15, flexDirection: "row", alignItems: "center" },
  cardTitle: { fontSize: 18, fontWeight: "bold", color: "#fff", marginLeft: 10 },
  cardContent: { padding: 15 },
  infoRow: { flexDirection: "row", marginVertical: 10 },
  infoRowGroup: { flexDirection: "row", paddingVertical: 10 },
  infoHalf: { flex: 1, paddingHorizontal: 5 },
  info: { fontSize: 16, color: "#333" },
  label: { fontSize: 16, fontWeight: "bold", color: "#555", marginRight: 8 },
  divider: { height: 1, backgroundColor: "#e0e0e0", marginVertical: 5 },
  verticalDivider: { width: 1, backgroundColor: "#e0e0e0", marginHorizontal: 10 },
  buttonContainer: { alignItems: "center", marginTop: 20 },
  buttonWithIcon: { width: "90%", alignSelf: "center" },
  errorCard: { flex: 1, justifyContent: "center", alignItems: "center", padding: 20 },
  errorText: { fontSize: 18, color: "#f44336", marginVertical: 20 },
});

export default PacienteInfoScreen;
