import React, { useState, useCallback } from 'react';
import { 
  View, Text, FlatList, StyleSheet, TouchableOpacity, Alert,
  ActivityIndicator, RefreshControl 
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';

// CORREÇÃO: Importando api.js corretamente
import api from '../../services/api';

const MedicoScreen = ({ navigation }) => {
  const [equipeMedica, setEquipeMedica] = useState([]);
  const [carregando, setCarregando] = useState(true);

  const buscarMedicos = async () => {
    try {
      setCarregando(true);
      // CORREÇÃO: Usando 'api'
      const resultado = await api.get('/medicos');
      
      const listaReal = resultado.data.content || resultado.data;
      setEquipeMedica(listaReal);
    } catch (erro) {
      console.error("Erro ao buscar médicos:", erro);
      Alert.alert("Ops!", "Não foi possível carregar a lista de médicos.");
    } finally {
      setCarregando(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      buscarMedicos();
    }, [])
  );

  const deletarMedico = (id, nome) => {
    Alert.alert(
      "Remover Especialista",
      `Tem certeza que deseja remover ${nome} do quadro clínico?`,
      [
        { text: "Cancelar", style: "cancel" },
        { 
          text: "Confirmar Remoção", 
          style: 'destructive',
          onPress: async () => {
            try {
              // CORREÇÃO: Usando 'api'
              await api.delete(`/medicos/${id}`);
              Alert.alert("Sucesso", "Médico removido.");
              buscarMedicos();
            } catch (e) {
              Alert.alert("Erro", "Falha ao excluir o registro.");
            }
          }
        }
      ]
    );
  };

  const renderizarCartao = ({ item }) => (
    <View style={styles.cartaoMedico}>
      <View style={styles.cabecalhoCartao}>
        <View style={styles.avatarPlaceholder}>
            <Text style={styles.avatarTexto}>{item.nome.charAt(0)}</Text>
        </View>
        <View style={styles.dadosPrincipais}>
            <Text style={styles.nomeProfissional}>{item.nome}</Text>
            <Text style={styles.especialidade}>{item.especialidade}</Text>
        </View>
      </View>

      <View style={styles.corpoCartao}>
        <Text style={styles.dadoSecundario}>CRM: {item.crm}</Text>
        <Text style={styles.dadoSecundario}>Tel: {item.telefone}</Text>
        <Text style={styles.dadoSecundario}>Email: {item.email}</Text>
      </View>

      <View style={styles.barraBotoes}>
        <TouchableOpacity 
          style={[styles.botao, styles.botaoEditar]}
          onPress={() => navigation.navigate('FormularioMedico', { medicoParaEditar: item })}
        >
          <Text style={styles.textoBotao}>EDITAR DADOS</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={[styles.botao, styles.botaoExcluir]}
          onPress={() => deletarMedico(item.id, item.nome)}
        >
          <Text style={styles.textoBotao}>EXCLUIR</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <View style={styles.containerTela}>
      <TouchableOpacity 
        style={styles.botaoAdicionar}
        onPress={() => navigation.navigate('FormularioMedico')}
      >
        <Text style={styles.textoBotaoAdd}>+ Adicionar Novo Médico</Text>
      </TouchableOpacity>

      {carregando ? (
        <ActivityIndicator size="large" color="#005f73" style={{ marginTop: 40 }} />
      ) : (
        <FlatList
          data={equipeMedica}
          keyExtractor={(item) => String(item.id)}
          renderItem={renderizarCartao}
          contentContainerStyle={{ paddingBottom: 80 }}
          refreshControl={
             <RefreshControl refreshing={carregando} onRefresh={buscarMedicos} />
          }
          ListEmptyComponent={
            <Text style={styles.avisoVazio}>Nenhum médico encontrado.</Text>
          }
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  containerTela: { flex: 1, backgroundColor: '#f0f4f7', padding: 12 },
  cartaoMedico: { backgroundColor: '#fff', borderRadius: 12, marginBottom: 16, padding: 16, elevation: 2 },
  cabecalhoCartao: { flexDirection: 'row', alignItems: 'center', marginBottom: 12, borderBottomWidth: 1, borderBottomColor: '#eee', paddingBottom: 10 },
  avatarPlaceholder: { width: 50, height: 50, borderRadius: 25, backgroundColor: '#005f73', justifyContent: 'center', alignItems: 'center', marginRight: 15 },
  avatarTexto: { color: '#fff', fontSize: 20, fontWeight: 'bold' },
  dadosPrincipais: { flex: 1 },
  nomeProfissional: { fontSize: 18, fontWeight: 'bold', color: '#003540' },
  especialidade: { fontSize: 14, color: '#2a9d8f', fontWeight: '600', marginTop: 2 },
  corpoCartao: { marginBottom: 15 },
  dadoSecundario: { fontSize: 14, color: '#555', marginBottom: 4 },
  barraBotoes: { flexDirection: 'row', justifyContent: 'space-between', gap: 10 },
  botao: { flex: 1, paddingVertical: 10, borderRadius: 6, alignItems: 'center', justifyContent: 'center' },
  botaoEditar: { backgroundColor: '#457b9d' },
  botaoExcluir: { backgroundColor: '#e63946' },
  textoBotao: { color: '#fff', fontWeight: 'bold', fontSize: 12 },
  botaoAdicionar: { backgroundColor: '#005f73', padding: 16, borderRadius: 10, alignItems: 'center', marginBottom: 15, elevation: 3 },
  textoBotaoAdd: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
  avisoVazio: { textAlign: 'center', marginTop: 50, fontSize: 16, color: '#999' }
});

export default MedicoScreen;