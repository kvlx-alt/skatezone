// Guía de estilos de SkateZone: colores, tamaños y estilos que comparten todas las pantallas.
import { StyleSheet } from 'react-native';

export const colores = {
  carbon: '#1E1E1E', // fondo de barras y texto principal
  naranja: '#F28C28', // botones principales y elementos activos
  blanco: '#FFFFFF', // fondo de las pantallas
  gris: '#6B6B6B', // textos de ayuda y etiquetas
  naranjaClaro: '#FBE3CC', // fondo de la barra de avance
  linea: '#E0E0E0', // separadores
};

export const tamanos = {
  margen: 16,
  alturaBoton: 52, // mínimo recomendado para tocar: 48
  radio: 6,
  titulo: 22,
  subtitulo: 16,
  texto: 15,
  ayuda: 13,
};

export const estilos = StyleSheet.create({
  pantalla: { flex: 1, backgroundColor: colores.blanco },
  contenido: { padding: tamanos.margen, paddingBottom: 24 },
  titulo: { fontSize: tamanos.titulo, fontWeight: '700', color: colores.carbon },
  subtitulo: { fontSize: tamanos.subtitulo, fontWeight: '700', color: colores.carbon, marginTop: 16, marginBottom: 8 },
  texto: { fontSize: tamanos.texto, color: colores.carbon, lineHeight: 21 },
  ayuda: { fontSize: tamanos.ayuda, color: colores.gris },
  tarjeta: {
    borderWidth: 1.5,
    borderColor: colores.carbon,
    borderRadius: 8,
    backgroundColor: colores.blanco,
    padding: 12,
  },
  zonaBotonFija: {
    padding: tamanos.margen,
    borderTopWidth: 1,
    borderTopColor: colores.linea,
    backgroundColor: colores.blanco,
  },
});

// Formato de precios en pesos colombianos: 250000 -> $250.000
export function precio(valor) {
  return '$' + valor.toLocaleString('es-CO').replace(/,/g, '.');
}
