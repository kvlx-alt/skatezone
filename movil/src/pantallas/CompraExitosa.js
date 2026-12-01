// M05b - Compra exitosa (RF06, RF07)
import { StyleSheet, Text, View } from 'react-native';
import { Boton } from '../componentes/componentes';
import { colores, estilos, precio } from '../tema/tema';

export default function CompraExitosa({ route, navigation }) {
  const total = route.params?.total ?? 445000;
  return (
    <View style={[estilos.pantalla, estilos.contenido, s.centro]}>
      <View style={s.circulo} accessibilityLabel="Compra aprobada">
        <Text style={s.chulo}>✓</Text>
      </View>
      <Text style={[estilos.titulo, { textAlign: 'center' }]}>¡Gracias por tu compra!</Text>
      <Text style={[estilos.texto, s.centrado]}>Pedido SZ-1045 · Total {precio(total)}</Text>
      <Text style={[estilos.ayuda, s.centrado, { marginBottom: 24 }]}>
        Te enviamos la confirmación a tu correo. Puedes seguir el estado del envío en “Mis pedidos”.
      </Text>
      <Boton texto="Ver mis pedidos" onPress={() => navigation.navigate('Principal', { screen: 'Cuenta' })} estilo={s.ancho} />
      <Boton texto="Seguir comprando" secundario onPress={() => navigation.navigate('Principal', { screen: 'Inicio' })}
        estilo={[s.ancho, { marginTop: 12 }]} />
    </View>
  );
}

const s = StyleSheet.create({
  centro: { alignItems: 'center', paddingTop: 60 },
  circulo: {
    width: 100, height: 100, borderRadius: 50, backgroundColor: colores.naranja,
    alignItems: 'center', justifyContent: 'center', marginBottom: 20,
  },
  chulo: { fontSize: 54, fontWeight: '700', color: colores.carbon },
  centrado: { textAlign: 'center', marginTop: 6 },
  ancho: { alignSelf: 'stretch' },
});
