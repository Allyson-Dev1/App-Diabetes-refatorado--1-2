import React, { useState } from "react";
import { Alert } from "react-native";
import { SectionList, View, Text, StyleSheet, TouchableOpacity, TextInput } from "react-native";
import { useRouter } from "expo-router";
import Checkbox from 'expo-checkbox';
import { colors } from "@/styles/colors";
import AsyncStorage from "@react-native-async-storage/async-storage";

interface ListItem {
  title: string;
}

const InfosClinicas = () => {
  const router = useRouter();

  // Estados para checkboxes e inputs adicionais
  const [checkedItems, setCheckedItems] = useState<{ [key: string]: boolean }>({});
  const [otherComplication, setOtherComplication] = useState("");
  const [otherComorbidity, setOtherComorbidity] = useState("");
  const [showComplicationInput, setShowComplicationInput] = useState(false);
  const [showComorbidityInput, setShowComorbidityInput] = useState(false);

  const handleSaveClinicalInfo = async () => {
    const clinicalData = {
      checkedItems,
      otherComplication,
      otherComorbidity,
    };
  
    try {
      // Salva as informações clínicas no AsyncStorage
      await AsyncStorage.mergeItem("@paciente", JSON.stringify({ clinicalData }));
      router.push("/medicamentos");
    } catch (error) {
      console.error("Erro ao salvar informações clínicas:", error);
      Alert.alert("Erro", "Não foi possível salvar as informações clínicas.");
    }
  };  

  // Dados das seções
  const sections = [
    { title: "Tempo de enfermidade", data: [
        { title: "Até 3 anos" },
        { title: "3 a 5 anos" },
        { title: "Mais de 5 anos" },
        { title: "Mais de 10 anos" },
        { title: "Mais de 20 anos" },
      ]
    },
    { title: "Fatores de riscos", data: [
        { title: "Hipertensão" },
        { title: "Colesterol alto" },
        { title: "História familiar" },
        { title: "Sedentarismo" },
      ]
    },
    { title: "Complicações", data: [
        { title: "Retinopatia" },
        { title: "Nefropatia" },
        { title: "Neuropatia" },
      ]
    },
    { title: "Comorbidades", data: [
        { title: "Obesidade" },
        { title: "Doença cardíaca" },
        { title: "Depressão" },
      ]
    },
  ];

  // Manipula mudança de estado das checkboxes
  const handleCheckboxChange = (title: string) => {
    setCheckedItems((prevState) => ({
      ...prevState,
      [title]: !prevState[title], // Atualiza o estado de cada checkbox individualmente
    }));
  };

  const renderSection = ({ item }: { item: ListItem }) => (
    <TouchableOpacity
      style={styles.checkboxContainer}
      onPress={() => handleCheckboxChange(item.title)}
    >
      <Checkbox
        style={styles.checkbox}
        value={!!checkedItems[item.title]}
        onValueChange={() => handleCheckboxChange(item.title)}
      />
      <Text style={styles.checkboxText}>{item.title}</Text>
    </TouchableOpacity>
  );

  const renderHeader = ({ section }: { section: { title: string } }) => (
    <View>
      <Text style={styles.sectionTitle}>{section.title}</Text>
      {/* Botões e Inputs para Complicações e Comorbidades */}
      {section.title === "Complicações" && (
        <>
          <TouchableOpacity
            style={styles.button}
            onPress={() => setShowComplicationInput(!showComplicationInput)}
          >
            <Text style={styles.buttonText}>Adicionar Outra Complicação</Text>
          </TouchableOpacity>
          {showComplicationInput && (
            <TextInput
              style={styles.input}
              placeholder="Digite outra complicação"
              value={otherComplication}
              onChangeText={setOtherComplication}
            />
          )}
        </>
      )}
      {section.title === "Comorbidades" && (
        <>
          <TouchableOpacity
            style={styles.button}
            onPress={() => setShowComorbidityInput(!showComorbidityInput)}
          >
            <Text style={styles.buttonText}>Adicionar Outra Comorbidade</Text>
          </TouchableOpacity>
          {showComorbidityInput && (
            <TextInput
              style={styles.input}
              placeholder="Digite outra comorbidade"
              value={otherComorbidity}
              onChangeText={setOtherComorbidity}
            />
          )}
        </>
      )}
    </View>
  );

  return (
    <View style={styles.container}>
      <SectionList
        sections={sections}
        keyExtractor={(item) => item.title}
        renderItem={renderSection}
        renderSectionHeader={renderHeader}
        ListHeaderComponent={() => (
          <Text style={styles.label}>INFORMAÇÕES CLÍNICAS</Text>
        )}
        contentContainerStyle={styles.sectionListContainer}
      />

      {/* Botão "Avançar" */}
      <TouchableOpacity 
        style={styles.nextButton}
        onPress={handleSaveClinicalInfo}
      >
        <Text style={styles.nextButtonText}>AVANÇAR</Text>
      </TouchableOpacity>
    </View>
  );
};

export default InfosClinicas;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  sectionListContainer: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  label: {
    fontSize: 40,
    marginBottom: 20,
    fontWeight: "bold",
    color: "#2C2C2C",
    textAlign: "center",
  },
  sectionTitle: {
    fontSize: 30,
    fontWeight: "bold",
    color: "#2C2C2C",
    marginVertical: 10,
  },
  checkboxContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 10,
  },
  checkbox: {
    marginRight: 10,
    width: 25,
    height: 25,
  },
  checkboxText: {
    fontSize: 18,
    color: "#2C2C2C",
  },
  button: {
    backgroundColor: colors.softblue500,
    paddingVertical: 10,
    borderRadius: 6,
    marginVertical: 10,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#000",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 6,
  },
  buttonText: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#000",
    textAlign: "center",
  },
  input: {
    marginTop: 10,
    padding: 10,
    borderColor: "#ccc",
    borderWidth: 1,
    borderRadius: 5,
    fontSize: 16,
    width: "100%",
  },
  nextButton: {
    backgroundColor: colors.softblue500,
    paddingVertical: 15,
    borderRadius: 8,
    marginHorizontal: 20,
    marginTop: 10,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#000",
  },
  nextButtonText: {
    color: "#000",
    fontWeight: "bold",
    fontSize: 20,
  },
});
