// M08 - Mis pedidos (RF07)
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { Boton } from '../componentes/componentes';
import { pedidos } from '../datos/datos';
import { colores, estilos, precio } from '../tema/tema';

export default function MisPedidos({ navigation }) {
  return (
    <ScrollView style={estilos.pantalla} contentContainerStyle={estilos.contenido}>
      {pedidos.map((p, i) => (
        <View key={p.id} style={[estilos.tarjeta, { marginBottom: 12 }]}
          accessibilityLabel={`Pedido ${p.id}, ${p.estado}, total ${precio(p.total)}`}>
          <View style={s.fila}>
            <Text style={s.numero}>{p.id} · {p.fecha}</Text>
            <Text style={estilos.texto}>{p.estado === 'Entregado' ? '✓ Entregado' : '→ Enviado'}</Text>
          </View>
          <Text style={estilos.texto}>{precio(p.total)}</Text>
          <View style={s.barra}>
            <View style={[s.avance, { width: `${p.avance * 100}%` }]} />
          </View>
          <Text style={estilos.ayuda}>Pagado › Enviado › Entregado</Text>
          {i === 1 ? (
            <Boton texto="Solicitar devolución" secundario estilo={{ marginTop: 10, minHeight: 46 }}
              onPress={() => navigation.navigate('Devolucion', { pedido: p })} />
          ) : null}
        </View>
      ))}
    </ScrollView>
  );
}

const s = StyleSheet.create({
  fila: { flexDirection: 'row', justifyContent: 'space-between' },
  numero: { fontSize: 15, fontWeight: '700', color: colores.carbon },
  barra: { height: 6, backgroundColor: colores.naranjaClaro, borderRadius: 3, marginVertical: 8 },
  avance: { height: 6, backgroundColor: colores.naranja, borderRadius: 3 },
});
