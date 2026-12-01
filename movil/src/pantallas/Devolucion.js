// M09 - Solicitar devolución (RF08)
import { useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { Boton, Campo, Chip } from '../componentes/componentes';
import { colores, estilos } from '../tema/tema';

export default function Devolucion({ route, navigation }) {
  const pedido = route.params?.pedido ?? { id: 'SZ-0988', producto: 'Trucks Independent 139' };
  const motivos = ['Producto llegó defectuoso', 'No es lo que pedí', 'Medida equivocada'];
  const [motivo, setMotivo] = useState(motivos[0]);
  const [descripcion, setDescripcion] = useState('El truck izquierdo llegó con el eje doblado.');
  const [foto, setFoto] = useState('foto_truck.jpg');
  const [enviada, setEnviada] = useState(false);

  if (enviada) {
    return (
      <View style={[estilos.pantalla, estilos.contenido, { justifyContent: 'center' }]}>
        <Text style={[estilos.titulo, { textAlign: 'center' }]}>✓ Solicitud enviada</Text>
        <Text style={[estilos.texto, { textAlign: 'center', marginVertical: 12 }]}>
          Te responderemos en máximo 3 días hábiles por correo.
        </Text>
        <Boton texto="Volver a mis pedidos" onPress={() => navigation.goBack()} />
      </View>
    );
  }

  return (
    <View style={estilos.pantalla}>
      <ScrollView contentContainerStyle={estilos.contenido}>
        <View style={[estilos.tarjeta, { marginBottom: 14 }]}>
          <Text style={estilos.texto}>Pedido {pedido.id} · {pedido.producto}</Text>
        </View>
        <Text style={s.etiqueta}>Motivo de la devolución *</Text>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', marginBottom: 6 }}>
          {motivos.map((m) => <Chip key={m} texto={m} activo={m === motivo} onPress={() => setMotivo(m)} />)}
        </View>
        <Campo etiqueta="Describe el problema *" value={descripcion} onChangeText={setDescripcion}
          multiline maxLength={300} style={s.multilinea} ayuda={`${descripcion.length}/300`} />
        <View style={s.zonaFoto}>
          <Text style={[estilos.texto, { fontWeight: '700' }]}>Foto de evidencia * (JPG o PNG, máx. 5 MB)</Text>
          <View style={s.fila}>
            <Boton texto="Tomar foto" secundario estilo={s.mitad} onPress={() => setFoto('foto_camara.jpg')} />
            <Boton texto="Galería" secundario estilo={s.mitad} onPress={() => setFoto('foto_galeria.jpg')} />
          </View>
          {foto ? <Text style={estilos.ayuda}>✓ {foto} cargada</Text> : null}
        </View>
      </ScrollView>
      <View style={estilos.zonaBotonFija}>
        <Boton texto="Enviar solicitud" onPress={() => setEnviada(true)} />
      </View>
    </View>
  );
}

const s = StyleSheet.create({
  etiqueta: { fontSize: 14, fontWeight: '600', color: colores.carbon, marginBottom: 6 },
  multilinea: {
    minHeight: 90, borderWidth: 1.5, borderColor: colores.gris, borderRadius: 4, padding: 12,
    fontSize: 16, color: colores.carbon, textAlignVertical: 'top',
  },
  zonaFoto: { borderWidth: 1.5, borderStyle: 'dashed', borderColor: colores.carbon, borderRadius: 8, padding: 12 },
  fila: { flexDirection: 'row', gap: 10, marginVertical: 10 },
  mitad: { flex: 1, minHeight: 46 },
});
