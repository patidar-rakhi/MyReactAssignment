// components/BackupRestore.js
import React from 'react';
import { View, Button, Alert, StyleSheet } from 'react-native';

const BackupRestore = ({ onBackup, onRestore }) => {
  const handleBackup = () => {
    onBackup();
    Alert.alert('Backup', 'Your data has been backed up successfully.');
  };

  const handleRestore = () => {
    onRestore();
    Alert.alert('Restore', 'Your data has been restored successfully.');
  };

  return (
    <View style={styles.container}>
      <Button title="Backup Data" onPress={handleBackup} />
      <Button title="Restore Data" onPress={handleRestore} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 10,
    marginTop:20,
    backgroundColor: 'white',
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
});

export default BackupRestore;
