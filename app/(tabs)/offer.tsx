import { FontAwesome5, Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import React from 'react';
import { Image, SafeAreaView, ScrollView, StatusBar, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function ForYouScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />
      <View style={styles.header}>
        <View>
          <View style={styles.headerRow}>
            <MaterialCommunityIcons name="star-four-points-outline" size={24} color="white" />
            <Text style={styles.headerTitle}>For You</Text>
          </View>
          <Text style={styles.headerSubtitle}>Features designed specially for your business</Text>
        </View>
        <TouchableOpacity style={styles.iconButton}>
          <Ionicons name="notifications-outline" size={22} color="white" />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Recommended for You</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {renderCard('file-document-edit-outline', 'e-Invoice', 'Get your e-invoices ready', true)}
            {renderCard('account-clock-outline', 'Staff Attendance', 'Attendance & Payroll')}
            {renderCard('monitor', 'Desktop Software', 'Full-featured app')}
          </ScrollView>
        </View>
        <View style={styles.banner}>
          <View style={{ flex: 1 }}>
            <Text style={styles.bannerTitle}>Create Business Cards</Text>
            <Text style={styles.bannerText}>Send professional greetings & grow your brand</Text>
            <TouchableOpacity style={styles.bannerButton}>
              <Text style={styles.bannerButtonText}>Download mySandesh</Text>
            </TouchableOpacity>
          </View>
          <Image source={require("../../assets/images/bill.png")} style={styles.bannerImage} />
        </View>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Marketing & Sales</Text>
          <View style={styles.grid}>
            {renderGridItem(<FontAwesome5 name="whatsapp" size={20} color="#25D366" />, 'WhatsApp Marketing', 'Reach your customers')}
            {renderGridItem(<MaterialCommunityIcons name="star-outline" size={20} color="#F59E0B" />, 'Reward Points', 'Customer loyalty')}
            {renderGridItem(<Ionicons name="calendar-outline" size={20} color="#6D28D9" />, 'Notes & Appointments', 'Organize tasks')}
            {renderGridItem(<Ionicons name="storefront-outline" size={20} color="#6D28D9" />, 'Online Store', 'Sell online')}
          </View>
        </View>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Accounting</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {renderSmallCard('cash-multiple', 'GST Filing', 'Easy returns')}
            {renderSmallCard('file-chart-outline', 'Balance Sheet', 'Track finances')}
            {renderSmallCard('file-send-outline', 'Automated Bills', 'Auto reminders')}
            {renderSmallCard('file-cog-outline', 'CA Reports', 'Share with your CA')}
          </ScrollView>
        </View>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Business Efficiency</Text>
          <View style={styles.singleCard}>
            <MaterialCommunityIcons name="calculator-variant" size={24} color="#6D28D9" />
            <View style={{ marginLeft: 10 }}>
              <Text style={styles.cardTitle}>Smart Calculator</Text>
              <Text style={styles.cardSubtitle}>Quick financial tools</Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const renderCard = (icon, title, subtitle, isNew = false) => (
  <View style={styles.recommendCard}>
    <MaterialCommunityIcons name={icon} size={26} color="#6D28D9" />
    <Text style={styles.cardTitle}>{title}</Text>
    <Text style={styles.cardSubtitle}>{subtitle}</Text>
    {isNew && <Text style={styles.badge}>NEW</Text>}
  </View>
);

const renderGridItem = (icon, title, subtitle) => (
  <View style={styles.gridItem}>
    <View style={styles.gridIcon}>{icon}</View>
    <View style={{ flex: 1 }}>
      <Text style={styles.gridTitle}>{title}</Text>
      <Text style={styles.gridSubtitle}>{subtitle}</Text>
    </View>
  </View>
);

const renderSmallCard = (iconName, title, subtitle) => (
  <View style={styles.smallCard}>
    <MaterialCommunityIcons name={iconName} size={20} color="#6D28D9" />
    <Text style={styles.cardTitle}>{title}</Text>
    <Text style={styles.cardSubtitle}>{subtitle}</Text>
  </View>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  header: {
    backgroundColor: '#6D28D9',
    padding: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerTitle: {
    color: 'white',
    fontSize: 24,
    fontWeight: '700',
    marginLeft: 8,
  },
  headerSubtitle: {
    color: '#E0E7FF',
    fontSize: 13,
    marginTop: 4,
  },
  iconButton: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: 20,
    padding: 6,
  },
  scrollContainer: {
    padding: 16,
  },
  section: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 2,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 10,
  },
  recommendCard: {
    width: 140,
    backgroundColor: '#EEF2FF',
    borderRadius: 14,
    padding: 12,
    marginRight: 10,
    alignItems: 'flex-start',
  },
  banner: {
    flexDirection: 'row',
    backgroundColor: '#7C3AED',
    borderRadius: 18,
    padding: 16,
    alignItems: 'center',
    marginBottom: 16,
  },
  bannerTitle: {
    color: 'white',
    fontSize: 16,
    fontWeight: '700',
  },
  bannerText: {
    color: '#E0E7FF',
    fontSize: 13,
    marginTop: 4,
  },
  bannerButton: {
    marginTop: 10,
    backgroundColor: 'white',
    borderRadius: 8,
    paddingVertical: 8,
    paddingHorizontal: 12,
    alignSelf: 'flex-start',
  },
  bannerButtonText: {
    color: '#6D28D9',
    fontWeight: '600',
  },
  bannerImage: {
    width: 90,
    height: 60,
    borderRadius: 10,
    marginLeft: 12,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  gridItem: {
    backgroundColor: '#EEF2FF',
    width: '48%',
    borderRadius: 12,
    padding: 10,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  gridIcon: {
    backgroundColor: 'white',
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 10,
    marginRight: 10,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 5,
  },
  gridTitle: {
    fontSize: 13,
    fontWeight: '600',
    color: '#1F2937',
  },
  gridSubtitle: {
    fontSize: 11,
    color: '#6B7280',
  },
  smallCard: {
    backgroundColor: '#EEF2FF',
    borderRadius: 12,
    padding: 12,
    width: 140,
    marginRight: 10,
    alignItems: 'flex-start',
  },
  singleCard: {
    backgroundColor: '#EEF2FF',
    borderRadius: 12,
    padding: 12,
    flexDirection: 'row',
    alignItems: 'center',
    width: 180,
  },
  cardTitle: {
    fontSize: 13,
    fontWeight: '600',
    color: '#1F2937',
  },
  cardSubtitle: {
    fontSize: 11,
    color: '#6B7280',
    marginTop: 2,
  },
  badge: {
    position: 'absolute',
    top: 8,
    right: 10,
    backgroundColor: '#F59E0B',
    color: 'white',
    fontSize: 10,
    fontWeight: '700',
    paddingHorizontal: 6,
    borderRadius: 6,
  },
});
