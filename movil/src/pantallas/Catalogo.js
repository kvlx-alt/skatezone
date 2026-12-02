// M02 - Catálogo (RF03): productos y categorías que llegan de la API
import { useEffect, useState } from 'react';
import { ActivityIndicator, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Boton, Chip, TarjetaProducto } from '../componentes/componentes';
import { obtenerCategorias, obtenerProductos } from '../servicios/api';
import { colores, estilos } from '../tema/tema';

export default function Catalogo({ navigation }) {
  const [categorias, setCategorias] = useState([]);
  const [categoriaElegida, setCategoriaElegida] = useState(0); // 0 = todas
  const [productos, setProductos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState('');

  // Consulta las categorías y los productos de la categoría elegida
  async function cargarCatalogo(idCategoria) {
    setCargando(true);
    setError('');
    try {
      if (categorias.length === 0) {
        setCategorias(await obtenerCategorias());
      }
      setProductos(await obtenerProductos(idCategoria));
    } catch (e) {
      setError('No pudimos cargar el catálogo. Revisa tu conexión e intenta de nuevo.');
    } finally {
      setCargando(false);
    }
  }

  // Se vuelve a consultar cada vez que cambia la categoría elegida
  useEffect(() => {
    cargarCatalogo(categoriaElegida);
  }, [categoriaElegida]);

  return (
    <ScrollView style={estilos.pantalla} contentContainerStyle={estilos.contenido}>
      <View style={s.chips} accessibilityRole="tablist">
        <Chip texto="Todos" activo={categoriaElegida === 0} onPress={() => setCategoriaElegida(0)} />
        {categorias.map((c) => (
          <Chip key={c.id} texto={c.nombre} activo={categoriaElegida === c.id} onPress={() => setCategoriaElegida(c.id)} />
        ))}
      </View>

      {cargando && (
        <View style={s.centro}>
          <ActivityIndicator size="large" color={colores.naranja} />
          <Text style={estilos.ayuda}>Cargando productos...</Text>
        </View>
      )}

      {!cargando && error !== '' && (
        <View style={[estilos.tarjeta, s.mensajeError]} accessibilityRole="alert">
          <Text style={estilos.texto}>! {error}</Text>
          <Boton texto="Reintentar" secundario onPress={() => cargarCatalogo(categoriaElegida)} />
        </View>
      )}

      {!cargando && error === '' && (
        <>
          <Text style={[estilos.ayuda, { marginVertical: 10 }]}>{productos.length} producto(s)</Text>
          <View style={s.cuadricula}>
            {productos.map((p) => (
              <View key={p.id} style={s.celda}>
                <TarjetaProducto nombre={p.nombre} valor={p.precio} imagen={p.imagen} agotado={p.stock === 0}
                  onPress={() => navigation.navigate('Detalle', { id: p.id })} />
              </View>
            ))}
          </View>
        </>
      )}
    </ScrollView>
  );
}

const s = StyleSheet.create({
  chips: { flexDirection: 'row', flexWrap: 'wrap' },
  centro: { alignItems: 'center', paddingVertical: 40, gap: 10 },
  mensajeError: { gap: 12, marginTop: 12 },
  cuadricula: { flexDirection: 'row', flexWrap: 'wrap', marginHorizontal: -5 },
  celda: { width: '50%' },
});
