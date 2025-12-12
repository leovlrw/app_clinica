import React, { useEffect } from 'react';
import { View, Text, Image, StyleSheet, ActivityIndicator } from 'react-native';

// Renomeei a variável da imagem para não bater com o original
const logoImg = require('../../../assets/logo.png');

const Splash = ({ navigation }) => {
  useEffect(() => {
    // Timer para simular carregamento
    const timer = setTimeout(() => {
      // CORREÇÃO CRUCIAL: Agora chama 'Dashboard', que é o nome que definimos no App.js
      navigation.replace('Dashboard');
    }, 3000);

    return () => clearTimeout(timer); // Boa prática: limpar o timer se o componente desmontar
  }, []);

  return (
    <View style={styles.fundo}>
      <Image style={styles.imagemLogo} source={logoImg} />
      
      {/* Adicionei um indicador visual de loading para ficar mais profissional */}
      <ActivityIndicator size="large" color="#005f73" style={{ marginTop: 20 }} />
      <Text style={styles.textoCarregando}>Inicializando Sistema...</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  fundo: {
    flex: 1,
    justifyContent: 'center', 
    alignItems: 'center',
    backgroundColor: '#f0f2f5', // Mudei o fundo para um cinza bem claro, mais moderno
  },
  textoCarregando: {
    marginTop: 10,
    fontSize: 14, 
    color: '#666',
    fontWeight: '600',
  },
  imagemLogo: {
    width: 250, // Usei valor fixo para garantir proporção
    height: 250,
    resizeMode: 'contain'
  },
});

export default Splash;