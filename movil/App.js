// SkateZone - App móvil de clientes (React Native + Expo)
// Navegación: menú inferior con 4 secciones y una pila (stack) para las pantallas internas.
import { Ionicons } from '@expo/vector-icons';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StatusBar } from 'expo-status-bar';
import { View } from 'react-native';
import { CarritoProveedor, useCarrito } from './src/datos/carrito';
import Carrito from './src/pantallas/Carrito';
import Catalogo from './src/pantallas/Catalogo';
import CompraExitosa from './src/pantallas/CompraExitosa';
import CrearCuenta from './src/pantallas/CrearCuenta';
import Detalle from './src/pantallas/Detalle';
import Devolucion from './src/pantallas/Devolucion';
import IniciarSesion from './src/pantallas/IniciarSesion';
import Inicio from './src/pantallas/Inicio';
import MisPedidos from './src/pantallas/MisPedidos';
import Pago from './src/pantallas/Pago';
import { colores } from './src/tema/tema';

const Pila = createNativeStackNavigator();
const Pestanas = createBottomTabNavigator();

// Estilo de la barra superior: fondo carbón y texto blanco
const encabezado = {
  headerStyle: { backgroundColor: colores.carbon },
  headerTintColor: colores.blanco,
  headerTitleStyle: { fontWeight: '400', fontSize: 20 },
  contentStyle: { backgroundColor: colores.blanco },
};

const iconos = { Inicio: 'home-outline', 'Catálogo': 'grid-outline', Carrito: 'cart-outline', Cuenta: 'person-outline' };

function MenuInferior() {
  const { unidades } = useCarrito();
  return (
    <Pestanas.Navigator
      screenOptions={({ route }) => ({
        ...encabezado,
        sceneStyle: { backgroundColor: colores.blanco },
        tabBarActiveTintColor: colores.carbon,
        tabBarInactiveTintColor: colores.carbon,
        tabBarStyle: { height: 68, paddingTop: 6, paddingBottom: 8, borderTopColor: colores.linea },
        tabBarLabelStyle: { fontSize: 12 },
        // La sección actual se marca con una "píldora" naranja y el texto en negrita
        tabBarIcon: ({ focused }) => (
          <View style={{ backgroundColor: focused ? colores.naranja : 'transparent', borderRadius: 16, paddingHorizontal: 18, paddingVertical: 3 }}>
            <Ionicons name={iconos[route.name]} size={22} color={colores.carbon} />
          </View>
        ),
      })}
    >
      <Pestanas.Screen name="Inicio" component={Inicio}
        options={{ title: 'SkateZone', tabBarLabel: 'Inicio', headerTitleStyle: { color: colores.naranja, fontWeight: '700', fontSize: 22 } }} />
      <Pestanas.Screen name="Catálogo" component={Catalogo} options={{ title: 'Tablas', tabBarLabel: 'Catálogo' }} />
      <Pestanas.Screen name="Carrito" component={Carrito}
        options={{ title: 'Mi carrito', tabBarLabel: 'Carrito', tabBarBadge: unidades > 0 ? unidades : undefined, tabBarBadgeStyle: { backgroundColor: colores.carbon, color: colores.blanco } }} />
      <Pestanas.Screen name="Cuenta" component={MisPedidos} options={{ title: 'Mis pedidos', tabBarLabel: 'Cuenta' }} />
    </Pestanas.Navigator>
  );
}

export default function App() {
  return (
    <CarritoProveedor>
      <NavigationContainer>
        <StatusBar style="light" />
        <Pila.Navigator initialRouteName="IniciarSesion" screenOptions={encabezado}>
          <Pila.Screen name="IniciarSesion" component={IniciarSesion} options={{ title: 'Iniciar sesión' }} />
          <Pila.Screen name="CrearCuenta" component={CrearCuenta} options={{ title: 'Crear cuenta' }} />
          <Pila.Screen name="Principal" component={MenuInferior} options={{ headerShown: false }} />
          <Pila.Screen name="Detalle" component={Detalle} options={{ title: 'Tablas', tabBarLabel: 'Catálogo' }} />
          <Pila.Screen name="Pago" component={Pago} options={{ title: 'Envío y pago' }} />
          <Pila.Screen name="CompraExitosa" component={CompraExitosa} options={{ title: 'Compra realizada', headerBackVisible: false, headerLeft: () => null, gestureEnabled: false }} />
          <Pila.Screen name="Devolucion" component={Devolucion} options={{ title: 'Solicitar devolución' }} />
        </Pila.Navigator>
      </NavigationContainer>
    </CarritoProveedor>
  );
}
