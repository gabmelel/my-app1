import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Image, TouchableOpacity, } from 'react-native';

export default function login ({ navigation }) {
  return (
    <View style={styles.pagina}>
      <Image
        source={require('../images/casual_dog.png')}
        style={{ width: 380, height: 320,resizeMode: 'contain'}}
      />
      <Text style={styles.textogrande}>Ótimo dia!</Text>
      <Text style={styles.textopequeno}>Como deseja acessar?</Text>
      <TouchableOpacity
        style={styles.botao1}
        onPress={() => navigation.navigate('acesso')}
      >
          <Image
    source={require('../images/Google.png')}
    style={styles.google}
  />
        <Text style={styles.textobotao1}>Fazer login com Google</Text>
      </TouchableOpacity>
      <TouchableOpacity
        style={styles.botao2}
        onPress={() => navigation.navigate('acesso')}
      >
        <Text style={styles.textobotao2}>Outras opções</Text>
      </TouchableOpacity>
      <StatusBar style="auto" />
    </View>
  
  );
}
const styles = StyleSheet.create({
  pagina: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop:140,
    backgroundColor: '#f6f6f6'
  },
  textogrande: {
    fontSize: 45,
    fontWeight: 'bold',
    marginTop: 30,
    marginBottom: 15
  },
  textopequeno: {
    fontSize: 15, 
    fontWeight: 'bold'
  },
  botao1: {
    width: 350,
    height:50,
    backgroundColor: '#14c871',
    borderRadius: 7,
    marginTop: 40,
    alignItems: 'center',
    justifyContent: 'center',
      flexDirection: 'row',
  },
    botao2: {
    width: 350,
    height:50,
    borderWidth:1,
    borderColor: '#14c871',
    backgroundColor: '#ffffff',
    borderRadius: 7,
    marginTop: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  textobotao1: {
    fontWeight: 'bold',
    color: '#ffff'
  },
    textobotao2: {
    color: '#000000'
  },
google: {
  position: 'absolute',
  left: 15,
  width: 20,
  height: 20,
},
});