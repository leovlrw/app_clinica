import React from 'react';
import { View, StyleSheet, Alert } from 'react-native';
import PacienteForm from '../../components/PacienteForm'; 
// CORREÇÃO: Voltamos a importar 'api' conforme o padrão da sua aula
import api from "../../services/api"; 

export default function CadastroEdicaoPacienteScreen({ route, navigation }) {
  const { pacienteParaEditar } = route.params || {};

  const handleSalvar = async (dadosDoFormulario) => {
    try {
      if (pacienteParaEditar) {
        // --- MODO EDIÇÃO (PUT) ---
        // Agora usamos 'api' em vez de 'servicoApi'
        await api.put(`/pacientes/${pacienteParaEditar.id}`, {
          id: pacienteParaEditar.id,
          ...dadosDoFormulario
        });
        Alert.alert("Sucesso", "Dados do paciente atualizados!");
      } else {
        // --- MODO CADASTRO (POST) ---
        await api.post('/pacientes', dadosDoFormulario);
        Alert.alert("Sucesso", "Novo paciente cadastrado!");
      }
      
      navigation.goBack();
      
    } catch (error) {
      console.error("Erro ao salvar:", error);
      Alert.alert("Erro", "Falha ao salvar os dados. Verifique os campos.");
    }
  };

  return (
    <View style={styles.container}>
      <PacienteForm 
        dadosIniciais={pacienteParaEditar} 
        onSubmit={handleSalvar} 
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  }
});