import React, { useEffect } from 'react'
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import Home from './src/navigation/index';
import Favoritos from './src/navigation/favoritos';
import Detalhes from './src/navigation/detalhes';
import { init } from './src/config/db'

const Stack = createStackNavigator();

function MyStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="Tela Inicial" component={Home} />
      <Stack.Screen name="Favoritos" component={Favoritos} />
      <Stack.Screen name="Detalhes" component={Detalhes} />
    </Stack.Navigator>
  );
}

export default function App() {
  useEffect(() => {
    init().catch((e) => console.error('Erro ao inicializar DB', e))
  }, [])
  return (
    <NavigationContainer>
      <MyStack />
    </NavigationContainer>
  );
}
