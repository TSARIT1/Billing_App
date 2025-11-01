import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
    Dimensions,
    Image,
    SafeAreaView,
    StatusBar,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";



const { width } = Dimensions.get("window");

export default function AutodBill({ navigation }: any) {
  const [page, setPage] = useState(0);

  const handleDotPress = (index: number) => {
    setPage(index);
  };

  const handleNewBill = () => {
    alert("New Automated Bill creation started!");
  };

  const handleLearnMore = () => {
    alert("Learn more about Automated Bills!");
  };

  const router = useRouter();
  const goBack = ()=>
  {
    router.replace("/(tabs)/home");
  }

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" translucent backgroundColor="transparent" />
      <View style={styles.header}>
        <TouchableOpacity onPress={goBack} style={styles.backBtn}>
          <Ionicons name="chevron-back" size={24} color="#40306B" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Automated Bills</Text>
        <View style={{ width: 32 }} />
      </View>
      <View style={styles.pagerRow}>
        {[0, 1, 2].map((index) => (
          <TouchableOpacity
            key={index}
            onPress={() => handleDotPress(index)}
            style={[styles.dot, { backgroundColor: page === index ? "#5A46E8" : "#EDEBF7" }]}
          />
        ))}
      </View>
      <View style={styles.illustrationWrap}>
        <Image
          source={require("../../assets/images/bill.png")}
          style={styles.illustration}
          resizeMode="contain"
        />
      </View>
      <View style={styles.card}>
        <Text style={styles.title}>Creating repeated bills?</Text>
        <Text style={styles.subtitle}>
          We've got you covered! Now repeat invoices can be created automatically.
        </Text>

        <TouchableOpacity style={styles.primaryBtn} activeOpacity={0.85} onPress={handleNewBill}>
          <Text style={styles.primaryBtnText}>New Automated Bill</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.ghostBtn} activeOpacity={0.85} onPress={handleLearnMore}>
          <Text style={styles.ghostBtnText}>Learn More</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: "#FFF8F9",
  },
  header: {
    height: 56,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    marginTop:40
  },
  backBtn: {
    width: 32,
    height: 32,
    alignItems: "center",
    justifyContent: "center",
  },
  headerTitle: {
    flex: 1,
    textAlign: "center",
    fontSize: 18,
    fontWeight: "600",
    color: "#2F2A40",
  },
  pagerRow: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginTop: 8,
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 6,
    marginHorizontal: 6,
  },
  illustrationWrap: {
    alignItems: "center",
    marginTop: 12,
    height: width * 0.52,
  },
  illustration: {
    width: width * 0.9,
    height: "100%",
  },
  card: {
    backgroundColor: "#FFFFFF",
    marginTop: 6,
    marginHorizontal: 14,
    borderRadius: 18,
    padding: 22,
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowOffset: { width: 0, height: 6 },
    shadowRadius: 12,
    elevation: 6,
  },
  title: {
    fontSize: 22,
    fontWeight: "700",
    color: "#2C2540",
    marginBottom: 8,
    textAlign: "center",
  },
  subtitle: {
    fontSize: 13,
    color: "#7B728C",
    textAlign: "center",
    marginBottom: 20,
    lineHeight: 18,
  },
  primaryBtn: {
    width: "100%",
    backgroundColor: "#5A46E8",
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
    shadowColor: "#5A46E8",
    shadowOpacity: 0.12,
    shadowOffset: { width: 0, height: 8 },
    shadowRadius: 20,
    elevation: 4,
  },
  primaryBtnText: {
    color: "#FFFFFF",
    fontWeight: "700",
    fontSize: 16,
  },
  ghostBtn: {
    width: "100%",
    borderColor: "#E6E0FB",
    borderWidth: 1,
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  ghostBtnText: {
    color: "#5A46E8",
    fontWeight: "600",
    fontSize: 15,
  },
});