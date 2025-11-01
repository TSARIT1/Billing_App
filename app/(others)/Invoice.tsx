import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
    Alert,
    FlatList,
    Modal,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";



export default function Invoice() {
  const [partyName, setPartyName] = useState("");
  const [mobileNumber, setMobileNumber] = useState("");
  const [showPartyModal, setShowPartyModal] = useState(false);
  const [showAddItemModal, setShowAddItemModal] = useState(false);
  const [newItem, setNewItem] = useState("");
  const [items, setItems] = useState([]);
  const router = useRouter();
  const BackToHome =()=>{
    router.replace("/(tabs)/home")
  }
  const [dueDays, setDueDays] = useState(7);
  const partyList = ["Shah Traders", "Ayaz Electronics", "Global Mart"];

  const handleAddItem = () => {
    if (!newItem.trim()) {
      Alert.alert("Please enter item name");
      return;
    }
    setItems([...items, newItem]);
    setNewItem("");
    setShowAddItemModal(false);
  };

  const handleEditDueDate = () => {
    setDueDays((prev) => (prev === 7 ? 10 : 7));
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={BackToHome}>
          <Ionicons name="arrow-back" size={22} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Create Bill / Invoice</Text>
        <Ionicons name="document-text-outline" size={22} color="#fff" />
      </View>
      <View style={styles.invoiceInfo}>
        <View>
          <Text style={styles.invoiceNumber}>Invoice #3</Text>
          <Text style={styles.invoiceDate}>
            21 Oct 2025 - {dueDays} day(s) to due
          </Text>
        </View>
        <TouchableOpacity style={styles.editBtn} onPress={handleEditDueDate}>
          <Text style={styles.editText}>EDIT</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.section}>
        <Text style={styles.label}>PARTY NAME *</Text>
        <TouchableOpacity
          style={styles.inputContainer}
          onPress={() => setShowPartyModal(true)}
        >
          <Ionicons name="person-outline" size={18} color="#777" />
          <Text
            style={[
              styles.textInput,
              { color: partyName ? "#000" : "#999" },
            ]}
          >
            {partyName || "Search/Create Party"}
          </Text>
          <Ionicons name="chevron-down-outline" size={18} color="#999" />
        </TouchableOpacity>

        <View style={styles.addMobile}>
          <Ionicons name="call-outline" size={16} color="#3B82F6" />
          <TextInput
            style={styles.mobileInput}
            placeholder="+ Mobile Number"
            keyboardType="phone-pad"
            placeholderTextColor="#3B82F6"
            value={mobileNumber}
            onChangeText={setMobileNumber}
          />
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.label}>ITEMS</Text>
        <TouchableOpacity
          style={styles.addItemBtn}
          onPress={() => setShowAddItemModal(true)}
        >
          <Text style={styles.addItemText}>+ Add Items</Text>
        </TouchableOpacity>

        {items.length > 0 && (
          <View style={styles.itemList}>
            {items.map((it, index) => (
              <View key={index} style={styles.itemRow}>
                <Text style={styles.itemText}>{it}</Text>
                <TouchableOpacity
                  onPress={() =>
                    setItems(items.filter((_, i) => i !== index))
                  }
                >
                  <Ionicons name="close" size={18} color="#EF4444" />
                </TouchableOpacity>
              </View>
            ))}
          </View>
        )}
      </View>
      <View style={styles.safeBox}>
        <Ionicons name="lock-closed-outline" size={16} color="#16A34A" />
        <Text style={styles.safeText}>
          Your data is <Text style={{ fontWeight: "600" }}>safe.</Text> Only you
          can see this data
        </Text>
      </View>
      <Modal visible={showPartyModal} transparent animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={styles.modalBox}>
            <Text style={styles.modalTitle}>Select or Create Party</Text>
            <FlatList
              data={partyList}
              keyExtractor={(item) => item}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={styles.partyOption}
                  onPress={() => {
                    setPartyName(item);
                    setShowPartyModal(false);
                  }}
                >
                  <Text style={styles.partyText}>{item}</Text>
                </TouchableOpacity>
              )}
            />
            <TextInput
              style={styles.newPartyInput}
              placeholder="Enter new party name"
              value={partyName}
              onChangeText={setPartyName}
            />
            <TouchableOpacity
              style={styles.saveBtn}
              onPress={() => setShowPartyModal(false)}
            >
              <Text style={styles.saveText}>Done</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
      <Modal visible={showAddItemModal} transparent animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={styles.modalBox}>
            <Text style={styles.modalTitle}>Add New Item</Text>
            <TextInput
              style={styles.newPartyInput}
              placeholder="Enter item name"
              value={newItem}
              onChangeText={setNewItem}
            />
            <TouchableOpacity style={styles.saveBtn} onPress={handleAddItem}>
              <Text style={styles.saveText}>Add Item</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F6F7FB",
  },
  header: {
    backgroundColor: "#3B82F6",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 15,
    paddingTop: 20,
    paddingBottom: 15,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    marginTop:40
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#fff",
  },
  invoiceInfo: {
    margin: 15,
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 15,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  invoiceNumber: {
    color: "#3B82F6",
    fontWeight: "600",
    fontSize: 15,
  },
  invoiceDate: {
    color: "#666",
    fontSize: 12,
    marginTop: 3,
  },
  editBtn: {
    borderWidth: 1,
    borderColor: "#3B82F6",
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 5,
  },
  editText: {
    color: "#3B82F6",
    fontWeight: "600",
  },
  section: {
    marginHorizontal: 15,
    marginTop: 15,
  },
  label: {
    fontWeight: "600",
    color: "#333",
    marginBottom: 6,
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#ddd",
    paddingHorizontal: 10,
    paddingVertical: 10,
  },
  textInput: {
    flex: 1,
    marginLeft: 8,
    fontSize: 14,
  },
  addMobile: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 10,
  },
  mobileInput: {
    marginLeft: 6,
    color: "#3B82F6",
    fontWeight: "500",
    flex: 1,
  },
  addItemBtn: {
    backgroundColor: "#EEF3FF",
    borderRadius: 10,
    paddingVertical: 14,
    alignItems: "center",
  },
  addItemText: {
    color: "#3B82F6",
    fontWeight: "600",
  },
  itemList: {
    marginTop: 10,
  },
  itemRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 8,
    marginBottom: 6,
  },
  itemText: {
    color: "#333",
    fontWeight: "500",
  },
  safeBox: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 30,
    paddingVertical: 20,
  },
  safeText: {
    color: "#16A34A",
    marginLeft: 6,
    fontSize: 13,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.4)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalBox: {
    width: "85%",
    backgroundColor: "#fff",
    borderRadius: 15,
    padding: 20,
  },
  modalTitle: {
    fontWeight: "600",
    fontSize: 16,
    marginBottom: 10,
    textAlign: "center",
  },
  partyOption: {
    paddingVertical: 10,
  },
  partyText: {
    fontSize: 14,
    color: "#333",
  },
  newPartyInput: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 10,
    padding: 10,
    marginTop: 10,
  },
  saveBtn: {
    marginTop: 15,
    backgroundColor: "#3B82F6",
    borderRadius: 10,
    paddingVertical: 10,
    alignItems: "center",
  },
  saveText: {
    color: "#fff",
    fontWeight: "600",
  },
});
