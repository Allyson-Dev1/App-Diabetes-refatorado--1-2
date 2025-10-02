import React from "react";
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  Dimensions,
  StyleProp,
  ViewStyle,
  TextStyle,
  DimensionValue,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

interface ButtonWithIconProps {
  title: string;
  onPress: () => void;
  iconName: keyof typeof Ionicons.glyphMap;
  disabled?: boolean;
  backgroundColor?: string;
  textColor?: string;
  width?: DimensionValue;
  style?: StyleProp<ViewStyle>;
  textStyle?: StyleProp<TextStyle>;
  iconSize?: number;
  iconColor?: string;
}

const ButtonWithIcon = ({
  title,
  onPress,
  iconName,
  disabled = false,
  backgroundColor = "#1976D2", // Default blue color
  textColor = "#fff",
  width,
  style,
  textStyle,
  iconSize = 24,
  iconColor,
}: ButtonWithIconProps) => {
  const windowWidth = Dimensions.get("window").width;
  const defaultWidth: DimensionValue = windowWidth > 600 ? "50%" : "80%";

  // Função para garantir que o onPress seja chamado
  const handlePress = () => {
    console.log("Botão pressionado");
    if (onPress) {
      onPress();
    }
  };

  return (
    <TouchableOpacity
      style={[
        styles.button,
        { backgroundColor },
        { width: width || defaultWidth },
        disabled && styles.buttonDisabled,
        style,
      ]}
      onPress={handlePress}
      disabled={disabled}
      activeOpacity={0.7} // Feedback visual ao pressionar
    >
      <Ionicons
        name={iconName}
        size={iconSize}
        color={iconColor || textColor}
        style={styles.buttonIcon}
      />
      <Text style={[styles.buttonText, { color: textColor }, textStyle]}>
        {title}
      </Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
    marginBottom: 20,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    minHeight: 50, // Garantir uma área mínima para toque
    zIndex: 1, // Garantir que o botão esteja acima de outros elementos
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  buttonIcon: {
    marginRight: 10,
  },
  buttonText: {
    fontSize: 18,
    fontWeight: "bold",
  },
});

export default ButtonWithIcon;
