import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Image, TextInput, TouchableOpacity} from 'react-native';


export default function cadastro ({ navigation }) {
  return (
    <View style={styles.cadastro}>
    <View>
      <Text style={styles.textoacesso}>Cadastre-se</Text>
      <Text style={styles.subtitulo}>informe seu E-mail e crie uma senha</Text>
      <Text>E-mail</Text>
      <TextInput
      style={styles.input}
      placeholder="Digite seu E-mail"
      />
      <Text>crie uma senha</Text>
      <TextInput
      style={styles.input}
      placeholder="Digite sua senha"
      secureTextEntry
      />
      <Text>repita a senha</Text>
      <TextInput
      style={styles.input}
      placeholder="Digite sua senha"
      secureTextEntry
      />
    </View>
    <View style={styles.ViewBotoes}>
      <TouchableOpacity
         style={[styles.botaoacesso, {marginTop: 60}]}
         onPress={() => navigation.navigate('telainicial')}
       >
         <Text style={styles.textobotao1}>Cadastrar</Text>
       </TouchableOpacity>

    </View>
    <View style={styles.continue}>
      <Text>Ou continue com</Text>
    </View>
    <View style={styles.ViewBotoes}>
      <Image
          source={require('../images/Google.png')}
          style={styles.logos}
        />
      <Image
          source={require('../images/Facebook.png')}
          style={styles.logos}
        />
      
    </View>
  </View>
  );
}
const styles = StyleSheet.create({
    cadastro: {
    flex: 1,
    backgroundColor: '#f6f6f6',
    padding:20
  },
    ViewBotoes: {
    marginTop: 30,
    flexDirection: "row",
    alignItems: 'center',
    justifyContent: 'center',
  },
  textoacesso: {
  fontSize: 40,
  marginTop: 40,
  marginBottom: 1,
  fontWeight: 'bold'
  },
  subtitulo: {
    fontSize: 15,
    marginBottom: 40
  },
  input: {
    padding: 20,
    width: 350,
    height:65,
    backgroundColor: '#e3e7f3',
    borderRadius: 3,
    marginBottom: 10,
    color: '#696a6e'
  },
  lembrar: {
    marginBottom: 20
  },
  esqueci: {
    marginLeft: 90,
    marginBottom: 20

  },
  botaoacesso: {
    width: 350,
    height: 60,
    backgroundColor: '#14c871',
    borderRadius: 5,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  botaocadastro: {
    width: 170,
    height: 50,
    backgroundColor: '#fffff',
    borderWidth: 1,
    borderColor: '#14c871',
    borderRadius: 5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  textobotao1: {
    fontWeight: 'bold',
    color: '#ffff',
  },
  continue: {
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 30,
    padding: 0
  },
  logos: {
    margin: 10,
     width: 50,
     height: 50,
}
});