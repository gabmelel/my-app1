import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Image, TouchableOpacity} from 'react-native';

export default function Telainicial ({ navigation }) {
  return (
    <View style={styles.tela_inicial}>
    <TouchableOpacity
  onPress={() => navigation.navigate('login')}
>
  <Image
    source={require('../images/logotipo.png')}
  />
  </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  tela_inicial: {
    flex: 1,
    backgroundColor: '#14c871',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
