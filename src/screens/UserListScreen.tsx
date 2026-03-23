import React,{useState,useEffect} from "react";
import {View,FlatList,StyleSheet,Alert,RefreshControl} from "react-native"
import { deleteUser, getUsers , updateUser} from "../services/userService";
import Useritem from "../components/Useritem";

const  UserListScreen = ({navigation} : any) => {
    const [users,setUsers] = useState<any[]>([])
    const [refreshing,setRefreshing] = useState(false)
    
    const load = async () => {
        try{
            const data = await getUsers()
            setUsers(data)
        }catch(error){
            Alert.alert('Error','No se pudieron cargar los usuarios')
            console.error(error)
        }
    }

    useEffect(()=>{
        const unsub = navigation.addListener('focus',load)
        return unsub
    },[navigation]) 

    const handleDelete = (id:number) => {
        Alert.alert('Eliminar','¿Seguro?',[
            {text : 'Cancelar',style: 'cancel'},
            {
                text:'Eliminar',
                style: 'destructive',
                onPress: async ()=>{
                    try {
                        await deleteUser(id)
                        setUsers(prev => prev.filter(u => u.id !==id))
                    }catch(e){
                        Alert.alert('Error','No se pudo eliminar')
                        console.error(e)
                    }
                }
            }
        ])
    }

    return ( 
        <View style= {styles.container}>
            <FlatList 
                data= {users}
                keyExtractor= {it => it.id.toString()}
                renderItem={({item})=>(
                    <Useritem 
                        user={item}
                        onEdit ={()=> navigation.navigate('UpdateUser',{id:item.id})}
                        onDelete = {()=>handleDelete(item.id)}
                    />
                )}
                refreshControl={
                    <RefreshControl 
                        refreshing ={refreshing}
                        onRefresh={async()=> {
                            setRefreshing(true);
                            await load();
                            setRefreshing (false);
                        }}    
                    />
                }
            />
         </View>
    )
}

const styles = StyleSheet.create({
    container:{
        backgroundColor: '#0b3e15',
        flex :1,
        padding:12
    }
})
export default UserListScreen