import { useRouter } from "expo-router";
import React, { useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function Language() {
  const [selectedLanguage, setSelectedLanguage] = useState(null);

  const languages = ["English", "हिन्दी","Urdu", "Bengali", "Tamil", "मराठी"];
  const router = useRouter();
  const Nextcontinue =()=>{
    router.replace("/(tabs)/home")
  }
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Choose Your Language</Text>

      {languages.map((lang, index) => (
        <TouchableOpacity
          key={index}
          style={styles.option}
          onPress={() => setSelectedLanguage(lang)}
          activeOpacity={0.8}
        >
          <View style={styles.radioContainer}>
            <View
              style={[
                styles.radioCircle,
                selectedLanguage === lang && styles.radioSelected,
              ]}
            />
          </View>
          <Text style={styles.languageText}>{lang}</Text>
        </TouchableOpacity>
      ))}

      {selectedLanguage && (
        <Text style={styles.selectedText}>
          You selected: <Text style={{ fontWeight: "bold" }}>{selectedLanguage}</Text>
        </Text>
      )}

      <TouchableOpacity 
        onPress={Nextcontinue}
        disabled={!selectedLanguage}
        style={[
          styles.button,
          { backgroundColor: selectedLanguage ? "#007bff" : "#c0c0c0" },
        ]}
        activeOpacity={selectedLanguage ? 0.8 : 1}
      >
        <Text style={styles.buttonText}>Continue</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: "100%",
    paddingHorizontal: "10%",
    backgroundColor: "#fff",
    flex: 1,
    justifyContent: "center",
  },
  title: {
    fontSize: 24,
    fontWeight: "700",
    textAlign: "center",
    marginBottom: 30,
    color: "#333",
  },
  option: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 18,
    paddingVertical: 8,
  },
  radioContainer: {
    width: 26,
    height: 26,
    borderRadius: 13,
    borderWidth: 2,
    borderColor: "#ccc",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  radioCircle: {
    width: 12,
    height: 12,
    borderRadius: 6,
  },
  radioSelected: {
    backgroundColor: "#007bff",
  },
  languageText: {
    fontSize: 18,
    color: "#222",
  },
  selectedText: {
    textAlign: "center",
    fontSize: 16,
    color: "#555",
    marginTop: 10,
  },
  button: {
    width: "100%",
    marginTop: 30,
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 4,
    elevation: 4, // Android shadow
  },
  buttonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "600",
  },
});
