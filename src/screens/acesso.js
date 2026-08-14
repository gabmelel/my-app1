import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Image, TextInput, TouchableOpacity} from 'react-native';
import { setEnabled } from 'react-native/Libraries/Performance/Systrace';


export default function acesso ({ navigation }) {
  return (
    <View style={styles.acesso}>

    <View>
    <TouchableOpacity
    onPress={() => navigation.navigate('login')}
    >

    <Image
    
          source={require('../images/seta.png')}
          style={styles.seta}
        />
    </TouchableOpacity>
      <Text style={styles.textoacesso}>Acesse</Text>
      <Text style={styles.subtitulo}>com E-mail e senha</Text>
      <Text>E-mail</Text>
      <TextInput
      style={styles.input}
      placeholder="Digite seu E-mail"
      />
      <Text>senha</Text>
      <TextInput
      style={styles.input}
      placeholder="Digite sua senha"
      secureTextEntry
      />
    </View>
    <View style={styles.ViewBotoes}>
    <TouchableOpacity
         style={styles.botaosenha}
         onPress={() => navigation.navigate('cadastro')}
       >
       </TouchableOpacity>
      <Text style={styles.lembrar}>Lembrar senha</Text>
      <Text style={styles.esqueci}>Esqueci minha senha</Text>\
    </View>  
    <View style={styles.ViewBotoes}>
      <TouchableOpacity
         style={styles.botaoacesso}
         onPress={() => navigation.navigate('cadastro')}
       >
         <Text style={styles.textobotao1}>Acessar</Text>
       </TouchableOpacity>
      <TouchableOpacity
      style={styles.botaocadastro}
      > 
        <Text>Cadastrar</Text>
      </TouchableOpacity>
    </View>
    <View style={styles.continue}>
      <View style={styles.linha}></View>
        <Text>Ou continue com</Text>
      <View style={styles.linha}></View>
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
  acesso: {
    flex: 1,
    backgroundColor: '#f6f6f6',
    padding:20
  },
    ViewBotoes: {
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
    fontSize: 16,
    marginBottom: 40
  },
  input: {
    padding: 20,
    width: 350,
    height:65,
    backgroundColor: '#e3e7f3',
    borderRadius: 3,
    marginBottom: 20,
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
    width: 170,
    height: 50,
    backgroundColor: '#14c871',
    borderRadius: 5,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  botaosenha: {
    width: 15,
    height: 15,
    backgroundColor: '#fffff',
    borderWidth: 1,
    borderColor: '#14c871',
    marginBottom: 15,
    marginRight: 5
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
    flexDirection: "row",
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 30,
    padding: 20
  },
  logos: {
     width: 50,
     height: 50,
     margin:20
  },
  seta: {
    width: 35,
    height: 35,
    margin:2
 },
  linha: {
    marginLeft: 5,
    marginRight: 5,
    flex: 1,
    height: 1,
    backgroundColor: '#000'
  },
  
});