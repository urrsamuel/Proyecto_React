import { NavigationContainer } from "@react-navigation/native";
import StackNavigator from "./src/navigation/StackNavigator";
import { CartProvider } from "./src/Context/CartContext";
import Toast from "react-native-toast-message";
import { toastConfig } from "./src/components/CustomToast";

const App = () => {
  return (
    <CartProvider>
      <NavigationContainer>
        <StackNavigator />
        <Toast config={toastConfig} /> {/* 👈 Aquí se activa */}
      </NavigationContainer>
    </CartProvider>
  );
};

export default App;