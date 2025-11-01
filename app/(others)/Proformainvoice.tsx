import { Ionicons } from "@expo/vector-icons";
import DateTimePicker from "@react-native-community/datetimepicker";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
    Modal,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";

export default function Proformainvoice() {
  const router = useRouter();
  const [partyName, setPartyName] = useState("");
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [invoiceDate, setInvoiceDate] = useState(new Date());
  const [modalVisible, setModalVisible] = useState(false);
  const [itemName, setItemName] = useState("");
  const [qty, setQty] = useState("");
  const [price, setPrice] = useState("");
  const [items, setItems] = useState([]);

  const handleDateChange = (event, selectedDate) => {
    const currentDate = selectedDate || invoiceDate;
    setShowDatePicker(false);
    setInvoiceDate(currentDate);
  };

  const addItem = () => {
    if (!itemName || !qty || !price) return;
    const newItem = { name: itemName, qty: Number(qty), price: Number(price) };
    setItems([...items, newItem]);
    setItemName("");
    setQty("");
    setPrice("");
    setModalVisible(false);
  };

  const removeItem = (index) => {
    const updated = items.filter((_, i) => i !== index);
    setItems(updated);
  };

  const totalAmount = items.reduce(
    (sum, item) => sum + item.qty * item.price,
    0
  );

  const formattedDate = invoiceDate.toDateString();

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color="#333" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Create Proforma Invoice</Text>
        <Ionicons name="document-text-outline" size={22} color="#4a57f3" />
      </View>

      <View style={styles.section}>
        <View style={styles.rowBetween}>
          <Text style={styles.invoiceNumber}>Proforma Invoice #1</Text>
          <TouchableOpacity
            onPress={() => setShowDatePicker(true)}
            style={styles.editBtn}
          >
            <Text style={styles.editText}>EDIT</Text>
          </TouchableOpacity>
        </View>
        <Text style={styles.dateText}>{formattedDate}</Text>
      </View>

      {showDatePicker && (
        <DateTimePicker
          value={invoiceDate}
          mode="date"
          display="calendar"
          onChange={handleDateChange}
        />
      )}

      <View style={styles.section}>
        <Text style={styles.label}>
          PARTY NAME <Text style={{ color: "red" }}>*</Text>
        </Text>
        <View style={styles.inputContainer}>
          <Ionicons
            name="person-circle-outline"
            size={20}
            color="#888"
            style={{ marginRight: 6 }}
          />
          <TextInput
            placeholder="Search/Create Party"
            style={styles.input}
            value={partyName}
            onChangeText={setPartyName}
          />
          <Ionicons name="chevron-down" size={18} color="#666" />
        </View>
        <TouchableOpacity style={styles.addMobile}>
          <Text style={styles.addMobileText}>+ Mobile Number</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.section}>
        <Text style={styles.label}>ITEMS</Text>
        {items.length === 0 ? (
          <TouchableOpacity
            style={styles.addItemBox}
            onPress={() => setModalVisible(true)}
          >
            <Text style={styles.addItemText}>Add Items</Text>
          </TouchableOpacity>
        ) : (
          <>
            {items.map((item, index) => (
              <View key={index} style={styles.itemRow}>
                <View>
                  <Text style={styles.itemName}>{item.name}</Text>
                  <Text style={styles.itemSub}>
                    {item.qty} × ₹{item.price}
                  </Text>
                </View>
                <View style={styles.rowBetween}>
                  <Text style={styles.itemTotal}>
                    ₹{item.qty * item.price}
                  </Text>
                  <TouchableOpacity onPress={() => removeItem(index)}>
                    <Ionicons name="close-circle" size={20} color="#d33" />
                  </TouchableOpacity>
                </View>
              </View>
            ))}
            <TouchableOpacity
              style={[styles.addItemBox, { marginTop: 10 }]}
              onPress={() => setModalVisible(true)}
            >
              <Text style={styles.addItemText}>+ Add More</Text>
            </TouchableOpacity>
          </>
        )}
      </View>

      <View style={styles.section}>
        <View style={styles.rowBetween}>
          <Text style={styles.totalText}>Total</Text>
          <Text style={styles.totalAmount}>₹{totalAmount}</Text>
        </View>
      </View>

      <View style={styles.footer}>
        <Ionicons name="lock-closed-outline" size={16} color="green" />
        <Text style={styles.footerText}>
          Your data is safe. Only you can see this data.
        </Text>
      </View>

      <Modal visible={modalVisible} transparent animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            <Text style={styles.modalTitle}>Add Item</Text>
            <TextInput
              placeholder="Item Name"
              style={styles.modalInput}
              value={itemName}
              onChangeText={setItemName}
            />
            <TextInput
              placeholder="Quantity"
              keyboardType="numeric"
              style={styles.modalInput}
              value={qty}
              onChangeText={setQty}
            />
            <TextInput
              placeholder="Price"
              keyboardType="numeric"
              style={styles.modalInput}
              value={price}
              onChangeText={setPrice}
            />
            <TouchableOpacity style={styles.modalAddBtn} onPress={addItem}>
              <Text style={styles.modalAddText}>Add</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.modalClose}
              onPress={() => setModalVisible(false)}
            >
              <Ionicons name="close" size={24} color="#000" />
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f9f9ff", paddingHorizontal: 15 },
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 15,
    justifyContent: "space-between",
    marginTop:40
  },
  headerTitle: { fontSize: 18, fontWeight: "600", color: "#222" },
  section: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 15,
    marginBottom: 12,
    elevation: 1,
  },
  rowBetween: { flexDirection: "row", justifyContent: "space-between" },
  invoiceNumber: { color: "#4a57f3", fontWeight: "600", fontSize: 15 },
  editBtn: {
    borderWidth: 1,
    borderColor: "#4a57f3",
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 4,
  },
  editText: { color: "#4a57f3", fontWeight: "600" },
  dateText: { marginTop: 4, color: "#555", fontSize: 13 },
  label: { fontWeight: "600", marginBottom: 6, color: "#444" },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#f2f2f7",
    borderRadius: 10,
    paddingHorizontal: 10,
    paddingVertical: 10,
  },
  input: { flex: 1, fontSize: 15, color: "#000" },
  addMobile: { marginTop: 6 },
  addMobileText: { color: "#4a57f3", fontWeight: "500" },
  addItemBox: {
    backgroundColor: "#f2f0ff",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
  },
  addItemText: { color: "#4a57f3", fontWeight: "600" },
  itemRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    backgroundColor: "#f6f6f6",
    padding: 10,
    borderRadius: 8,
    marginTop: 6,
  },
  itemName: { fontWeight: "600", color: "#333" },
  itemSub: { color: "#777", fontSize: 12 },
  itemTotal: { color: "#111", fontWeight: "600", marginRight: 10 },
  totalText: { fontSize: 16, fontWeight: "700", color: "#333" },
  totalAmount: { fontSize: 16, fontWeight: "700", color: "#4a57f3" },
  footer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 40,
  },
  footerText: { marginLeft: 6, color: "green", fontSize: 12 },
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
  },
  modalTitle: { fontSize: 18, fontWeight: "700", marginBottom: 10 },
  modalInput: {
    backgroundColor: "#f5f5f5",
    borderRadius: 8,
    padding: 10,
    marginVertical: 6,
  },
  modalAddBtn: {
    backgroundColor: "#4a57f3",
    borderRadius: 10,
    alignItems: "center",
    paddingVertical: 12,
    marginTop: 10,
  },
  modalAddText: { color: "#fff", fontWeight: "600" },
  modalClose: {
    alignSelf: "center",
    marginTop: 10,
    backgroundColor: "#eee",
    borderRadius: 25,
    padding: 8,
  },
});
