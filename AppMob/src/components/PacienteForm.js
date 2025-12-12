import React, { useState, useEffect } from 'react';
import { 
  View, 
  Text, 
  TextInput, 
  TouchableOpacity, 
  StyleSheet, 
  ScrollView 
} from 'react-native';

// Máscara simples para CPF e Telefone (opcional, mas profissional)
const formatarCPF = (v) => v.replace(/\D/g, '').replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, '$1.$2.$3-$4');
const formatarTelefone = (v) => v.replace(/\D/g, '').replace(/(\d{2})(\d{5})(\d{4})/, '($1) $2-$3');

const PacienteForm = ({ dadosIniciais, onSubmit }) => {
  // Estados para os campos do formulário
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [telefone, setTelefone] = useState('');
  const [cpf, setCpf] = useState('');
  
  // Estados para Endereço
  const [logradouro, setLogradouro] = useState('');
  const [bairro, setBairro] = useState('');
  const [cep, setCep] = useState('');
  const [cidade, setCidade] = useState('');
  const [uf, setUf] = useState('');
  const [numero, setNumero] = useState('');

  // Se for edição, preenche os campos
  useEffect(() => {
    if (dadosIniciais) {
      setNome(dadosIniciais.nome || '');
      setEmail(dadosIniciais.email || '');
      setTelefone(dadosIniciais.telefone || '');
      setCpf(dadosIniciais.cpf || '');
      
      // Preenche endereço se existir
      if (dadosIniciais.endereco) {
        setLogradouro(dadosIniciais.endereco.logradouro || '');
        setBairro(dadosIniciais.endereco.bairro || '');
        setCep(dadosIniciais.endereco.cep || '');
        setCidade(dadosIniciais.endereco.cidade || '');
        setUf(dadosIniciais.endereco.uf || '');
        setNumero(dadosIniciais.endereco.numero || '');
      }
    }
  }, [dadosIniciais]);

  const prepararEnvio = () => {
    // Monta o objeto no formato que o Java espera (DTO)
    const dadosFormatados = {
      nome,
      email,
      telefone,
      cpf: cpf.replace(/\D/g, ''), // Remove pontos/traços para enviar
      endereco: {
        logradouro,
        bairro,
        cep: cep.replace(/\D/g, ''),
        cidade,
        uf,
        numero,
        complemento: "" // Opcional
      }
    };
    onSubmit(dadosFormatados);
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.titulo}>Dados Pessoais</Text>
      
      <Text style={styles.label}>Nome Completo</Text>
      <TextInput style={styles.input} value={nome} onChangeText={setNome} placeholder="Ex: João Silva" />

      <Text style={styles.label}>CPF</Text>
      <TextInput 
        style={styles.input} 
        value={cpf} 
        onChangeText={t => setCpf(formatarCPF(t))} 
        placeholder="000.000.000-00" 
        keyboardType="numeric"
        maxLength={14}
      />

      <Text style={styles.label}>Email</Text>
      <TextInput 
        style={styles.input} 
        value={email} 
        onChangeText={setEmail} 
        placeholder="joao@email.com" 
        keyboardType="email-address"
        autoCapitalize="none"
      />

      <Text style={styles.label}>Telefone</Text>
      <TextInput 
        style={styles.input} 
        value={telefone} 
        onChangeText={t => setTelefone(formatarTelefone(t))} 
        placeholder="(99) 99999-9999" 
        keyboardType="phone-pad"
        maxLength={15}
      />

      <View style={styles.separador} />
      <Text style={styles.titulo}>Endereço</Text>

      <View style={styles.linhaDupla}>
        <View style={{flex: 1, marginRight: 10}}>
           <Text style={styles.label}>CEP</Text>
           <TextInput style={styles.input} value={cep} onChangeText={setCep} keyboardType="numeric" placeholder="00000-000"/>
        </View>
        <View style={{flex: 1}}>
           <Text style={styles.label}>UF</Text>
           <TextInput style={styles.input} value={uf} onChangeText={setUf} placeholder="SP" maxLength={2} autoCapitalize="characters"/>
        </View>
      </View>

      <Text style={styles.label}>Cidade</Text>
      <TextInput style={styles.input} value={cidade} onChangeText={setCidade} placeholder="Cidade" />

      <Text style={styles.label}>Bairro</Text>
      <TextInput style={styles.input} value={bairro} onChangeText={setBairro} placeholder="Bairro" />

      <View style={styles.linhaDupla}>
        <View style={{flex: 2, marginRight: 10}}>
           <Text style={styles.label}>Logradouro (Rua)</Text>
           <TextInput style={styles.input} value={logradouro} onChangeText={setLogradouro} placeholder="Nome da Rua"/>
        </View>
        <View style={{flex: 1}}>
           <Text style={styles.label}>Número</Text>
           <TextInput style={styles.input} value={numero} onChangeText={setNumero} placeholder="123"/>
        </View>
      </View>

      {/* Botão Salvar */}
      <TouchableOpacity style={styles.btnSalvar} onPress={prepararEnvio}>
        <Text style={styles.btnTexto}>SALVAR DADOS</Text>
      </TouchableOpacity>
      
      <View style={{height: 50}} /> 
    </ScrollView>
  );
};

// AQUI DEFINIMOS OS ESTILOS QUE ESTAVAM FALTANDO
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#fff',
  },
  titulo: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#005f73',
    marginBottom: 15,
    marginTop: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
    paddingBottom: 5
  },
  label: {
    fontSize: 14,
    color: '#666',
    marginBottom: 5,
    fontWeight: '600',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    marginBottom: 15,
    fontSize: 16,
    backgroundColor: '#f9f9f9'
  },
  separador: {
    height: 20,
  },
  linhaDupla: {
    flexDirection: 'row',
    justifyContent: 'space-between'
  },
  btnSalvar: {
    backgroundColor: '#005f73',
    padding: 16,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 20,
    elevation: 2
  },
  btnTexto: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16
  }
});

export default PacienteForm;