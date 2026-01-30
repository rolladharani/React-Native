import react from 'react';
import {View,Text,Button,TouchableOpacity,Image,StyleSheet} from "react-native";
import { SafeAreaView } from 'react-native-safe-area-context';
import MYImage from './assets/Doremon.webp';
const App = () => {
  return (
    <SafeAreaView>
    <View>
      <TouchableOpacity>
      <Text style={styles.mytext}>Hello!!</Text>
      <Text style={styles.mytext2}>Welcome to React Native</Text>
      <Text style={styles.mytext3}>I am Doremon</Text>
      </TouchableOpacity>
      <Image 
      source={MYImage}
      style={styles.myimg}
      />
      {/* <Button title="click" style={styles.myclick} /> */}
    </View>   
    </SafeAreaView>
  )
}
export default App;
const styles = StyleSheet.create({
  mytext:{
    color:'red',
    fontSize:20,
    fontWeight:'bold',
    right:-50,
    bottom:-20,
    paddingBottom:10
  },
  mytext2:{
    color:'darkblue',
    fontSize:20,
    fontWeight:'bold',
    right:-100,
    bottom:-20,
    paddingBottom:10
  },
  mytext3:{
    color:'blue',
    fontSize:25,
    fontFamily:'Cochin',
    fontWeight:'bold',
    right:-100,
    bottom:-20,
    paddingBottom:10
  },
  myimg:{
      right:-100,
      bottom:-40,
    width:250,
    height:250,
    borderRadius:20
  }
})