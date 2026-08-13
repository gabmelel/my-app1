import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Telainicial from './src/screens/telainicial';
import Login from './src/screens/login';
import Acesso from './src/screens/acesso';
import Cadastro from './src/screens/cadastro';

const Stack = createNativeStackNavigator();


export default function App() {
  return (
    <NavigationContainer>
    <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="telainicial" component={Telainicial}/>
        <Stack.Screen name="login" component={Login}/>
        <Stack.Screen name="acesso" component={Acesso}/>
        <Stack.Screen name="cadastro" component={Cadastro}/>
      </Stack.Navigator>
    </NavigationContainer>
  );
}
