import React from "react";
import { View ,StyleSheet,StatusBar,Text,FlatList,Image} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import person_1 from "./assets/person_1.jpg"
import person_2 from "./assets/person_2.jpg"
import person_3 from "./assets/person_3.jpg"
import person_4 from "./assets/person_4.jpg"
import person_5 from "./assets/person_5.jpg"
import person_6 from "./assets/person_6.jpg"
const Component3 = () =>{
    const Results = useSafeAreaInsets();
    const MyData = [{
        Img: person_1,
        name: "John",
        msg: "Hello there!"
    },
    {
        Img: person_2,
        name: "Jane",
        msg: "How are you?"
    },
    {
        Img: person_3,
        name: "Mike",
        msg: "See you later!"
    },
    {
        Img: person_4,
        name: "Sarah",
        msg: "Good morning!"
    },
    {
        Img: person_5,
        name: "Davi",
        msg: "Let's meet up!"
    },
    {
        Img: person_6,
        name: "Lisa",
        msg: "Thanks for your help!"
    }
    ]
    // console.log(Results)
    return(
        <>
            <StatusBar barStyle="light-content" hidden={false} />
            <View style={[Mystyles.MystatusBar,{paddingTop:Results.top}]}>
            </View>
            <FlatList
            data={MyData}
            renderItem={({item})=>(
                <View style={Mystyles.parent}>
                    <View style={Mystyles.imageview}>
                        <Image  style={Mystyles.imagetag} source={item.Img}/>
                    </View>
                    <View style={Mystyles.infoparent}>
                        <Text style={Mystyles.sendname}>{item.name}</Text>
                        <Text style={Mystyles.lastmsg}>{item.msg}</Text>
                    </View>
                </View>
            )}
            //  keyExtractor={(item)=>item.id}
             />
        </>
    )
}
export default Component3;

const Mystyles = StyleSheet.create({
    MystatusBar:{
        backgroundColor:"green"
    },
    parent:{
        width:"100%",
        flexDirection:"row",
        marginVertical:10,
        backgroundColor:"lightgray"
    },
    imageview:{
        width:100,
        height:100
    },
    imagetag:{
        width:"100%",
        height:"100%",
        borderRadius:50
    },
    infoparent:{
       justifyContent:"space-evenly",
       marginLeft:10
    },
    sendname:{
        fontSize:20
    },
    lastmsg:{
        fontSize:16
    }
})