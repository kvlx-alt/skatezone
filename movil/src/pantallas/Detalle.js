// M03 - Detalle del producto (RF04, RF05)
import { useState } from 'react';
import { Image, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Boton, Chip } from '../componentes/componentes';
import { useCarrito } from '../datos/carrito';
import { productos } from '../datos/datos';
import { colores, estilos, precio } from '../tema/tema';

export default function Detalle({ route, navigation }) {
  const producto = productos.find((p) => p.id === (route.params?.id ?? 1));
  const [medida, setMedida] = useState('8.0"');
  const { agregar } = useCarrito();
  const medidas = producto.categoria === 'Tablas' ? ['7.75"', '8.0"', '8.25"'] : [producto.medida];

  function agregarAlCarrito() {
    agregar(producto);
    navigation.navigate('Principal', { screen: 'Carrito' });
  }

  return (
    <View style={estilos.pantalla}>
      <ScrollView contentContainerStyle={estilos.contenido}>
        <View style={[estilos.tarjeta, s.marcoImagen]}>
          <Image source={producto.imagen} style={s.imagen} accessibilityLabel={`Imagen de ${producto.nombre}`} />
        </View>
        <Text style={[estilos.titulo, { marginTop: 14 }]}>{producto.nombre}</Text>
        <Text style={s.precio}>{precio(producto.precio)}</Text>
        <Text style={estilos.texto}>✓ Disponible ({producto.stock} unidades)</Text>

        <Text style={estilos.subtitulo}>Medida</Text>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>
          {medidas.map((m) => (
            <Chip key={m} texto={m} activo={m === medida || medidas.length === 1} onPress={() => setMedida(m)} />
          ))}
        </View>
        <Text style={[estilos.texto, { marginTop: 8 }]}>{producto.descripcion}</Text>
      </ScrollView>
      <View style={estilos.zonaBotonFija}>
        <Boton texto="Agregar al carrito" onPress={agregarAlCarrito} />
      </View>
    </View>
  );
}

const s = StyleSheet.create({
  marcoImagen: { alignItems: 'center', paddingVertical: 20 },
  imagen: { width: 170, height: 150, resizeMode: 'contain' },
  precio: { fontSize: 19, fontWeight: '700', color: colores.carbon, marginVertical: 4 },
});
