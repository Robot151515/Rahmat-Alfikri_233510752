import React from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { PERTEMUAN } from '../data/dummy';

export default function PertemuanScreen() {
  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <Text style={styles.matkulName}>{item.matkul} — Pertemuan {item.pertemuanKe}</Text>
      <Text style={styles.topicText}>{item.topik}</Text>
      <View style={styles.dateBadge}>
        <Text style={styles.dateText}>{item.tanggal}</Text>
      </View>
    </View>
  );

  const renderSeparator = () => <View style={styles.separator} />;
  
  const renderHeader = () => (
    <View style={styles.headerContainer}>
      <Text style={styles.headerTitle}>Daftar Pertemuan</Text>
      <Text style={styles.headerSubtitle}>Total {PERTEMUAN.length} pertemuan • Semester Ganjil</Text>
    </View>
  );

  const renderEmpty = () => (
    <View style={styles.emptyContainer}>
      <Text style={styles.emptyText}>Tidak ada data pertemuan saat ini.</Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <FlatList
        data={PERTEMUAN}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        ItemSeparatorComponent={renderSeparator}
        ListHeaderComponent={renderHeader}
        ListEmptyComponent={renderEmpty}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F3F4F6',
  },
  listContainer: {
    padding: 20,
    paddingBottom: 40,
  },
  headerContainer: {
    marginBottom: 20,
    backgroundColor: '#10B981',
    padding: 24,
    borderRadius: 20,
    shadowColor: '#10B981',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.2,
    shadowRadius: 10,
    elevation: 6,
  },
  headerTitle: {
    fontSize: 26,
    fontWeight: '800',
    color: '#FFFFFF',
    marginBottom: 8,
  },
  headerSubtitle: {
    fontSize: 15,
    color: '#D1FAE5',
    fontWeight: '600',
  },
  card: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
    position: 'relative',
  },
  matkulName: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1F2937',
    marginBottom: 6,
    paddingRight: 80,
  },
  topicText: {
    fontSize: 14,
    color: '#6B7280',
    fontWeight: '500',
  },
  dateBadge: {
    position: 'absolute',
    top: 20,
    right: 20,
    backgroundColor: '#EEF2FF',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#C7D2FE',
  },
  dateText: {
    fontSize: 12,
    color: '#4F46E5',
    fontWeight: '700',
  },
  separator: {
    height: 12,
  },
  emptyContainer: {
    padding: 40,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    marginTop: 20,
  },
  emptyText: {
    fontSize: 16,
    color: '#9CA3AF',
    fontStyle: 'italic',
  },
});
