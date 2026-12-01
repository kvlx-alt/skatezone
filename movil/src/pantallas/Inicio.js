// M01 - Inicio (RF03)
import { useState } from 'react';
import { ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { Boton, Chip, TarjetaProducto } from '../componentes/componentes';
import { productos } from '../datos/datos';
import { colores, estilos } from '../tema/tema';

export default function Inicio({ navigation }) {
  const [busqueda, setBusqueda] = useState('');
  const categorias = ['Tablas', 'Ruedas', 'Trucks', 'Lijas'];

  return (
    <ScrollView style={estilos.pantalla} contentContainerStyle={estilos.contenido}>
      <TextInput
        style={s.buscador}
        placeholder="Buscar tablas, ruedas, trucks…"
        placeholderTextColor={colores.gris}
        value={busqueda}
        onChangeText={setBusqueda}
        accessibilityLabel="Buscar productos"
      />
      <View style={s.fila}>
        {categorias.map((c) => (
          <Chip key={c} texto={c} activo={c === 'Tablas'} onPress={() => navigation.navigate('Catálogo')} />
        ))}
      </View>

      <View style={s.banner}>
        <Text style={s.tituloBanner}>Nueva colección 2026</Text>
        <Text style={s.textoBanner}>Envíos a toda Colombia y pago seguro con MercadoPago</Text>
        <Boton texto="Ver catálogo" onPress={() => navigation.navigate('Catálogo')} estilo={s.botonBanner} />
      </View>

      <Text style={estilos.subtitulo}>Más vendidos</Text>
      <View style={s.cuadricula}>
        {productos.map((p) => (
          <View key={p.id} style={s.celda}>
            <TarjetaProducto nombre={p.nombre} valor={p.precio} imagen={p.imagen}
              onPress={() => navigation.navigate('Detalle', { id: p.id })} />
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

const s = StyleSheet.create({
  buscador: {
    minHeight: 48, borderWidth: 1.5, borderColor: colores.gris, borderRadius: 6,
    paddingHorizontal: 14, fontSize: 16, color: colores.carbon, marginBottom: 12,
  },
  fila: { flexDirection: 'row', flexWrap: 'wrap' },
  banner: { backgroundColor: colores.carbon, borderRadius: 10, padding: 16, marginTop: 6 },
  tituloBanner: { color: colores.naranja, fontSize: 20, fontWeight: '700' },
  textoBanner: { color: colores.blanco, fontSize: 14, marginTop: 4, marginBottom: 12 },
  botonBanner: { alignSelf: 'flex-start', minHeight: 44 },
  cuadricula: { flexDirection: 'row', flexWrap: 'wrap', marginHorizontal: -5 },
  celda: { width: '50%' },
});
