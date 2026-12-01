// Componentes reutilizables (los mismos del prototipo en Penpot).
import { Image, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { colores, estilos, precio, tamanos } from '../tema/tema';

// Botón principal (naranja) o secundario (borde carbón)
export function Boton({ texto, onPress, secundario, estilo }) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={texto}
      style={({ pressed }) => [s.boton, secundario ? s.botonSecundario : s.botonPrincipal, pressed && s.presionado, estilo]}
    >
      <Text style={s.textoBoton}>{texto}</Text>
    </Pressable>
  );
}

// Campo de formulario con etiqueta visible y mensaje de error
export function Campo({ etiqueta, error, ayuda, ...props }) {
  return (
    <View style={s.campo}>
      <Text style={s.etiqueta}>{etiqueta}</Text>
      <TextInput
        style={[s.entrada, error && s.entradaError]}
        placeholderTextColor={colores.gris}
        accessibilityLabel={etiqueta}
        {...props}
      />
      {error ? <Text style={s.error}>⚠ {error}</Text> : ayuda ? <Text style={estilos.ayuda}>{ayuda}</Text> : null}
    </View>
  );
}

// Chip de selección (categorías y medidas)
export function Chip({ texto, activo, onPress }) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityState={{ selected: activo }}
      style={[s.chip, activo && s.chipActivo]}
    >
      <Text style={[s.textoChip, activo && { fontWeight: '700' }]}>{activo ? '✓ ' : ''}{texto}</Text>
    </Pressable>
  );
}

// Tarjeta de producto para Inicio y Catálogo
export function TarjetaProducto({ nombre, valor, imagen, agotado, onPress }) {
  return (
    <Pressable
      onPress={onPress}
      disabled={agotado}
      accessibilityRole="button"
      accessibilityLabel={`${nombre}, ${agotado ? 'agotado' : precio(valor)}`}
      style={({ pressed }) => [estilos.tarjeta, s.tarjetaProducto, pressed && s.presionado]}
    >
      <Image source={imagen} style={s.imagenProducto} accessibilityLabel={`Imagen de ${nombre}`} />
      <Text style={s.nombreProducto} numberOfLines={2}>{nombre}</Text>
      <Text style={estilos.texto}>{agotado ? '✕ Agotado' : precio(valor)}</Text>
    </Pressable>
  );
}

// Resumen de totales (Carrito y Pago)
export function Totales({ lineas }) {
  return (
    <View style={[estilos.tarjeta, { alignItems: 'flex-end', marginTop: 12 }]}>
      {lineas.map(([texto, total]) => (
        <Text key={texto} style={total ? s.total : estilos.texto}>{texto}</Text>
      ))}
    </View>
  );
}

const s = StyleSheet.create({
  boton: {
    minHeight: tamanos.alturaBoton,
    borderRadius: tamanos.radio,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 16,
  },
  botonPrincipal: { backgroundColor: colores.naranja },
  botonSecundario: { backgroundColor: colores.blanco, borderWidth: 1.5, borderColor: colores.carbon },
  presionado: { opacity: 0.7 },
  textoBoton: { fontSize: 16, fontWeight: '700', color: colores.carbon },
  campo: { marginBottom: 14 },
  etiqueta: { fontSize: 14, fontWeight: '600', color: colores.carbon, marginBottom: 4 },
  entrada: {
    minHeight: 48,
    borderWidth: 1.5,
    borderColor: colores.gris,
    borderRadius: 4,
    paddingHorizontal: 12,
    fontSize: 16,
    color: colores.carbon,
    backgroundColor: colores.blanco,
  },
  entradaError: { borderColor: colores.naranja, borderWidth: 2.5 },
  error: { fontSize: 13, color: colores.carbon, marginTop: 4, fontWeight: '600' },
  chip: {
    minHeight: 36,
    paddingHorizontal: 14,
    borderRadius: tamanos.radio,
    borderWidth: 1.5,
    borderColor: colores.carbon,
    justifyContent: 'center',
    marginRight: 8,
    marginBottom: 8,
    backgroundColor: colores.blanco,
  },
  chipActivo: { backgroundColor: colores.naranja },
  textoChip: { fontSize: 14, color: colores.carbon },
  tarjetaProducto: { flex: 1, alignItems: 'center', margin: 5, paddingVertical: 14 },
  imagenProducto: { width: 80, height: 80, resizeMode: 'contain', marginBottom: 8 },
  nombreProducto: { fontSize: 14, fontWeight: '700', color: colores.carbon, textAlign: 'center' },
  total: { fontSize: 18, fontWeight: '700', color: colores.carbon, marginTop: 2 },
});
