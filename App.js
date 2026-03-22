import React from 'react';
import { SafeAreaView, StyleSheet, StatusBar } from 'react-native';
import TimeZoneStatus from './TimeZoneStatus';

export default function App() {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />
      <TimeZoneStatus />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#020617',
  },
});
