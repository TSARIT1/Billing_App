import { Picker } from '@react-native-picker/picker';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

const Record = () => {
  const [partyName, setPartyName] = useState('');
  const [amount, setAmount] = useState('');
  const [paymentMode, setPaymentMode] = useState('Cash');
  const [note, setNote] = useState('');
  const [showNote, setShowNote] = useState(false);
  const router = useRouter();

  const goBack = () => {
    router.replace("/(tabs)/home");
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Record Payment In</Text>
      <Text style={styles.subtitle}>Received Payment #1</Text>
      <Text style={styles.date}>21 Oct 2025</Text>

      <Text style={styles.label}>PARTY NAME *</Text>
      <TextInput
        style={styles.input}
        placeholder="Search/Create Party"
        value={partyName}
        onChangeText={setPartyName}
      />

      <Text style={styles.label}>AMOUNT *</Text>
      <View style={styles.amountContainer}>
        <Text style={styles.currencyInside}>₹</Text>
        <TextInput
          style={styles.amountInputInside}
          keyboardType="numeric"
          placeholder="Enter amount"
          value={amount}
          onChangeText={setAmount}
        />
      </View>

      <Text style={styles.label}>PAYMENT MODE</Text>
      <Picker
        selectedValue={paymentMode}
        style={styles.input}
        onValueChange={setPaymentMode}
      >
        <Picker.Item label="Cash" value="Cash" />
        <Picker.Item label="Bank" value="Bank" />
      </Picker>

      <TouchableOpacity onPress={() => setShowNote(!showNote)}>
        <Text style={styles.noteBtn}>+ Note</Text>
      </TouchableOpacity>

      {showNote && (
        <TextInput
          style={styles.input}
          placeholder="Enter note"
          value={note}
          onChangeText={setNote}
        />
      )}

      <View style={styles.backContainer}>
        <TouchableOpacity style={styles.backButton} onPress={goBack}>
          <Text style={styles.backText}>Back To Home</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#f7f7ff' },
  title: { fontSize: 22, fontWeight: 'bold', marginBottom: 16, marginTop: 40 },
  subtitle: { color: '#3b3bb2', fontSize: 14 },
  date: { fontSize: 14, color: '#888', marginBottom: 18 },
  label: { marginTop: 12, fontWeight: 'bold', fontSize: 13 },
  input: {
    backgroundColor: '#fff',
    borderRadius: 6,
    borderWidth: 1,
    borderColor: '#e0e0e0',
    marginTop: 6,
    padding: 10,
  },
  amountContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 6,
    borderWidth: 1,
    borderColor: '#e0e0e0',
    marginTop: 6,
    paddingHorizontal: 10,
  },
  currencyInside: {
    fontSize: 18,
    color: '#000',
    marginRight: 6,
  },
  amountInputInside: {
    flex: 1,
    fontSize: 16,
    paddingVertical: 8,
  },
  noteBtn: { color: '#3b3bb2', marginTop: 16, fontSize: 13 },
  backContainer: {
    width: '50%',
    paddingVertical: 12,
    borderRadius: 12,
    backgroundColor: 'blue',
    alignItems: 'center',
    marginLeft: '25%',
    marginTop: '40%',
  },
  backButton: { alignItems: 'center' },
  backText: { textAlign: 'center', fontWeight: 'bold', color: 'white' },
});

export default Record;
