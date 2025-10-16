import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function Item() {
  return (
    <View style={styles.container}>
      <View style={styles.filterRow}>
        <TouchableOpacity style={styles.filterBox}>
          <Text style={styles.filterText}>Low Stock</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.filterBox}>
          <Text style={styles.filterText}>Select Category</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.filterBox}>
          <Ionicons name="filter-outline" size={13} color="#374151" />
          <Text style={[styles.filterText, { marginLeft: 4 }]}>Filter By</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.emptyContainer}>
        <MaterialCommunityIcons name="cube-outline" size={65} color="#D1D5DB" />
        <Text style={styles.emptyTitle}>No Items Found</Text>
        <Text style={styles.emptySubtitle}>
          Please search for a different item or create a new item
        </Text>
      </View>

      <View style={styles.bottomButtons}>
        <LinearGradient
          colors={["#8A5CF6", "#6C47C1"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.createBtn}
        >
          <Ionicons name="add-outline" size={18} color="#fff" />
          <Text style={styles.createBtnText}>Create New Item</Text>
        </LinearGradient>

        <TouchableOpacity style={styles.bulkBtn}>
          <Ionicons name="duplicate-outline" size={18} color="#fff" />
          <Text style={styles.bulkBtnText}>Bulk Action</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F9FAFB",
  },

  
  filterRow: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginTop: 40,
    paddingHorizontal: 8,
  },
  filterBox: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F3F4F6",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    width: "30%",
    justifyContent: "center",
    paddingVertical: 10,
  },
  filterText: {
    fontSize: 13,
    fontWeight: "500",
    color: "#374151",
  },

  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  emptyTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#4B5563",
    marginTop: 10,
  },
  emptySubtitle: {
    color: "#9CA3AF",
    fontSize: 13,
    marginTop: 4,
    textAlign: "center",
    paddingHorizontal: 30,
  },

  bottomButtons: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 10,
    paddingVertical: 18,
    backgroundColor: "#fff",
    borderTopWidth: 0.5,
    borderColor: "#E5E7EB",
  },
  createBtn: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 30,
    paddingHorizontal: 18,
    paddingVertical: 10,
    elevation: 2,
  },
  bulkBtn: {
    backgroundColor: "#1E1E2E",
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 30,
    paddingHorizontal: 18,
    paddingVertical: 10,
    elevation: 2,
  },
  createBtnText: {
    color: "#fff",
    marginLeft: 6,
    fontWeight: "500",
    fontSize: 13,
  },
  bulkBtnText: {
    color: "#fff",
    marginLeft: 6,
    fontWeight: "500",
    fontSize: 13,
  },
});
