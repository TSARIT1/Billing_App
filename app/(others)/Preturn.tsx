import { Ionicons } from "@expo/vector-icons";
import DateTimePicker from "@react-native-community/datetimepicker";

import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
    FlatList,
    Modal,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";

export default function Preturn() {
  const router = useRouter();
  const [partyName, setPartyName] = useState("");
  const [date, setDate] = useState(new Date());
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [showPartyModal, setShowPartyModal] = useState(false);
  const [showItemModal, setShowItemModal] = useState(false);
  const [items, setItems] = useState([]);

  const parties = [
    "A1 Traders",
    "Smart Electronics",
    "Lucky Sales",
    "Om Hardware",
    "Star Mart",
  ];

  const availableItems = [
    { id: "1", name: "Product A", price: 120 },
    { id: "2", name: "Product B", price: 80 },
    { id: "3", name: "Product C", price: 60 },
  ];

  const addItem = (item) => {
    setItems((prev) => [...prev, item]);
    setShowItemModal(false);
  };

  const onDateChange = (event, selectedDate) => {
    const currentDate = selectedDate || date;
    setShowDatePicker(false);
    setDate(currentDate);
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={22} color="#4A4A4A" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Create Purchase Return</Text>
        <Ionicons name="document-text-outline" size={22} color="#4A4A4A" />
      </View>

      <ScrollView
        style={{ flex: 1 }}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 100 }}
      >
        <View style={styles.invoiceBox}>
          <Text style={styles.invoiceLink}>Purchase Return #1</Text>

          <View style={styles.dateRow}>
            <Text style={styles.dateText}>
              {date.toDateString()} - 7 day(s) to due
            </Text>
            <TouchableOpacity
              style={styles.editBtn}
              onPress={() => setShowDatePicker(true)}
            >
              <Text style={styles.editText}>EDIT</Text>
            </TouchableOpacity>
          </View>
        </View>
        <Text style={styles.label}>
          PARTY NAME <Text style={{ color: "red" }}>*</Text>
        </Text>

        <TouchableOpacity
          style={styles.inputRow}
          onPress={() => setShowPartyModal(true)}
        >
          <Ionicons name="person-outline" size={20} color="#888" />
          <TextInput
            style={styles.input}
            placeholder="Search/Create Party"
            editable={false}
            value={partyName}
          />
        </TouchableOpacity>

        <TouchableOpacity>
          <Text style={styles.mobileText}>+ Mobile Number</Text>
        </TouchableOpacity>
        <Text style={styles.sectionTitle}>ITEMS</Text>

        <TouchableOpacity
          style={styles.addItemBtn}
          onPress={() => setShowItemModal(true)}
        >
          <Text style={styles.addItemText}>Add Items</Text>
        </TouchableOpacity>

        {items.length > 0 && (
          <View style={styles.itemList}>
            {items.map((item, index) => (
              <View key={index} style={styles.itemCard}>
                <Text style={styles.itemName}>{item.name}</Text>
                <Text style={styles.itemPrice}>₹{item.price}</Text>
              </View>
            ))}
          </View>
        )}
      </ScrollView>
      <TouchableOpacity style={styles.saveBtn}>
        <Text style={styles.saveText}>Save Sales Return</Text>
      </TouchableOpacity>
      <View style={styles.footer}>
        <Ionicons name="lock-closed-outline" size={16} color="green" />
        <Text style={styles.footerText}>
          Your data is safe.{" "}
          <Text style={{ color: "#666" }}>Only you can see this data.</Text>
        </Text>
      </View>
      {showDatePicker && (
        <DateTimePicker
          value={date}
          mode="date"
          display="calendar"
          onChange={onDateChange}
        />
      )}
      <Modal visible={showPartyModal} animationType="slide">
        <View style={styles.modalContainer}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>Select Party</Text>
            <TouchableOpacity onPress={() => setShowPartyModal(false)}>
              <Ionicons name="close" size={24} color="#333" />
            </TouchableOpacity>
          </View>
          <FlatList
            data={parties}
            keyExtractor={(item) => item}
            renderItem={({ item }) => (
              <TouchableOpacity
                style={styles.partyItem}
                onPress={() => {
                  setPartyName(item);
                  setShowPartyModal(false);
                }}
              >
                <Text style={styles.partyName}>{item}</Text>
              </TouchableOpacity>
            )}
          />
        </View>
      </Modal>
      <Modal visible={showItemModal} animationType="slide">
        <View style={styles.modalContainer}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>Select Item</Text>
            <TouchableOpacity onPress={() => setShowItemModal(false)}>
              <Ionicons name="close" size={24} color="#333" />
            </TouchableOpacity>
          </View>
          <FlatList
            data={availableItems}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <TouchableOpacity
                style={styles.partyItem}
                onPress={() => addItem(item)}
              >
                <Text style={styles.partyName}>
                  {item.name} — ₹{item.price}
                </Text>
              </TouchableOpacity>
            )}
          />
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F8F9FF" },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#FFF",
    paddingHorizontal: 15,
    paddingVertical: 17,
    elevation: 3,
    marginTop:25
  },
  backBtn: { paddingRight: 10 },
  headerTitle: { fontSize: 16, fontWeight: "600", color: "#2D2D2D" },
  invoiceBox: {
    backgroundColor: "#FFF",
    margin: 15,
    borderRadius: 10,
    padding: 15,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 1 },
    shadowRadius: 3,
    elevation: 2,
  },
  invoiceLink: { color: "#4A57F3", fontWeight: "600", fontSize: 14 },
  dateRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 6,
    alignItems: "center",
  },
  dateText: { color: "#555", fontSize: 13 },
  editBtn: {
    borderWidth: 1,
    borderColor: "#C4C4C4",
    borderRadius: 15,
    paddingHorizontal: 10,
    paddingVertical: 2,
  },
  editText: { fontSize: 12, fontWeight: "600", color: "#666" },
  label: {
    fontSize: 13,
    color: "#444",
    fontWeight: "600",
    marginLeft: 18,
    marginTop: 8,
    marginBottom: 4,
  },
  inputRow: {
    backgroundColor: "#FFF",
    flexDirection: "row",
    alignItems: "center",
    marginHorizontal: 15,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#E0E0E0",
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  input: {
    flex: 1,
    fontSize: 14,
    marginLeft: 8,
    color: "#333",
  },
  mobileText: {
    color: "#4A57F3",
    marginLeft: 25,
    marginTop: 5,
    fontWeight: "500",
  },
  sectionTitle: {
    marginLeft: 18,
    marginTop: 20,
    marginBottom: 6,
    color: "#444",
    fontWeight: "700",
    fontSize: 13,
  },
  addItemBtn: {
    backgroundColor: "#EFE8FF",
    borderRadius: 8,
    marginHorizontal: 15,
    paddingVertical: 12,
    alignItems: "center",
  },
  addItemText: { color: "#5C44F3", fontWeight: "600", fontSize: 14 },
  itemList: { marginTop: 10, marginHorizontal: 15 },
  itemCard: {
    backgroundColor: "#FFF",
    borderRadius: 8,
    padding: 10,
    marginBottom: 8,
    flexDirection: "row",
    justifyContent: "space-between",
    borderWidth: 1,
    borderColor: "#E0E0E0",
  },
  itemName: { fontSize: 14, fontWeight: "600", color: "#333" },
  itemPrice: { fontSize: 14, color: "#555" },
  saveBtn: {
    position: "absolute",
    bottom: 55,
    left: 20,
    right: 20,
    backgroundColor: "#4A57F3",
    borderRadius: 25,
    alignItems: "center",
    paddingVertical: 12,
  },
  saveText: { color: "#FFF", fontWeight: "600", fontSize: 15 },
  footer: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: "#F9FFF9",
    borderTopWidth: 1,
    borderColor: "#E0E0E0",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 8,
    paddingHorizontal: 10,
  },
  footerText: {
    fontSize: 12,
    marginLeft: 5,
    color: "green",
    fontWeight: "500",
  },
  modalContainer: {
    flex: 1,
    backgroundColor: "#FFF",
    paddingTop: 50,
    paddingHorizontal: 15,
  },
  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 15,
  },
  modalTitle: { fontSize: 16, fontWeight: "700", color: "#222" },
  partyItem: {
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: "#EAEAEA",
  },
  partyName: { fontSize: 14, color: "#333" },
});
