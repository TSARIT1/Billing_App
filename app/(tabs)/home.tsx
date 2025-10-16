import { Ionicons, MaterialIcons } from "@expo/vector-icons";
import React from "react";
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function Home() {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Business Name</Text>
        <Ionicons name="calculator-outline" size={22} color="#4A4A4A" />
      </View>
      <View style={styles.gstBanner}>
        <View style={{ flex: 1 }}>
          <Text style={styles.gstText}>New GST Rate applicable from 22 Sep 25’</Text>
          <TouchableOpacity style={styles.gstButton}>
            <Text style={styles.gstButtonText}>Bulk Edit GST</Text>
          </TouchableOpacity>
        </View>
        <Ionicons name="shield-checkmark-outline" size={40} color="#4A4A4A" />
      </View>
      <View style={styles.row}>
        <TouchableOpacity style={[styles.card, { backgroundColor: "#E6F8E7" }]}>
          <Text style={styles.amount}>₹ 0</Text>
          <Text style={[styles.cardText, { color: "#0A9E3F" }]}>To Collect ↓</Text>
        </TouchableOpacity>

        <TouchableOpacity style={[styles.card, { backgroundColor: "#FFEAEA" }]}>
          <Text style={styles.amount}>₹ 0</Text>
          <Text style={[styles.cardText, { color: "#D93025" }]}>To Pay ↑</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.row}>
        <TouchableOpacity style={styles.lightCard}>
          <Text style={styles.cardTitle}>Stock Value</Text>
          <Text style={styles.cardSub}>Value of Items</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.lightCard}>
          <Text style={styles.amount}>₹ 0</Text>
          <Text style={styles.cardSub}>This week's sale</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.row}>
        <TouchableOpacity style={styles.lightCard}>
          <Text style={styles.cardTitle}>Total Balance</Text>
          <Text style={styles.cardSub}>Cash + Bank Balance</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.lightCard}>
          <Text style={styles.cardTitle}>Reports</Text>
          <Text style={styles.cardSub}>Sales, Party, GST…</Text>
        </TouchableOpacity>
      </View>
      <TouchableOpacity style={styles.useOnPC}>
        <MaterialIcons name="computer" size={20} color="#4A4A4A" />
        <Text style={styles.pcText}>Use myBillBook on Computer</Text>
      </TouchableOpacity>
      <View style={styles.transactions}>
        <View style={styles.transactionsHeader}>
          <Text style={styles.transText}>Transactions</Text>
          <TouchableOpacity>
            <Text style={styles.daysText}>LAST 365 DAYS</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.noData}>
          <Ionicons name="calendar-outline" size={50} color="#9E9E9E" />
          <Text style={styles.noText}>No Transactions Found</Text>
        </View>
      </View>

      <View style={styles.actions}>
        <TouchableOpacity style={styles.receivedBtn}>
          <Text style={styles.receivedText}>Received Payment</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.addBtn}>
          <Ionicons name="add" size={24} color="white" />
        </TouchableOpacity>

        <TouchableOpacity style={styles.billBtn}>
          <Text style={styles.billText}>+ Bill / Invoice</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F9FAFC",
    padding: 15,
  },
  header: {
    marginTop:40,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10,
  },
  title: {
    fontSize: 18,
    fontWeight: "600",
    color: "#333",
  },
  gstBanner: {
    backgroundColor: "#FFF8E1",
    borderRadius: 10,
    flexDirection: "row",
    alignItems: "center",
    padding: 15,
    marginBottom: 15,
  },
  gstText: {
    fontSize: 14,
    color: "#444",
    marginBottom: 8,
  },
  gstButton: {
    backgroundColor: "#F3E4B0",
    borderRadius: 6,
    paddingVertical: 6,
    paddingHorizontal: 12,
    alignSelf: "flex-start",
  },
  gstButtonText: {
    fontSize: 13,
    color: "#333",
    fontWeight: "600",
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 10,
  },
  card: {
    flex: 1,
    borderRadius: 10,
    padding: 15,
    marginRight: 8,
  },
  amount: {
    fontSize: 18,
    fontWeight: "700",
    color: "#333",
  },
  cardText: {
    fontSize: 14,
    fontWeight: "500",
    marginTop: 4,
  },
  lightCard: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    borderRadius: 10,
    padding: 15,
    borderWidth: 1,
    borderColor: "#E0E0E0",
    marginRight: 8,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#333",
  },
  cardSub: {
    fontSize: 13,
    color: "#777",
    marginTop: 4,
  },
  useOnPC: {
    flexDirection: "row",
    alignItems: "center",
    padding: 12,
    backgroundColor: "#FFF",
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#E0E0E0",
    marginVertical: 15,
  },
  pcText: {
    fontSize: 14,
    marginLeft: 10,
    color: "#333",
    fontWeight: "500",
  },
  transactions: {
    backgroundColor: "#FFF",
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#E0E0E0",
    padding: 15,
  },
  transactionsHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 20,
  },
  transText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#333",
  },
  daysText: {
    color: "#5C6BC0",
    fontWeight: "600",
  },
  noData: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 30,
  },
  noText: {
    marginTop: 10,
    fontSize: 14,
    color: "#777",
  },
  actions: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 25,
    marginBottom: 30,
  },
  receivedBtn: {
    flex: 2,
    backgroundColor: "#23233C",
    borderRadius: 25,
    alignItems: "center",
    paddingVertical: 12,
    marginRight: 8,
  },
  receivedText: {
    color: "#FFF",
    fontSize: 14,
    fontWeight: "600",
  },
  addBtn: {
    width: 48,
    height: 48,
    backgroundColor: "#4CAF50",
    borderRadius: 24,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 8,
  },
  billBtn: {
    flex: 2,
    backgroundColor: "#4A57F3",
    borderRadius: 25,
    alignItems: "center",
    paddingVertical: 12,
  },
  billText: {
    color: "#FFF",
    fontSize: 14,
    fontWeight: "600",
  },
});
