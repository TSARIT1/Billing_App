import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from "react-native";

export default function CreateNewItem() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState("Pricing");
  const [itemType, setItemType] = useState("Product");
  const [lowStock, setLowStock] = useState(false);
  const [showInStore, setShowInStore] = useState(true);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color="#000" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Create New Item</Text>
        <Ionicons name="settings-outline" size={22} color="#6C47C1" />
      </View>

      <ScrollView contentContainerStyle={styles.scroll}>
        <Text style={styles.label}>
          Item Name<Text style={{ color: "red" }}> *</Text>
        </Text>
        <TextInput
          style={styles.input}
          placeholder="Ex: Kissan Fruit Jam 500 gm"
          placeholderTextColor="#aaa"
        />

        <Text style={styles.label}>Item Type</Text>
        <View style={styles.typeRow}>
          <TouchableOpacity
            style={[styles.typeBtn, itemType === "Product" && styles.activeTypeBtn]}
            onPress={() => setItemType("Product")}
          >
            <Text style={[styles.typeText, itemType === "Product" && styles.activeTypeText]}>
              Product
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.typeBtn, itemType === "Service" && styles.activeTypeBtn]}
            onPress={() => setItemType("Service")}
          >
            <Text style={[styles.typeText, itemType === "Service" && styles.activeTypeText]}>
              Service
            </Text>
          </TouchableOpacity>
        </View>

        <View style={styles.tabRow}>
          {["Pricing", "Stock", "Other", "Party Wise Prices"].map((tab) => (
            <TouchableOpacity key={tab} onPress={() => setActiveTab(tab)}>
              <Text style={[styles.tabText, activeTab === tab && styles.activeTabText]}>{tab}</Text>
              {activeTab === tab && <View style={styles.activeLine} />}
            </TouchableOpacity>
          ))}
        </View>

        {activeTab === "Pricing" && (
          <View style={styles.section}>
            <Text style={styles.label}>Unit</Text>
            <TextInput
              style={styles.input}
              placeholder="PCS"
              placeholderTextColor="#000"
              value="PCS"
            />

            <Text style={styles.label}>Sales Price</Text>
            <View style={styles.row}>
              <TextInput
                style={[styles.input, { flex: 1, marginRight: 10 }]}
                placeholder="₹ 130"
                placeholderTextColor="#000"
              />
              <TouchableOpacity style={styles.dropdown}>
                <Text style={styles.dropdownText}>Without Tax</Text>
                <Ionicons name="chevron-down" size={18} color="#000" />
              </TouchableOpacity>
            </View>

            <Text style={styles.label}>Purchase Price</Text>
            <View style={styles.row}>
              <TextInput
                style={[styles.input, { flex: 1, marginRight: 10 }]}
                placeholder="₹ 115"
                placeholderTextColor="#000"
              />
              <TouchableOpacity style={styles.dropdown}>
                <Text style={styles.dropdownText}>Without Tax</Text>
                <Ionicons name="chevron-down" size={18} color="#000" />
              </TouchableOpacity>
            </View>

            <Text style={styles.label}>GST</Text>
            <TouchableOpacity style={styles.dropdown}>
              <Text style={styles.dropdownText}>None</Text>
              <Ionicons name="chevron-down" size={18} color="#000" />
            </TouchableOpacity>

            <Text style={styles.label}>HSN</Text>
            <TextInput style={styles.input} placeholder="Enter HSN" placeholderTextColor="#aaa" />
          </View>
        )}

        {activeTab === "Stock" && (
          <View style={styles.section}>
            <Text style={styles.label}>Opening Stock</Text>
            <TextInput style={styles.input} placeholder="Ex: 35" placeholderTextColor="#aaa" />

            <Text style={styles.label}>As of Date</Text>
            <TouchableOpacity style={styles.dropdown}>
              <Text style={styles.dropdownText}>Select Date</Text>
              <Ionicons name="calendar-outline" size={18} color="#000" />
            </TouchableOpacity>

            <Text style={styles.label}>Item Code</Text>
            <TextInput style={styles.input} placeholder="Ex: 1189993849345" placeholderTextColor="#aaa" />

            <View style={styles.row}>
              <TouchableOpacity style={[styles.actionBtn, { marginRight: 10 }]}>
                <Ionicons name="barcode-outline" size={16} color="#6C47C1" />
                <Text style={styles.actionText}>Generate</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.actionBtn}>
                <Ionicons name="scan-outline" size={16} color="#6C47C1" />
                <Text style={styles.actionText}>Scan Barcode</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.toggleRow}>
              <Ionicons name="alert-circle-outline" size={18} color="#6C47C1" />
              <Text style={{ color: "#333", marginLeft: 8 }}>Low stock alert</Text>
              <View style={{ flex: 1 }} />
              <Switch value={lowStock} onValueChange={setLowStock} />
            </View>
          </View>
        )}

        {activeTab === "Other" && (
          <View style={styles.section}>
            <TouchableOpacity style={styles.imageBox}>
              <Ionicons name="camera-outline" size={28} color="#6C47C1" />
              <Text style={{ color: "#6C47C1", fontWeight: "500", marginTop: 6 }}>Add Image</Text>
            </TouchableOpacity>

            <Text style={styles.label}>Item Category</Text>
            <TouchableOpacity style={styles.dropdown}>
              <Text style={styles.dropdownText}>Select Category</Text>
              <Ionicons name="chevron-down" size={18} color="#000" />
            </TouchableOpacity>

            <Text style={styles.label}>Custom Fields</Text>
            <TouchableOpacity style={styles.addFieldBtn}>
              <Text style={{ color: "#6C47C1", fontWeight: "500" }}>Add Fields to Item</Text>
            </TouchableOpacity>

            <Text style={styles.label}>Item Description</Text>
            <TextInput
              style={styles.input}
              placeholder="Ex: 100% Real Mixed Fruit Jam"
              placeholderTextColor="#aaa"
            />

            <View style={styles.toggleRow}>
              <Text style={{ color: "#333" }}>Show in Online Store</Text>
              <View style={{ flex: 1 }} />
              <Switch value={showInStore} onValueChange={setShowInStore} />
            </View>
          </View>
        )}

        {activeTab === "Party Wise Prices" && (
          <View style={styles.centerBox}>
            <Ionicons name="cash-outline" size={40} color="#6C47C1" />
            <Text style={styles.centerText}>
              To enable Party Wise Prices and set custom prices for parties,
              please save the item first
            </Text>
          </View>
        )}
      </ScrollView>

      <TouchableOpacity style={styles.saveBtn}>
        <Text style={styles.saveText}>Save</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 16,
    borderBottomWidth: 0.5,
    borderColor: "#ddd",
    marginTop: 20,
  },
  headerTitle: { fontSize: 18, fontWeight: "600", color: "#000" },
  scroll: { padding: 16, paddingBottom: 100 },
  label: { fontSize: 14, color: "#333", marginTop: 10, marginBottom: 5 },
  input: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
    padding: 10,
    fontSize: 14,
    color: "#000",
  },
  typeRow: { flexDirection: "row", marginTop: 6, marginBottom: 10 },
  typeBtn: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 20,
    paddingVertical: 6,
    paddingHorizontal: 20,
    marginRight: 10,
  },
  activeTypeBtn: { backgroundColor: "#F4EDFF", borderColor: "#6C47C1" },
  typeText: { fontSize: 14, color: "#555" },
  activeTypeText: { color: "#6C47C1", fontWeight: "500" },
  tabRow: { flexDirection: "row", justifyContent: "space-between", marginVertical: 15 },
  tabText: { fontSize: 14, color: "#555", paddingBottom: 6 },
  activeTabText: { color: "#6C47C1", fontWeight: "600" },
  activeLine: { height: 2, backgroundColor: "#6C47C1", borderRadius: 2 },
  section: { marginTop: 10 },
  row: { flexDirection: "row", alignItems: "center" },
  dropdown: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 10,
  },
  dropdownText: { color: "#000", fontSize: 14, marginRight: 5 },
  actionBtn: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#6C47C1",
    borderRadius: 10,
    paddingVertical: 8,
    paddingHorizontal: 12,
  },
  actionText: { color: "#6C47C1", fontWeight: "500", marginLeft: 6 },
  toggleRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 20,
  },
  imageBox: {
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 10,
    paddingVertical: 25,
    marginBottom: 15,
  },
  addFieldBtn: {
    borderWidth: 1,
    borderColor: "#6C47C1",
    borderRadius: 8,
    alignItems: "center",
    paddingVertical: 10,
  },
  centerBox: {
    alignItems: "center",
    justifyContent: "center",
    marginTop: 80,
    paddingHorizontal: 30,
  },
  centerText: {
    textAlign: "center",
    color: "#555",
    marginTop: 10,
    fontSize: 14,
  },
  saveBtn: {
    backgroundColor: "#6C47C1",
    paddingVertical: 14,
    alignItems: "center",
    justifyContent: "center",
    position: "absolute",
    bottom: 20,
    left: 0,
    right: 0,
  },
  saveText: { color: "#fff", fontSize: 16, fontWeight: "600" },
});
