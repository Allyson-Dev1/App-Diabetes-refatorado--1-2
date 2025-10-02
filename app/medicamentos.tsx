import React, { useState } from "react";
import { View, Text, StyleSheet, TouchableOpacity, TextInput, ScrollView } from "react-native";
import { useRouter } from "expo-router";
import { colors } from "@/styles/colors";

interface Medicamento {
  nome: string;
  posologia: string;
}

const Medicamentos: React.FC = () => {
    //MUDAR A NAVEGAÇÃO ENTRE MEDICAMENTOS E INFORMAÇÕES CLÍNICAS APÓS A IMPLEMENTAÇÃO DA TELA FimCadastro.
  const router = useRouter();
  const [medicamentos, setMedicamentos] = useState<Medicamento[]>([{ nome: '', posologia: '' }]);

  const handleInputChange = (index: number, field: string, value: string) => {
    const newMedicamentos = [...medicamentos];
    newMedicamentos[index] = { ...newMedicamentos[index], [field]: value };
    setMedicamentos(newMedicamentos);
  };

  const handleAddMedicamento = () => {
    setMedicamentos([...medicamentos, { nome: '', posologia: '' }]);
  };

  const handleRemoveMedicamento = (index: number) => {
    const newMedicamentos = medicamentos.filter((_, i) => i !== index);
    setMedicamentos(newMedicamentos);
  };

  const handleNext = () => {
    router.push('/fimDeCadastro');
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.label}>O PACIENTE FAZ USO DE ALGUM MEDICAMENTO?</Text>
      {medicamentos.map((medicamento, index) => (
        <View key={index} style={styles.medicamentoContainer}>
          <TextInput
            style={styles.input}
            placeholder="Nome do medicamento"
            value={medicamento.nome}
            onChangeText={(text) => handleInputChange(index, 'nome', text)}
          />
          <TextInput
            style={styles.input}
            placeholder="Posologia (Modo de uso)"
            value={medicamento.posologia}
            onChangeText={(text) => handleInputChange(index, 'posologia', text)}
          />
          <TouchableOpacity style={styles.removeButton} onPress={() => handleRemoveMedicamento(index)}>
            <Text style={styles.removeButtonText}>Remover</Text>
          </TouchableOpacity>
        </View>
      ))}
      <TouchableOpacity style={styles.addButton} onPress={handleAddMedicamento}>
        <Text style={styles.addButtonText}>Adicionar Medicamento</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.nextButton} onPress={handleNext}>
        <Text style={styles.nextButtonText}>Finalizar</Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 20,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
  },
  label: {
    fontSize: 40,
    marginBottom: 10,
    fontWeight: "bold",
    color: "#2C2C2C",
  },
  medicamentoContainer: {
    width: '100%',
    marginBottom: 20,
  },
  input: {
    height: 40,
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 5,
    marginBottom: 10,
    paddingHorizontal: 10,
  },
  addButton: {
    backgroundColor: colors.softblue500,
    paddingVertical: 10,
    borderRadius: 6,
    marginVertical: 10,
    width: 350,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#000",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 6,
  },
  addButtonText: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#000",
    textAlign: "center",
  },
  nextButton: {
    backgroundColor: colors.softblue500,
    paddingVertical: 10,
    borderRadius: 6,
    marginVertical: 10,
    width: 350,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#000",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 6,
  },
  nextButtonText: {
    color: "#000",
    fontWeight: "bold",
    fontSize: 18,
  },
  removeButton: {
    backgroundColor: '#FF4D4D',
    paddingVertical: 5,
    borderRadius: 5,
    alignItems: 'center',
  },
  removeButtonText: {
    color: '#FFF',
    fontWeight: 'bold',
  },
});

export default Medicamentos;
