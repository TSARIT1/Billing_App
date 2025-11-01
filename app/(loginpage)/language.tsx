import { useRouter } from "expo-router";
import React, { useState } from "react";
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function Language() {
  const [selectedLanguage, setSelectedLanguage] = useState<string | null>(null);
  const router = useRouter();

  const languages = [
    "English", "हिन्दी", "Urdu", "Bengali", "Tamil", "मराठी", "Gujarati",
    "Punjabi", "Kannada", "Malayalam", "Odia", "Assamese", "Kashmiri",
    "Sindhi", "Nepali", "Sanskrit"
  ];

  const goNext = () => {
    if (selectedLanguage) {
      router.replace({
        pathname: "/(tabs)/home",
        params: { lang: selectedLanguage },
      });
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Choose Your Language</Text>
      <ScrollView contentContainerStyle={{ paddingBottom: 120 }}>
        {languages.map((lang, idx) => (
          <TouchableOpacity
            key={idx}
            style={styles.option}
            onPress={() => setSelectedLanguage(lang)}
          >
            <View style={styles.radioContainer}>
              <View style={[styles.radioCircle, selectedLanguage === lang && styles.radioSelected]} />
            </View>
            <Text style={styles.languageText}>{lang}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <TouchableOpacity
        onPress={goNext}
        disabled={!selectedLanguage}
        style={[styles.button, { backgroundColor: selectedLanguage ? "#007bff" : "#c0c0c0" }]}
      >
        <Text style={styles.buttonText}>Continue</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff", paddingHorizontal: 20, paddingTop: 40 },
  title: { fontSize: 24, fontWeight: "700", textAlign: "center", marginBottom: 20 },
  option: { flexDirection: "row", alignItems: "center", paddingVertical: 10 },
  radioContainer: {
    width: 26, height: 26, borderRadius: 13, borderWidth: 2, borderColor: "#ccc",
    justifyContent: "center", alignItems: "center", marginRight: 12
  },
  radioCircle: { width: 12, height: 12, borderRadius: 6 },
  radioSelected: { backgroundColor: "#007bff" },
  languageText: { fontSize: 18, color: "#222" },
  button: { position: "absolute", bottom: 30, left: 20, right: 20, paddingVertical: 16, borderRadius: 12, alignItems: "center" },
  buttonText: { color: "#fff", fontSize: 18, fontWeight: "600" },
});
