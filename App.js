import React from 'react';
import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import { syncData } from './src/utils/cloudEngine'; // Importación de la función utilitaria

export default function App() {
  const handlePress = async () => {
    console.log("Iniciando sincronización...");
    const result = await syncData();
    console.log("Resultado de la sincronización:", result);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Entorno de Prueba - ADSO</Text>
      <TouchableOpacity style={styles.bigButton} onPress={handlePress}>
        <Text style={styles.buttonText}>BOTÓN ENORME</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  bigButton: {
    backgroundColor: '#ff5252',
    paddingVertical: 40,
    paddingHorizontal: 60,
    borderRadius: 20,
  },
  buttonText: {
    color: '#fff',
    fontSize: 24,
    fontWeight: 'bold',
  },
});