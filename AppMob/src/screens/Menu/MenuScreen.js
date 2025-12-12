import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';
import BotaoMenu from '../../components/BotaoMenu'; 

// Importação de Assets (Renomeados para diferenciar)
const imgLogo = require('../../../assets/logo.png');
const icoMedico = require('../../../assets/usuario-md.png');
const icoPaciente = require('../../../assets/utilizador.png');
const icoAgenda = require('../../../assets/calendario.png');

const MenuScreen = ({ navigation }) => {
  return (
    <View style={styles.containerPrincipal}>
      
      {/* Cabeçalho do Dashboard */}
      <View style={styles.areaLogo}>
        <Image style={styles.logoPequeno} source={imgLogo} />
        <Text style={styles.tituloBoasVindas}>Painel Administrativo</Text>
      </View>

      <Text style={styles.subtitulo}>Selecione um módulo para gerenciar:</Text>

      <View style={styles.areaBotoes}>
        
        <BotaoMenu
          icone={icoMedico}
          titulo="Gerenciar Médicos" 
          onPress={() => navigation.navigate('GestaoMedicos')}
        />
     
        
        <BotaoMenu
          icone={icoPaciente} 
          titulo="Gerenciar Pacientes" 
          onPress={() => navigation.navigate('GestaoPacientes')}
        />
    
        
        <BotaoMenu 
          icone={icoAgenda}
          titulo="Agenda & Consultas" 
          onPress={() => navigation.navigate('GestaoConsultas')}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  containerPrincipal: {
    flex: 1,
    flexDirection: 'column', 
    padding: 24, 
    backgroundColor: '#ffffff'
  },
  areaLogo: {
    alignItems: 'center', // Centraliza o logo
    marginBottom: 30,
    marginTop: 10,
  },
  logoPequeno: {
    width: 120,
    height: 80, 
    resizeMode: 'contain',
    marginBottom: 10, 
  },
  tituloBoasVindas: { 
    fontSize: 22, 
    color: '#005f73', // Azul Petróleo (Identidade visual nova)
    fontWeight: 'bold' 
  },
  subtitulo: {
    fontSize: 16,
    color: '#555',
    marginBottom: 20,
    textAlign: 'center'
  },
  areaBotoes: {
    flex: 1,
    gap: 15 // Dá um espaçamento automático entre os botões (funciona nas versões novas do RN)
  }
});

export default MenuScreen;