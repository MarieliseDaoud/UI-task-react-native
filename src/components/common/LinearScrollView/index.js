import React from "react";
import { ScrollView } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import colors from "../../../config/colors";
import styles from "./styles";

export default function LinearScrollView({ children }) {
  return (
    <LinearGradient
      colors={["#FFFFFF","#FFFFFF", colors.green.light.active]}
      style={styles.container}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {children}
      </ScrollView>
    </LinearGradient>
  );
}
