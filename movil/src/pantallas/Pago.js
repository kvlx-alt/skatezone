// M05 - Envío y pago (RF06)
import { useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { Boton, Campo, Totales } from '../componentes/componentes';
import { useCarrito } from '../datos/carrito';
import { ENVIO } from '../datos/datos';
import { colores, estilos, precio } from '../tema/tema';

function Pasos() {
  const pasos = [['✓ 1 Carrito', 'hecho'], ['2 Envío', 'actual'], ['3 Listo', 'pendiente']];
  return (
    <View style={s.pasos} accessibilityLabel="Paso 2 de 3: datos de envío">
      {pasos.map(([texto, estado]) => (
        <View key={texto} style={[s.paso, estado === 'hecho' && s.pasoHecho, estado === 'actual' && s.pasoActual]}>
          <Text style={[s.textoPaso, estado === 'hecho' && { color: colores.blanco }]}>{texto}</Text>
        </View>
      ))}
    </View>
  );
}

export default function Pago({ navigation }) {
  const { subtotal, unidades, vaciar } = useCarrito();
  const [datos, setDatos] = useState({ direccion: 'Calle 45 # 13-20', ciudad: 'Bogotá, Cundinamarca', telefono: '3001234567' });
  const [errores, setErrores] = useState({});

  function pagar() {
    const nuevos = {};
    if (!datos.direccion.trim()) nuevos.direccion = 'Escribe la dirección de entrega.';
    if (!datos.ciudad.trim()) nuevos.ciudad = 'Escribe la ciudad.';
    if (!/^[0-9]{10}$/.test(datos.telefono)) nuevos.telefono = 'El celular debe tener 10 números.';
    setErrores(nuevos);
    if (Object.keys(nuevos).length === 0) {
      vaciar();
      navigation.navigate('CompraExitosa', { total: subtotal + ENVIO });
    }
  }

  return (
    <View style={estilos.pantalla}>
      <ScrollView contentContainerStyle={estilos.contenido}>
        <Pasos />
        <Campo etiqueta="Dirección *" value={datos.direccion} error={errores.direccion}
          onChangeText={(v) => setDatos({ ...datos, direccion: v })} />
        <Campo etiqueta="Ciudad *" value={datos.ciudad} error={errores.ciudad}
          onChangeText={(v) => setDatos({ ...datos, ciudad: v })} />
        <Campo etiqueta="Teléfono de contacto *" value={datos.telefono} error={errores.telefono} keyboardType="phone-pad"
          maxLength={10} ayuda="10 números, sin espacios" onChangeText={(v) => setDatos({ ...datos, telefono: v })} />
        <Totales lineas={[[`${unidades} productos: ${precio(subtotal)}`], [`Envío: ${precio(ENVIO)}`], [`Total: ${precio(subtotal + ENVIO)}`, true]]} />
        <Text style={[estilos.ayuda, { marginTop: 10 }]}>
          Serás llevado a la página segura de MercadoPago. SkateZone no guarda los datos de tu tarjeta.
        </Text>
      </ScrollView>
      <View style={estilos.zonaBotonFija}>
        <Boton texto="Pagar con MercadoPago" onPress={pagar} />
      </View>
    </View>
  );
}

const s = StyleSheet.create({
  pasos: { flexDirection: 'row', justifyContent: 'center', gap: 8, marginBottom: 18 },
  paso: { borderWidth: 1.5, borderColor: colores.carbon, borderRadius: 16, paddingHorizontal: 12, paddingVertical: 5 },
  pasoHecho: { backgroundColor: colores.carbon },
  pasoActual: { backgroundColor: colores.naranja },
  textoPaso: { fontSize: 13, color: colores.carbon },
});
