import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const EnterpriseScreen = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Enterprise Screen</Text>
      {/* Add your enterprise-related UI components here */}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
  },
});

export default EnterpriseScreen;
