import {Text, SafeAreaView,View, } from 'react-native';

import mascara from './css/estilo';

export default function App() {
  return (
    <SafeAreaView style={mascara.batata}>

      <Text style={mascara.celular}> Aula 4 </Text>

      <View style={mascara.caixa}>

      <Text style={mascara.teclado}> VFV </Text>
      
   </View>
    </SafeAreaView>
  );
}