import React, { useState } from 'react';
import { FlatList, Modal, SafeAreaView, StyleSheet, Switch, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function Expense() {
  const [isGst, setIsGst] = useState(false);
  const [amount, setAmount] = useState('0.0');
  const [paymentMode, setPaymentMode] = useState('Cash');
  const [paymentModalVisible, setPaymentModalVisible] = useState(false);

  const paymentOptions = ['Cash', 'Card', 'UPI', 'Bank Transfer'];

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.headerRow}>
        <TouchableOpacity style={styles.iconBox}>
          <Text style={styles.iconText}>{'<'}</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Record Expense</Text>
        <View style={{ width: 36 }} />
      </View>

      <View style={styles.card}>
        <View style={styles.cardLeft}>
          <Text style={styles.smallMuted}>Expense #1</Text>
          <Text style={styles.muted}>Original Invoice #-</Text>
          <Text style={styles.dateText}>27 Oct 2025</Text>
        </View>
        <TouchableOpacity style={styles.editBtn}>
          <Text style={styles.editBtnText}>EDIT</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.gstRow}>
        <View style={styles.gstLabelRow}>
          <View style={styles.gstIconPlaceholder}><Text style={{fontSize:10}}>GST</Text></View>
          <Text style={styles.gstText}>Expense With GST</Text>
        </View>
        <Switch value={isGst} onValueChange={setIsGst} />
      </View>

      <Text style={styles.sectionTitle}>EXPENSE CATEGORY *</Text>
      <TouchableOpacity style={styles.addBtnOutline}>
        <Text style={styles.addBtnText}>+  Add Expense Category</Text>
      </TouchableOpacity>

      <Text style={styles.sectionTitle}>ITEMS</Text>
      <TouchableOpacity style={styles.addBtnOutline}>
        <Text style={styles.addBtnText}>+  Add Items</Text>
      </TouchableOpacity>

      <View style={styles.totalRow}>
        <Text style={styles.totalLabel}>Total Amount</Text>
        <View style={styles.amountBox}>
          <Text style={styles.rupee}>₹</Text>
          <TextInput
            style={styles.amountInput}
            keyboardType="numeric"
            value={amount}
            onChangeText={setAmount}
          />
        </View>
      </View>

      <Text style={styles.sectionTitle}>PAYMENT MODE</Text>
      <TouchableOpacity style={styles.pickerBox} onPress={() => setPaymentModalVisible(true)}>
        <Text style={styles.pickerText}>{paymentMode}</Text>
        <Text style={styles.caret}>⌄</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.notesRow}>
        <Text style={styles.notesText}>+  Notes</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.continueBtn}>
        <Text style={styles.continueText}>Continue</Text>
      </TouchableOpacity>

      <Modal transparent visible={paymentModalVisible} animationType="slide">
        <TouchableOpacity style={styles.modalOverlay} onPress={() => setPaymentModalVisible(false)} />
        <View style={styles.modalContent}>
          <FlatList
            data={paymentOptions}
            keyExtractor={(item) => item}
            renderItem={({ item }) => (
              <TouchableOpacity
                style={styles.modalItem}
                onPress={() => { setPaymentMode(item); setPaymentModalVisible(false); }}
              >
                <Text style={styles.modalItemText}>{item}</Text>
              </TouchableOpacity>
            )}
          />
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', paddingHorizontal: 16 },
  headerRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 18, marginTop:30 },
  iconBox: { width: 36, height: 36, justifyContent: 'center', alignItems: 'center' },
  iconText: { fontSize: 30 },
  headerTitle: { flex: 1, textAlign: 'center', fontSize: 18, fontWeight: '600' },

  card: { flexDirection: 'row', backgroundColor: '#faf7ff', padding: 14, borderRadius: 8, alignItems: 'center', justifyContent: 'space-between' },
  cardLeft: { flex: 1 },
  smallMuted: { color: '#6b6b6b', fontSize: 14, marginBottom: 6 },
  muted: { color: '#8a8a8a', marginBottom: 6 },
  dateText: { color: '#8a8a8a' },
  editBtn: { borderWidth: 1, borderColor: '#e5e0f8', paddingVertical: 6, paddingHorizontal: 12, borderRadius: 20 },
  editBtnText: { color: '#6b46ff', fontWeight: '600' },

  gstRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 18, paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: '#f0eef6' },
  gstLabelRow: { flexDirection: 'row', alignItems: 'center' },
  gstIconPlaceholder: { width: 36, height: 36, borderRadius: 6, backgroundColor: '#f1eefe', justifyContent: 'center', alignItems: 'center', marginRight: 12 },
  gstText: { fontSize: 16 },

  sectionTitle: { marginTop: 18, fontSize: 12, color: '#6b6b6b', fontWeight: '700' },
  addBtnOutline: { marginTop: 8, borderWidth: 1, borderColor: '#efe8ff', borderRadius: 10, padding: 16, alignItems: 'center' },
  addBtnText: { color: '#5b2df6', fontSize: 16, fontWeight: '600' },

  totalRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 20, paddingVertical: 8, borderTopWidth: 1, borderTopColor: '#f0eef6' },
  totalLabel: { fontSize: 18, fontWeight: '600' },
  amountBox: { flexDirection: 'row', alignItems: 'center' },
  rupee: { marginRight: 6 },
  amountInput: { minWidth: 100, textAlign: 'right', borderBottomWidth: 1, borderBottomColor: '#ddd', paddingVertical: 2 },

  pickerBox: { marginTop: 16, borderWidth: 1, borderColor: '#eee', borderRadius: 8, padding: 14, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  pickerText: { fontSize: 16 },
  caret: { color: '#999' },

  notesRow: { marginTop: 8 },
  notesText: { color: '#6b46ff', fontWeight: '600' },

  continueBtn: { marginTop: 18, backgroundColor: '#5b2df6', paddingVertical: 14, borderRadius: 10, alignItems: 'center', marginBottom: 24 },
  continueText: { color: '#fff', fontSize: 16, fontWeight: '700' },

  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.35)' },
  modalContent: { backgroundColor: '#fff', maxHeight: 300, borderTopLeftRadius: 12, borderTopRightRadius: 12, padding: 12, position: 'absolute', left: 0, right: 0, bottom: 0 },
  modalItem: { paddingVertical: 14, paddingHorizontal: 8 },
  modalItemText: { fontSize: 16 }
});
