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

const CreatePartyScreen = () => {
  const [selectedTab, setSelectedTab] = useState("Business Info");
  const [partyType, setPartyType] = useState("Customer");
  const [showAddressModal, setShowAddressModal] = useState(false);
  const [address, setAddress] = useState(null);
  const [tempAddress, setTempAddress] = useState({
    name: "",
    phone: "",
    addressLine: "",
    city: "",
    state: "",
    pincode: "",
  });

  const handleSaveAddress = () => {
    setAddress(tempAddress);
    setShowAddressModal(false);
  };
const router=useRouter();
const goPartis =()=>{
    router.replace("/(tabs)/partis")
}
  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <Text style={styles.title}>  Create New Party</Text>
        <Text style={styles.label}>Party Name *</Text>
        <TextInput style={styles.input} placeholder="Ex: Ankit Mishra" />

        <View style={styles.row}>
          <View style={{ flex: 1, marginRight: 8 }}>
            <Text style={styles.label}>Contact Number</Text>
            <TextInput
              style={styles.input}
              placeholder="Ex: 9876543210"
              keyboardType="numeric"
            />
          </View>

          <View style={{ flex: 1 }}>
            <Text style={styles.label}>Party Type</Text>
            <View style={styles.partyTypeRow}>
              {["Customer", "Supplier"].map((type) => (
                <TouchableOpacity
                  key={type}
                  style={[
                    styles.partyTypeButton,
                    partyType === type && styles.partyTypeSelected,
                  ]}
                  onPress={() => setPartyType(type)}
                >
                  <Text
                    style={[
                      styles.partyTypeText,
                      partyType === type && styles.partyTypeTextSelected,
                    ]}
                  >
                    {type}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        </View>
        <View style={styles.tabRow}>
          {["Business Info", "Credit Info", "Other Details"].map((tab) => (
            <TouchableOpacity
              key={tab}
              style={[
                styles.tabButton,
                selectedTab === tab && styles.activeTabButton,
              ]}
              onPress={() => setSelectedTab(tab)}
            >
              <Text
                style={[
                  styles.tabText,
                  selectedTab === tab && styles.activeTabText,
                ]}
              >
                {tab}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
        {selectedTab === "Business Info" && (
          <View>
            <Text style={styles.label}>GST Number</Text>
            <TextInput style={styles.input} placeholder="Ex: 24AAACC1206D1ZM" />

            <Text style={styles.label}>PAN Number</Text>
            <TextInput style={styles.input} placeholder="Ex: AAACC1206D" />

            <TouchableOpacity
              style={styles.addressButton}
              onPress={() => setShowAddressModal(true)}
            >
              <Text style={styles.addressButtonText}>Billing Address</Text>
              {address && (
                <Text style={styles.addressSummary}>
                  {address.addressLine}, {address.city}
                </Text>
              )}
            </TouchableOpacity>
          </View>
        )}

        {selectedTab === "Credit Info" && (
          <View>
            <Text style={styles.label}>Opening Balance</Text>
            <View style={styles.row}>
              <TextInput
                style={[styles.input, { flex: 1 }]}
                placeholder="₹ 0.0"
                keyboardType="numeric"
              />
              <View style={styles.partyTypeRow}>
                <TouchableOpacity style={[styles.smallButton, { marginLeft: 10 }]}>
                  <Text style={styles.smallButtonText}>I receive</Text>
                </TouchableOpacity>
                <TouchableOpacity style={[styles.smallButton, { marginLeft: 6 }]}>
                  <Text style={styles.smallButtonText}>I pay</Text>
                </TouchableOpacity>
              </View>
            </View>

            <Text style={styles.label}>Credit Period (Days)</Text>
            <TextInput style={styles.input} placeholder="7 Days" />

            <Text style={styles.label}>Credit Limit</Text>
            <TextInput style={styles.input} placeholder="₹ 500.0" />
          </View>
        )}

        {selectedTab === "Other Details" && (
          <View>
            <Text style={styles.label}>Party Category</Text>
            <TextInput style={styles.input} placeholder="Select Category" />

            <Text style={styles.label}>Custom Fields</Text>
            <TouchableOpacity style={styles.addFieldButton}>
              <Text style={styles.addFieldText}>Add Fields to Party</Text>
            </TouchableOpacity>
          </View>
        )}
      </ScrollView>
      <View style={{
        display:"flex",
        flex:1,
        alignItems:"center"
      }}>
        <TouchableOpacity style={styles.saveButton}>
            <Text style={styles.saveButtonText}>Save</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.backButton} onPress={goPartis} >
            <Text style={styles.backButtonText}>Back</Text>
        </TouchableOpacity>
      </View>
      <Modal visible={showAddressModal} animationType="slide" transparent={true}>
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Billing Address</Text>

            <ScrollView>
              <Text style={styles.label}>Name</Text>
              <TextInput
                style={styles.input}
                placeholder="Full Name"
                value={tempAddress.name}
                onChangeText={(text) =>
                  setTempAddress({ ...tempAddress, name: text })
                }
              />

              <Text style={styles.label}>Phone</Text>
              <TextInput
                style={styles.input}
                placeholder="Phone Number"
                keyboardType="numeric"
                value={tempAddress.phone}
                onChangeText={(text) =>
                  setTempAddress({ ...tempAddress, phone: text })
                }
              />

              <Text style={styles.label}>Address Line</Text>
              <TextInput
                style={styles.input}
                placeholder="Address"
                value={tempAddress.addressLine}
                onChangeText={(text) =>
                  setTempAddress({ ...tempAddress, addressLine: text })
                }
              />

              <Text style={styles.label}>City</Text>
              <TextInput
                style={styles.input}
                placeholder="City"
                value={tempAddress.city}
                onChangeText={(text) =>
                  setTempAddress({ ...tempAddress, city: text })
                }
              />

              <Text style={styles.label}>State</Text>
              <TextInput
                style={styles.input}
                placeholder="State"
                value={tempAddress.state}
                onChangeText={(text) =>
                  setTempAddress({ ...tempAddress, state: text })
                }
              />

              <Text style={styles.label}>Pincode</Text>
              <TextInput
                style={styles.input}
                placeholder="Pincode"
                keyboardType="numeric"
                value={tempAddress.pincode}
                onChangeText={(text) =>
                  setTempAddress({ ...tempAddress, pincode: text })
                }
              />

              <View style={styles.modalButtonRow}>
                <TouchableOpacity
                  style={[styles.modalButton, { backgroundColor: "#ccc" }]}
                  onPress={() => setShowAddressModal(false)}
                >
                  <Text style={styles.modalButtonText}>Cancel</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={[styles.modalButton, { backgroundColor: "#5B2BC6" }]}
                  onPress={handleSaveAddress}
                >
                  <Text style={[styles.modalButtonText, { color: "#fff" }]}>
                    Save
                  </Text>
                </TouchableOpacity>
              </View>
            </ScrollView>
          </View>
        </View>
      </Modal>
    </View>
  );
};

export default CreatePartyScreen;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  scroll: { 
    padding: 16,
    paddingBottom: 100,
    marginTop:20

  },
  title: { fontSize: 20, fontWeight: "bold", marginBottom: 16, color: "#222" },
  
  label: { color: "#555", marginBottom: 6, marginTop: 10, fontSize: 14 },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 10,
    fontSize: 14,
    backgroundColor: "#FAFAFA",
  },
  row: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  partyTypeRow: { flexDirection: "row" },
  partyTypeButton: {
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 20,
    marginRight: 8,
  },
  partyTypeSelected: {
    backgroundColor: "#E9E6FF",
    borderColor: "#5B2BC6",
  },
  partyTypeText: { color: "#555" },
  partyTypeTextSelected: { color: "#5B2BC6", fontWeight: "600" },
  tabRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 20,
    marginBottom: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },
  tabButton: {
    flex: 1,
    alignItems: "center",
    paddingVertical: 10,
  },
  activeTabButton: {
    borderBottomWidth: 2,
    borderBottomColor: "#5B2BC6",
  },
  tabText: { color: "#777", fontSize: 14 },
  activeTabText: { color: "#5B2BC6", fontWeight: "bold" },
  addressButton: {
    marginTop: 12,
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 10,
    padding: 14,
  },
  addressButtonText: { color: "#5B2BC6", fontWeight: "600" },
  addressSummary: { fontSize: 12, color: "#666", marginTop: 6 },
  smallButton: {
    borderWidth: 1,
    borderColor: "#5B2BC6",
    borderRadius: 20,
    paddingVertical: 6,
    paddingHorizontal: 10,
  },
  smallButtonText: { color: "#5B2BC6", fontSize: 12 },
  addFieldButton: {
    marginTop: 10,
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 10,
    padding: 14,
    alignItems: "center",
  },
  addFieldText: { color: "#5B2BC6", fontWeight: "600" },
  saveButton: {
    backgroundColor: "#5B2BC6",
    paddingVertical: 16,
    alignItems: "center",
    justifyContent: "center",
    borderTopWidth: 1,
    borderColor: "#eee",
    position: "absolute",
    bottom: 60,
    width: "40%",
    borderRadius:50,
    marginLeft:150
  },
  saveButtonText: { color: "#fff", fontWeight: "bold", fontSize: 16 },
  backButton: {
    backgroundColor: "#eee",
    paddingVertical: 16,
    alignItems: "center",
    justifyContent: "center",
    borderTopWidth: 1,
    borderColor: "#eee",
    position: "absolute",
    bottom: 60,
    width: "40%",
    borderRadius:50,
    marginRight:160
  },
  backButtonText: { color: "#5B2BC6", fontWeight: "bold", fontSize: 16 },
  modalContainer: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.4)",
    justifyContent: "center",
    padding: 20,
  },
  modalContent: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 20,
    elevation: 5,
    maxHeight: "90%",
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#222",
    marginBottom: 10,
    textAlign: "center",
  },
  modalButtonRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 20,
  },
  modalButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: "center",
    marginHorizontal: 6,
  },
  modalButtonText: { fontWeight: "bold", color: "#333" },
});
