import { Ionicons, MaterialIcons } from "@expo/vector-icons";
import { Link, useLocalSearchParams, useRouter } from "expo-router";
import React, { useState } from "react";
import {
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

const translations = {
  English: {
    business: "Business Name",
    gst: "New GST Rate applicable from 22 Sep 25’",
    bulk: "Bulk Edit GST",
    toCollect: "To Collect ↓",
    toPay: "To Pay ↑",
    stock: "Stock Value",
    value: "Value of Items",
    weekSale: "This week's sale",
    balance: "Total Balance",
    cash: "Cash + Bank Balance",
    reports: "Reports",
    sales: "Sales, Party, GST…",
    usePC: "Use myBillBook on Computer",
    transactions: "Transactions",
    lastDays: "LAST 365 DAYS",
    noData: "No Transactions Found",
    received: "Received Payment",
    bill: "+ Bill / Invoice",
  },
};

export default function Home() {
  const params = useLocalSearchParams();
  const router = useRouter();
  const lang = params.lang || "English";
  const tLang = translations[lang] || translations.English;
  const [modalVisible, setModalVisible] = useState(false);

  const goTo = (path) => {
    setModalVisible(false);
    router.push(path);
  };

  return (
    <View style={{ flex: 1 }}>
      <ScrollView style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.title}>{tLang.business}</Text>
          <Ionicons name="calculator-outline" size={22} color="#4A4A4A" />
        </View>

        <View style={styles.gstBanner}>
          <View style={{ flex: 1 }}>
            <Text style={styles.gstText}>{tLang.gst}</Text>
            <TouchableOpacity style={styles.gstButton}>
              <Text style={styles.gstButtonText}>{tLang.bulk}</Text>
            </TouchableOpacity>
          </View>
          <Ionicons name="shield-checkmark-outline" size={40} color="#4A4A4A" />
        </View>

        <View style={styles.row}>
          <TouchableOpacity
            style={[styles.card, { backgroundColor: "#E6F8E7" }]}
          >
            <Text style={styles.amount}>₹ 0</Text>
            <Text style={[styles.cardText, { color: "#0A9E3F" }]}>
              {tLang.toCollect}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.card, { backgroundColor: "#FFEAEA" }]}
          >
            <Text style={styles.amount}>₹ 0</Text>
            <Text style={[styles.cardText, { color: "#D93025" }]}>
              {tLang.toPay}
            </Text>
          </TouchableOpacity>
        </View>

        <View style={styles.row}>
          <TouchableOpacity style={styles.lightCard}>
            <Text style={styles.cardTitle}>{tLang.stock}</Text>
            <Text style={styles.cardSub}>{tLang.value}</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.lightCard}>
            <Text style={styles.amount}>₹ 0</Text>
            <Text style={styles.cardSub}>{tLang.weekSale}</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.row}>
          <TouchableOpacity style={styles.lightCard}>
            <Text style={styles.cardTitle}>{tLang.balance}</Text>
            <Text style={styles.cardSub}>{tLang.cash}</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.lightCard}>
            <Text style={styles.cardTitle}>{tLang.reports}</Text>
            <Text style={styles.cardSub}>{tLang.sales}</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity style={styles.useOnPC}>
          <MaterialIcons name="computer" size={20} color="#4A4A4A" />
          <Text style={styles.pcText}>{tLang.usePC}</Text>
        </TouchableOpacity>

        <View style={styles.transactions}>
          <View style={styles.transactionsHeader}>
            <Text style={styles.transText}>{tLang.transactions}</Text>
            <TouchableOpacity>
              <Text style={styles.daysText}>{tLang.lastDays}</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.noData}>
            <Ionicons name="calendar-outline" size={50} color="#9E9E9E" />
            <Text style={styles.noText}>{tLang.noData}</Text>
          </View>
        </View>

        <View style={styles.actions}>
          <Link href="/(others)/record" asChild>
            <TouchableOpacity style={styles.receivedBtn}>
              <Text style={styles.receivedText}>{tLang.received}</Text>
            </TouchableOpacity>
          </Link>

          <TouchableOpacity
            style={styles.addBtn}
            onPress={() => setModalVisible(true)}
          >
            <Ionicons name="add" size={24} color="white" />
          </TouchableOpacity>

          <Link href="/(others)/Invoice" asChild>
            <TouchableOpacity style={styles.billBtn}>
              <Text style={styles.billText}>{tLang.bill}</Text>
            </TouchableOpacity>
          </Link>
        </View>
      </ScrollView>

      {/* Modal Section */}
      <Modal visible={modalVisible} transparent animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            <ScrollView showsVerticalScrollIndicator={false}>
              <Text style={styles.sectionTitle}>Sales Transactions</Text>
              <View style={styles.iconGrid}>
                <Item icon="receipt" label="Bill / Invoice" color="#D6F5D6" onPress={() => goTo("/(others)/Invoice")} />
                <Item icon="cash" label="Received Payment" color="#D6F5D6" onPress={() => goTo("/(others)/record")} />
                <Item icon="refresh" label="Sales Return" color="#D6F5D6" onPress={() => goTo("/(others)/Return")} />
                <Item icon="document-text" label="Credit Note" color="#D6F5D6" onPress={() => goTo("/(others)/CreaditNote")} />
                <Item icon="create" label="Quotation/Estimate" color="#D6F5D6" onPress={() => goTo("/(others)/quotationEstimate")} />
                <Item icon="car" label="Delivery Challan" color="#D6F5D6" onPress={() => goTo("/(others)/Delivery")} />
                <Item icon="file-tray" label="Proforma Invoice" color="#D6F5D6" onPress={() => goTo("/(others)/Proformainvoice")} />
                <Item icon="calendar" label="Automated Bill" color="#D6F5D6" onPress={() => goTo("/(others)/AutoBill")} />
              </View>

              <Text style={styles.sectionTitle}>Purchase Transactions</Text>
              <View style={styles.iconGrid}>
                <Item icon="cart" label="Purchase" color="#E8EBFF" onPress={() => goTo("/(others)/Purchase")} />
                <Item icon="arrow-up-circle" label="Payment Out" color="#E8EBFF" onPress={() => goTo("/(others)/Precord")} />
                <Item icon="cart-outline" label="Purchase Return" color="#E8EBFF" onPress={() => goTo("/(others)/Preturn")} />
                <Item icon="file-tray-full" label="Debit Note" color="#E8EBFF" onPress={() => goTo("/(others)/DebitNote")} />
                <Item icon="cart-sharp" label="Purchase Order" color="#E8EBFF" onPress={() => goTo("/(others)/PurchasedOrder")} />
              </View>

              <Text style={styles.sectionTitle}>Other Transactions</Text>
              <View style={styles.iconGrid}>
                <Item icon="wallet" label="Expense" color="#FFE8E8" onPress={() => goTo("/(others)/Expense")} />
              </View>
            </ScrollView>

            <TouchableOpacity
              style={styles.closeBtn}
              onPress={() => setModalVisible(false)}
            >
              <Ionicons name="close" size={28} color="#000" />
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}

function Item({ icon, label, color, onPress }) {
  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={onPress}
      style={{ alignItems: "center", width: "25%", marginVertical: 10 }}
    >
      <View
        style={{
          backgroundColor: color,
          padding: 16,
          borderRadius: 20,
          marginBottom: 5,
          elevation: 4,
          shadowColor: "#000",
          shadowOpacity: 0.25,
          shadowRadius: 3,
          shadowOffset: { width: 0, height: 2 },
        }}
      >
        <Ionicons name={icon} size={24} color="#333" />
      </View>
      <Text
        style={{
          fontSize: 12,
          textAlign: "center",
          color: "#333",
          fontWeight: "500",
        }}
      >
        {label}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F9FAFC", padding: 15 },
  header: {
    marginTop: 40,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10,
  },
  title: { fontSize: 18, fontWeight: "600", color: "#333" },
  gstBanner: {
    backgroundColor: "#FFF8E1",
    borderRadius: 10,
    flexDirection: "row",
    alignItems: "center",
    padding: 15,
    marginBottom: 15,
  },
  gstText: { fontSize: 14, color: "#444", marginBottom: 8 },
  gstButton: {
    backgroundColor: "#F3E4B0",
    borderRadius: 6,
    paddingVertical: 6,
    paddingHorizontal: 12,
    alignSelf: "flex-start",
  },
  gstButtonText: { fontSize: 13, color: "#333", fontWeight: "600" },
  row: { flexDirection: "row", justifyContent: "space-between", marginBottom: 10 },
  card: { flex: 1, borderRadius: 10, padding: 15, marginRight: 8 },
  amount: { fontSize: 18, fontWeight: "700", color: "#333" },
  cardText: { fontSize: 14, fontWeight: "500", marginTop: 4 },
  lightCard: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    borderRadius: 10,
    padding: 15,
    borderWidth: 1,
    borderColor: "#E0E0E0",
    marginRight: 8,
  },
  cardTitle: { fontSize: 16, fontWeight: "600", color: "#333" },
  cardSub: { fontSize: 13, color: "#777", marginTop: 4 },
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
  pcText: { fontSize: 14, marginLeft: 10, color: "#333", fontWeight: "500" },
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
  transText: { fontSize: 16, fontWeight: "600", color: "#333" },
  daysText: { color: "#5C6BC0", fontWeight: "600" },
  noData: { alignItems: "center", justifyContent: "center", paddingVertical: 30 },
  noText: { marginTop: 10, fontSize: 14, color: "#777" },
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
  receivedText: { color: "#FFF", fontSize: 14, fontWeight: "600" },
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
  billText: { color: "#FFF", fontSize: 14, fontWeight: "600" },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.3)",
    justifyContent: "flex-end",
  },
  modalContainer: {
    backgroundColor: "#fff",
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 20,
    maxHeight: "85%",
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#222",
    marginTop: 10,
    marginBottom: 10,
  },
  iconGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  closeBtn: {
    alignSelf: "center",
    marginVertical: 10,
    backgroundColor: "#fff",
    borderRadius: 25,
    padding: 10,
    elevation: 3,
  },
});
