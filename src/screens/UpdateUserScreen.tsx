import React,{useEffect,useState} from "react";
import {View,TextInput,Button,StyleSheet,Alert} from "react-native"
import { getUserById,updateUser } from "../services/userService"; 

const UpdateUserScreen = ({route,navigation}:any) => {

    const {id} = route.params
    const [nombre,setNombre] = useState('')
    const [email,setEmail] = useState ('')

    useEffect(()=>{
        const load = async() => {
            try{
                const u = await getUserById(id)
                if (u){
                    setNombre(u.nombre)
                    setEmail(u.email)
                }
            }catch(e){
                console.error(e)
            }
        }
        load()
    },[id])

    const handleUpdate  = async() => {
        try{
            await updateUser(id,{nombre,email})
            Alert.alert('Exito','Usuario actualizado')
            navigation.goBack()
        }catch(e){
            Alert.alert('Error','No se pudo actualizar ')
            console.error(e)
        }
    }

    return(
    <View style={styles.container}>
        <TextInput style={styles.input}
            placeholder="Nombre"
            value={nombre}
            onChangeText={setNombre} 
        />
        <TextInput style={styles.input}
            placeholder="Email"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
        />
        <Button 
            title="Actualizar" onPress={handleUpdate}
        
        />
    </View>
    )
}

const styles =  StyleSheet.create ({
    container : {
        flex :1,
        padding:16,
        backgroundColor: '#ccc'
    },
    input:{
        borderWidth:1,
        borderColor:'#ccc',
        padding: 10,
        marginBottom:12,
        borderRadius:6,
    }
})



export default UpdateUserScreen