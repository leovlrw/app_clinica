import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { StatusBar } from 'expo-status-bar';

// Importação dos componentes de tela
import Splash from './src/screens/Splash/Splash';
import MenuScreen from './src/screens/Menu/MenuScreen';
import Medico from './src/screens/Medico/Medico';
import Paciente from './src/screens/Paciente/Paciente';
import Consulta from './src/screens/Consulta/Consulta';
import CadastroEdicaoMedicoScreen from './src/screens/Medico/CadastroEdicaoMedicoScreen';
import CadastroEdicaoPacienteScreen from './src/screens/Paciente/CadastroEdicaoPacienteScreen';

const Stack = createStackNavigator();

// Configuração visual global
const themeColors = {
  headerBackground: '#005f73',
  headerText: '#ffffff',
};

function App() {
  return (
    <NavigationContainer>
      <StatusBar style="light" /> 
      
      <Stack.Navigator 
        initialRouteName="Abertura"
        screenOptions={{
          headerStyle: { backgroundColor: themeColors.headerBackground },
          headerTintColor: themeColors.headerText,
          headerTitleStyle: { fontWeight: 'bold' },
          headerTitleAlign: 'center'
        }}
      >
        {/* Inicialização */}
        <Stack.Screen 
          name="Abertura" 
          component={Splash} 
          options={{ headerShown: false }} 
        />

        {/* Navegação Principal */}
        <Stack.Screen 
          name="Dashboard" 
          component={MenuScreen} 
          options={{ title: 'Sistema Clínica' }} 
        />
        
        {/* Telas de Listagem */}
        <Stack.Screen 
          name="GestaoMedicos" 
          component={Medico} 
          options={{ title: 'Corpo Clínico' }} 
        />
        
        <Stack.Screen 
          name="GestaoPacientes" 
          component={Paciente} 
          options={{ title: 'Pacientes Cadastrados' }} 
        />
        
        <Stack.Screen 
          name="GestaoConsultas" 
          component={Consulta} 
          options={{ title: 'Agenda de Consultas' }} 
        />

        {/* Telas de Cadastro e Edição */}
        <Stack.Screen 
          name="FormularioMedico" 
          component={CadastroEdicaoMedicoScreen} 
          options={{ title: 'Dados do Médico' }}
        />

        <Stack.Screen 
          name="FormularioPaciente" 
          component={CadastroEdicaoPacienteScreen} 
          options={{ title: 'Dados do Paciente' }}
        />

      </Stack.Navigator>
    </NavigationContainer>
  );
}

export default App;