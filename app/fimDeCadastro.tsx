import React, { useState, useEffect } from "react";
import { View, StyleSheet, Text } from "react-native";
import { useRouter } from "expo-router";
import Button from "@/components/Button";
import AsyncStorage from "@react-native-async-storage/async-storage";

interface PatientData {
  nome: string;
  cpf: string;
  dataNascimento: string;
  numeroSUS: string;
}

const FimDeCadastro = () => {
  const router = useRouter();

  const [patientData, setPatientData] = useState<PatientData | null>(null);

  const loadPatientData = async () => {
    try {
      const storedData = await AsyncStorage.getItem("@paciente");
      if (storedData) {
        setPatientData(JSON.parse(storedData));
      }
    } catch (error) {
      console.error("Erro ao carregar dados do paciente:", error);
    }
  };

  useEffect(() => {
    loadPatientData();
  }, []);

  return (
    <View style={styles.container}>
      {patientData ? (
        <>
          <Text style={styles.title}>Cadastro Completo!</Text>
          <Text style={styles.text}>Nome: {patientData.nome}</Text>
          <Text style={styles.text}>CPF: {patientData.cpf}</Text>
          <Text style={styles.text}>Data de Nascimento: {patientData.dataNascimento}</Text>
          <Text style={styles.text}>Número SUS: {patientData.numeroSUS}</Text>
        </>
      ) : (
        <Text style={styles.text}>Carregando dados do paciente...</Text>
      )}
      <View style={styles.buttonContainer}>
        <Button
          title="Visualizar Cadastro"
          onPress={() => router.push("/idPaciente")}
          iconName="medical-sharp"
        />
        <Button
          title="Voltar ao Menu"
          onPress={() => router.push("/")}
          iconName="home"
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f5f5f5",
  },
  title: {
    fontSize: 34,
    marginBottom: 10,
    fontWeight: "bold",
    color: "#333",
    textAlign: "center",
  },
  text: {
    fontSize: 20,
    marginBottom: 5,
    color: "#555",
    textAlign: "center",
  },
  buttonContainer: {
    marginTop: 20,
  },
});

export default FimDeCadastro;
