import React, { useState, useCallback } from 'react';
import { 
  View, Text, FlatList, StyleSheet, TouchableOpacity, Alert,
  ActivityIndicator, RefreshControl 
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';

// CORREÇÃO: Importando api.js corretamente
import api from '../../services/api';

const PacienteScreen = ({ navigation }) => {
  const [listaPacientes, setListaPacientes] = useState([]);
  const [carregando, setCarregando] = useState(true);

  const carregarDados = async () => {
    try {
      setCarregando(true);
      // CORREÇÃO: Usando 'api'
      const resposta = await api.get('/pacientes');
      
      const dados = resposta.data.content || resposta.data;
      setListaPacientes(dados);
    } catch (error) {
      Alert.alert("Erro", "Não foi possível carregar a lista de pacientes.");
      console.error("Erro ao buscar pacientes:", error);
    } finally {
      setCarregando(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      carregarDados();
    }, [])
  );

  const confirmarExclusao = (id, nome) => {
    Alert.alert(
      "Confirmar Exclusão",
      `Deseja realmente remover o paciente ${nome}?`,
      [
        { text: "Cancelar", style: "cancel" },
        { 
          text: "Confirmar", 
          style: 'destructive',
          onPress: async () => {
            try {
              // CORREÇÃO: Usando 'api'
              await api.delete(`/pacientes/${id}`);
              Alert.alert("Sucesso", "Paciente removido.");
              carregarDados();
            } catch (error) {
              Alert.alert("Erro", "Falha ao excluir paciente.");
            }
          }
        }
      ]
    );
  };

  const renderizarItem = ({ item }) => (
    <View style={styles.card}>
      <View style={styles.infoContainer}>
        <Text style={styles.nome}>{item.nome}</Text>
        <Text style={styles.detalhe}>CPF: {item.cpf}</Text>
        <Text style={styles.detalhe}>Tel: {item.telefone}</Text>
        <Text style={styles.detalhe}>Email: {item.email}</Text>
      </View>

      <View style={styles.acoesContainer}>
        <TouchableOpacity 
          style={[styles.btn, styles.btnEditar]}
          onPress={() => navigation.navigate('FormularioPaciente', { pacienteParaEditar: item })}
        >
          <Text style={styles.btnTexto}>Editar</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={[styles.btn, styles.btnExcluir]}
          onPress={() => confirmarExclusao(item.id, item.nome)}
        >
          <Text style={styles.btnTexto}>Excluir</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <TouchableOpacity 
        style={styles.btnAdd}
        onPress={() => navigation.navigate('FormularioPaciente')}
      >
        <Text style={styles.btnAddTexto}>+ Cadastrar Novo</Text>
      </TouchableOpacity>

      {carregando ? (
        <ActivityIndicator size="large" color="#005f73" style={{ marginTop: 50 }} />
      ) : (
        <FlatList
          data={listaPacientes}
          keyExtractor={(item) => String(item.id)}
          renderItem={renderizarItem}
          contentContainerStyle={{ paddingBottom: 100 }}
          refreshControl={
            <RefreshControl refreshing={carregando} onRefresh={carregarDados} />
          }
          ListEmptyComponent={
            <Text style={styles.textoVazio}>Nenhum paciente cadastrado.</Text>
          }
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5', padding: 10 },
  card: { backgroundColor: '#FFF', borderRadius: 10, padding: 15, marginBottom: 10, elevation: 3 },
  infoContainer: { marginBottom: 10 },
  nome: { fontSize: 18, fontWeight: 'bold', color: '#333', marginBottom: 5 },
  detalhe: { fontSize: 14, color: '#666', marginBottom: 2 },
  acoesContainer: { flexDirection: 'row', justifyContent: 'flex-end', gap: 10, borderTopWidth: 1, borderTopColor: '#eee', paddingTop: 10 },
  btn: { paddingVertical: 8, paddingHorizontal: 15, borderRadius: 5 },
  btnEditar: { backgroundColor: '#005f73' },
  btnExcluir: { backgroundColor: '#e63946' },
  btnTexto: { color: '#FFF', fontWeight: 'bold', fontSize: 12 },
  btnAdd: { backgroundColor: '#2a9d8f', padding: 15, borderRadius: 8, marginBottom: 15, alignItems: 'center' },
  btnAddTexto: { color: '#FFF', fontSize: 16, fontWeight: 'bold' },
  textoVazio: { textAlign: 'center', color: '#999', marginTop: 50, fontSize: 16 }
});

export default PacienteScreen;