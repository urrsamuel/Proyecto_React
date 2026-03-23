import React from "react";
import { createNativeStackNavigator, } from "@react-navigation/native-stack";
import HomeScreen from "../screens/HomeScreen";
import UserListScreen from "../screens/UserListScreen";
import CreateUserScreen from "../screens/CreateUserScreen";
import UpdateUserScreen from "../screens/UpdateUserScreen";
import CartScreen from "../screens/CartScreen";
import ProductListScreen from "../screens/ProductList.Screen";
import ProductDetailScreen from "../screens/ProductDetailScreen";


const Stack = createNativeStackNavigator ()

const StackNavigator = () => {
    return(
        <Stack.Navigator initialRouteName="Home">
        
        <Stack.Screen 
            name = "Home" 
            component={HomeScreen} 
            options={{title : 'Inicio'}} 
       />
       <Stack.Screen
            name = "UserList"
            component={UserListScreen}
            options={{title:'Lista de usuarios'}}
       />
       <Stack.Screen
            name = "CreateUser"
            component={CreateUserScreen}
            options={{title:'Crear Usuarios'}}
       />
        <Stack.Screen
            name = "UpdateUser"
            component={UpdateUserScreen}
            options={{title:'Editar Usuario'}}
       />
       <Stack.Screen
            name = "Cart"
            component={CartScreen}
            options={{title:'Carrito de compras'}}
       />
       <Stack.Screen
            name = "ProductList"
            component={ProductListScreen}
            options={{title:'Catalogo de Productos'}}
       />
       <Stack.Screen
            name = "ProductDetail"
            component={ProductDetailScreen}
            options={{title:'Detalle de Productos'}}
       />
        </Stack.Navigator>
    )
}
export default StackNavigator

