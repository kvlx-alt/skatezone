// M02 - Catálogo (RF03): productos y categorías que llegan de la API
import { useEffect, useState } from 'react';
import { ActivityIndicator, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Boton, Campo, Chip, TarjetaProducto } from '../componentes/componentes';
import { obtenerCategorias, obtenerProductos } from '../servicios/api';
import { colores, estilos } from '../tema/tema';
import { validarBusqueda } from '../utilidades/validaciones';

export default function Catalogo({ navigation }) {
  const [categorias, setCategorias] = useState([]);
  const [categoriaElegida, setCategoriaElegida] = useState(0); // 0 = todas
  const [productos, setProductos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState('');
  const [busqueda, setBusqueda] = useState(''); // lo que el usuario escribe
  const [textoBuscado, setTextoBuscado] = useState(''); // búsqueda ya validada
  const [errorBusqueda, setErrorBusqueda] = useState('');

  // Consulta las categorías y los productos de la categoría elegida y del texto buscado
  async function cargarCatalogo(idCategoria, texto) {
    setCargando(true);
    setError('');
    try {
      if (categorias.length === 0) {
        setCategorias(await obtenerCategorias());
      }
      setProductos(await obtenerProductos(idCategoria, texto));
    } catch (e) {
      setError('No pudimos cargar el catálogo. Revisa tu conexión e intenta de nuevo.');
    } finally {
      setCargando(false);
    }
  }

  // Se vuelve a consultar cada vez que cambia la categoría o la búsqueda
  useEffect(() => {
    cargarCatalogo(categoriaElegida, textoBuscado);
  }, [categoriaElegida, textoBuscado]);

  // Valida el texto antes de buscar (RF11): longitud y caracteres permitidos
  function buscar() {
    const mensaje = validarBusqueda(busqueda);
    setErrorBusqueda(mensaje);
    if (mensaje === '') setTextoBuscado(busqueda.trim());
  }

  function limpiarBusqueda() {
    setBusqueda('');
    setErrorBusqueda('');
    setTextoBuscado('');
  }

  return (
    <ScrollView style={estilos.pantalla} contentContainerStyle={estilos.contenido}>
      <Campo etiqueta="Buscar producto" value={busqueda} onChangeText={setBusqueda} error={errorBusqueda}
        placeholder="Ej: tabla, Spitfire" maxLength={40} onSubmitEditing={buscar} returnKeyType="search" />
      <View style={s.fila}>
        <Boton texto="Buscar" estilo={s.mitad} onPress={buscar} />
        <Boton texto="Limpiar" secundario estilo={s.mitad} onPress={limpiarBusqueda} />
      </View>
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
          <Boton texto="Reintentar" secundario onPress={() => cargarCatalogo(categoriaElegida, textoBuscado)} />
        </View>
      )}

      {!cargando && error === '' && (
        <>
          <Text style={[estilos.ayuda, { marginVertical: 10 }]}>
            {productos.length} producto(s){textoBuscado ? ` para “${textoBuscado}”` : ''}
          </Text>
          {productos.length === 0 && (
            <View style={[estilos.tarjeta, s.mensajeError]}>
              <Text style={estilos.texto}>No encontramos productos con esa búsqueda. Prueba con otra palabra o categoría.</Text>
            </View>
          )}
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
  fila: { flexDirection: 'row', gap: 12, marginBottom: 10 },
  mitad: { flex: 1, minHeight: 46 },
  chips: { flexDirection: 'row', flexWrap: 'wrap' },
  centro: { alignItems: 'center', paddingVertical: 40, gap: 10 },
  mensajeError: { gap: 12, marginTop: 12 },
  cuadricula: { flexDirection: 'row', flexWrap: 'wrap', marginHorizontal: -5 },
  celda: { width: '50%' },
});
