import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function FacultyDashboard() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Faculty Dashboard</Text>
      <Text>✅ Add/Update Marks</Text>
      <Text>✅ View All Students</Text>
      <Text>✅ Analytics</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  title: { fontSize: 22, fontWeight: 'bold', marginBottom: 20 }
});
