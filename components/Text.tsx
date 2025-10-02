import React from "react";
import { Text as RNText, TextProps, StyleSheet } from "react-native";

interface CustomTextProps extends TextProps {
  weight?:
    | "100"
    | "200"
    | "300"
    | "400"
    | "500"
    | "600"
    | "700"
    | "800"
    | "900";
}

const Text = ({
  children,
  style,
  weight = "400",
  ...rest
}: CustomTextProps) => {
  return (
    <RNText
      style={[
        styles.defaultText,
        { fontFamily: "Manrope", fontWeight: weight },
        style,
      ]}
      {...rest}
    >
      {children}
    </RNText>
  );
};

const styles = StyleSheet.create({
  defaultText: {
    fontSize: 16,
    color: "#000",
  },
});

export default Text;
