// M04 - Carrito (RF05)
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Boton, Totales } from '../componentes/componentes';
import { useCarrito } from '../datos/carrito';
import { ENVIO } from '../datos/datos';
import { colores, estilos, precio } from '../tema/tema';

export default function Carrito({ navigation }) {
  const { items, cambiarCantidad, quitar, subtotal } = useCarrito();

  if (items.length === 0) {
    return (
      <View style={[estilos.pantalla, s.vacio]}>
        <Text style={estilos.titulo}>Tu carrito está vacío</Text>
        <Text style={[estilos.ayuda, { marginVertical: 8 }]}>Agrega productos desde el catálogo.</Text>
        <Boton texto="Ver catálogo" onPress={() => navigation.navigate('Catálogo')} />
      </View>
    );
  }

  return (
    <View style={estilos.pantalla}>
      <ScrollView contentContainerStyle={estilos.contenido}>
        {items.map(({ producto, cantidad }) => (
          <View key={producto.id} style={[estilos.tarjeta, s.item]}>
            <Image source={producto.imagen} style={s.imagen} accessibilityLabel={`Imagen de ${producto.nombre}`} />
            <View style={{ flex: 1 }}>
              <Text style={s.nombre}>{producto.nombre}</Text>
              <Text style={estilos.texto}>{precio(producto.precio)}</Text>
              <View style={s.controles}>
                <Pressable style={s.botonCantidad} onPress={() => cambiarCantidad(producto.id, -1)}
                  accessibilityRole="button" accessibilityLabel={`Quitar una unidad de ${producto.nombre}`}>
                  <Text style={s.signo}>−</Text>
                </Pressable>
                <Text style={s.cantidad}>{cantidad}</Text>
                <Pressable style={s.botonCantidad} onPress={() => cambiarCantidad(producto.id, 1)}
                  accessibilityRole="button" accessibilityLabel={`Agregar una unidad de ${producto.nombre}`}>
                  <Text style={s.signo}>+</Text>
                </Pressable>
                <Pressable onPress={() => quitar(producto.id)} accessibilityRole="button" style={s.quitar}>
                  <Text style={s.textoQuitar}>Quitar</Text>
                </Pressable>
              </View>
            </View>
          </View>
        ))}
        <Totales lineas={[[`Subtotal: ${precio(subtotal)}`], [`Envío: ${precio(ENVIO)}`], [`Total: ${precio(subtotal + ENVIO)}`, true]]} />
      </ScrollView>
      <View style={estilos.zonaBotonFija}>
        <Boton texto="Continuar compra" onPress={() => navigation.navigate('Pago')} />
      </View>
    </View>
  );
}

const s = StyleSheet.create({
  vacio: { alignItems: 'center', justifyContent: 'center', padding: 24 },
  item: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
  imagen: { width: 60, height: 60, resizeMode: 'contain', marginRight: 12 },
  nombre: { fontSize: 15, fontWeight: '700', color: colores.carbon },
  controles: { flexDirection: 'row', alignItems: 'center', marginTop: 8 },
  botonCantidad: {
    width: 44, height: 44, borderWidth: 1.5, borderColor: colores.carbon, borderRadius: 6,
    alignItems: 'center', justifyContent: 'center',
  },
  signo: { fontSize: 20, fontWeight: '700', color: colores.carbon },
  cantidad: { width: 36, textAlign: 'center', fontSize: 16, color: colores.carbon },
  quitar: { marginLeft: 12, minHeight: 44, justifyContent: 'center', paddingHorizontal: 6 },
  textoQuitar: { fontSize: 14, color: colores.carbon, textDecorationLine: 'underline' },
});
