import { Ionicons, MaterialIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
    Modal,
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";

export default function Purchase() {
  const router = useRouter();
  const [partyName, setPartyName] = useState("");
  const [items, setItems] = useState<{ name: string; price: string }[]>([]);
  const [modalVisible, setModalVisible] = useState(false);
  const [productName, setProductName] = useState("");
  const [productPrice, setProductPrice] = useState("");

  const addItem = () => {
    if (productName.trim() && productPrice.trim()) {
      setItems([...items, { name: productName, price: productPrice }]);
      setProductName("");
      setProductPrice("");
      setModalVisible(false);
    }
  };

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()}>
            <Ionicons name="arrow-back" size={24} color="#40306B" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Create Purchase</Text>
          <View style={{ width: 24 }} />
        </View>

        <View style={styles.infoBox}>
          <View>
            <Text style={styles.infoTitle}>Now create Purchases instantly</Text>
            <Text style={styles.infoSubtitle}>
              Instantly add Purchase Bills from bill Image or PDF
            </Text>
          </View>
          <Ionicons name="close" size={20} color="#888" />
        </View>

        <TouchableOpacity style={styles.scanButton}>
          <Ionicons name="scan-outline" size={20} color="#4F36E8" />
          <Text style={styles.scanText}>Scan & Record Bills</Text>
        </TouchableOpacity>

        <View style={styles.purchaseBox}>
          <View style={styles.purchaseHeader}>
            <Text style={styles.purchaseTitle}>Purchase #1</Text>
            <TouchableOpacity>
              <Text style={styles.editBtn}>EDIT</Text>
            </TouchableOpacity>
          </View>
          <Text style={styles.invoiceText}>Original Invoice # -</Text>
          <Text style={styles.dateText}>
            24 Oct 2025 - <Text style={{ color: "#777" }}>7 day(s) to due</Text>
          </Text>
        </View>

        <Text style={styles.label}>
          PARTY NAME <Text style={{ color: "red" }}>*</Text>
        </Text>
        <View style={styles.inputBox}>
          <Ionicons name="person-outline" size={20} color="#999" />
          <TextInput
            style={styles.input}
            placeholder="Search/Create Party"
            value={partyName}
            onChangeText={setPartyName}
          />
          <MaterialIcons name="keyboard-arrow-down" size={22} color="#999" />
        </View>

        <TouchableOpacity style={styles.mobileBtn}>
          <Text style={styles.mobileText}>+ Mobile Number</Text>
        </TouchableOpacity>

        <Text style={styles.label}>ITEMS</Text>
        <TouchableOpacity
          style={styles.addItemsBtn}
          onPress={() => setModalVisible(true)}
        >
          <Text style={styles.addItemsText}>Add Items</Text>
        </TouchableOpacity>

        {items.length > 0 && (
          <View style={styles.itemList}>
            {items.map((item, index) => (
              <View key={index} style={styles.itemCard}>
                <View>
                  <Text style={styles.itemName}>{item.name}</Text>
                  <Text style={styles.itemPrice}>₹ {item.price}</Text>
                </View>
                <TouchableOpacity
                  onPress={() =>
                    setItems(items.filter((_, i) => i !== index))
                  }
                >
                  <Ionicons name="trash-outline" size={20} color="#FF4D4D" />
                </TouchableOpacity>
              </View>
            ))}
          </View>
        )}
      </ScrollView>

      <View style={styles.footer}>
        <Ionicons name="lock-closed-outline" size={16} color="#2EAF5E" />
        <Text style={styles.footerText}>
          Your data is safe. <Text style={{ color: "#555" }}>Only you can see this data</Text>
        </Text>
      </View>

      <Modal visible={modalVisible} transparent animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Add Item</Text>
            <TextInput
              style={styles.modalInput}
              placeholder="Enter Product Name"
              value={productName}
              onChangeText={setProductName}
            />
            <TextInput
              style={styles.modalInput}
              placeholder="Enter Price"
              value={productPrice}
              keyboardType="numeric"
              onChangeText={setProductPrice}
            />
            <TouchableOpacity style={styles.modalAddBtn} onPress={addItem}>
              <Text style={styles.modalAddText}>Add</Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => setModalVisible(false)}
              style={styles.modalClose}
            >
              <Text style={styles.modalCloseText}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#FAFAFF" },
  container: { paddingHorizontal: 16 },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 12,
    marginTop:40
  },
  headerTitle: { fontSize: 18, fontWeight: "600", color: "#2E2059" },
  infoBox: {
    backgroundColor: "#F9F8FF",
    borderRadius: 10,
    padding: 12,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginTop: 6,
  },
  infoTitle: { fontSize: 14, fontWeight: "600", color: "#2E2059" },
  infoSubtitle: { fontSize: 12, color: "#777", marginTop: 3 },
  scanButton: {
    flexDirection: "row",
    borderWidth: 1,
    borderColor: "#4F36E8",
    borderRadius: 10,
    paddingVertical: 12,
    justifyContent: "center",
    alignItems: "center",
    marginVertical: 12,
  },
  scanText: { color: "#4F36E8", fontWeight: "600", marginLeft: 8 },
  purchaseBox: { marginTop: 6 },
  purchaseHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  purchaseTitle: { color: "#4F36E8", fontWeight: "600" },
  editBtn: { color: "#4F36E8", fontWeight: "600" },
  invoiceText: { color: "#444", marginTop: 4 },
  dateText: { color: "#333", marginTop: 2 },
  label: { fontWeight: "600", fontSize: 13, marginTop: 20, color: "#222" },
  inputBox: {
    flexDirection: "row",
    alignItems: "center",
    borderColor: "#ddd",
    borderWidth: 1,
    borderRadius: 8,
    backgroundColor: "#fff",
    paddingHorizontal: 10,
    marginTop: 6,
  },
  input: { flex: 1, padding: 8, fontSize: 14, color: "#000" },
  mobileBtn: { marginTop: 6 },
  mobileText: { color: "#4F36E8", fontWeight: "500" },
  addItemsBtn: {
    backgroundColor: "#F5F3FF",
    borderRadius: 8,
    paddingVertical: 14,
    alignItems: "center",
    marginTop: 10,
  },
  addItemsText: { color: "#4F36E8", fontWeight: "600" },
  itemList: { marginTop: 12 },
  itemCard: {
    flexDirection: "row",
    justifyContent: "space-between",
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 8,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: "#eee",
  },
  itemName: { fontWeight: "600", fontSize: 14, color: "#222" },
  itemPrice: { color: "#4F36E8", fontWeight: "500" },
  footer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    borderTopWidth: 1,
    borderTopColor: "#eee",
    paddingVertical: 12,
    paddingBottom:40
  },
  footerText: { color: "#2EAF5E", fontSize: 12, marginLeft: 6 },
  modalOverlay: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0,0,0,0.4)",
  },
  modalContent: {
    backgroundColor: "#fff",
    width: "85%",
    borderRadius: 12,
    padding: 20,
    elevation: 4,
  },
  modalTitle: { fontSize: 16, fontWeight: "600", color: "#2E2059" },
  modalInput: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
    marginTop: 10,
    padding: 10,
    fontSize: 14,
  },
  modalAddBtn: {
    backgroundColor: "#4F36E8",
    borderRadius: 8,
    marginTop: 14,
    paddingVertical: 10,
    alignItems: "center",
  },
  modalAddText: { color: "#fff", fontWeight: "600" },
  modalClose: { alignItems: "center", marginTop: 8 },
  modalCloseText: { color: "#4F36E8", fontWeight: "600" },
});
