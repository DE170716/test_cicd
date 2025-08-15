import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useEnvironment } from '../hooks/useEnvironment';

export const EnvironmentInfo: React.FC = () => {
  const { apiBaseUrl, environment } = useEnvironment();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Environment Info</Text>
      <Text style={styles.info}>Environment: {environment}</Text>
      <Text style={styles.info}>API Base URL: {apiBaseUrl}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 16,
    backgroundColor: '#f5f5f5',
    borderRadius: 8,
    margin: 16,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  info: {
    fontSize: 14,
    marginBottom: 4,
  },
});
