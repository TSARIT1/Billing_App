import { useRouter } from 'expo-router';
import React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const Partis = () => {
  
const router = useRouter();
const goCreate =()=>{
  router.replace("/(others)/CreatePartis")
}
  return (
    <View style={styles.mainContainer}>
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.filterRow}>
          <TouchableOpacity style={styles.filterButton}><Text>To Pay</Text></TouchableOpacity>
          <TouchableOpacity style={styles.filterButton}><Text>To Collect</Text></TouchableOpacity>
          <TouchableOpacity style={styles.filterButton}><Text>Category ⮟</Text></TouchableOpacity>
          <TouchableOpacity style={styles.filterButton}><Text>Filter By ⮟</Text></TouchableOpacity>
        </View>

        <View style={styles.adCard}>
          <Text style={{fontWeight: 'bold'}}>Grow your business 100x using Whatsapp Marketing</Text>
        </View>

        <View style={styles.partyCard}>
          <Text style={styles.title}>Cash Sale</Text>
          <Text style={styles.amount}>₹ 0.0</Text>
          <Text style={styles.subtitle}>Customer</Text>
        </View>
      </ScrollView>

      <TouchableOpacity 
        style={styles.createPartyButton}
        onPress={goCreate}
      >
        <Text style={styles.buttonText}>+ Create Party</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  mainContainer: { flex: 1, backgroundColor: '#F5F6FA' },
  container: { padding: 16, marginTop:40 },
  filterRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 16 },
  filterButton: { backgroundColor: '#ECECEC', padding: 10, borderRadius: 20, marginRight: 6 },
  adCard: { backgroundColor: '#55C478', padding: 15, borderRadius: 12, marginBottom: 16 },
  partyCard: { backgroundColor: '#fff', padding: 18, borderRadius: 12, marginBottom: 16, elevation: 2 },
  title: { fontSize: 18, fontWeight: 'bold' },
  amount: { fontSize: 16, fontWeight: '500', marginTop: 4 },
  subtitle: { fontSize: 14, color: 'grey', marginTop: 8 },
  createPartyButton: {
    backgroundColor: '#5B2BC6',
    padding: 16,
    borderRadius: 30,
    alignItems: 'center',
    margin: 16,
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
  },
  buttonText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
});

export default Partis;
