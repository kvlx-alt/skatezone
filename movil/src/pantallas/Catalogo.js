// M02 - Catálogo (RF03)
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { Boton, TarjetaProducto } from '../componentes/componentes';
import { tablas } from '../datos/datos';
import { estilos } from '../tema/tema';

const imagenTabla = require('../../assets/productos/tabla.png');

export default function Catalogo({ navigation }) {
  return (
    <ScrollView style={estilos.pantalla} contentContainerStyle={estilos.contenido}>
      <View style={s.fila}>
        <Boton texto="Filtrar (2)" secundario estilo={s.mitad} onPress={() => {}} />
        <Boton texto="Ordenar" secundario estilo={s.mitad} onPress={() => {}} />
      </View>
      <Text style={[estilos.ayuda, { marginVertical: 10 }]}>24 productos · Medida 8.0" · Element</Text>
      <View style={s.cuadricula}>
        {tablas.map((t) => (
          <View key={t.id} style={s.celda}>
            <TarjetaProducto nombre={t.nombre} valor={t.precio} imagen={imagenTabla} agotado={t.agotado}
              onPress={() => navigation.navigate('Detalle', { id: 1 })} />
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

const s = StyleSheet.create({
  fila: { flexDirection: 'row', gap: 12 },
  mitad: { flex: 1, minHeight: 46 },
  cuadricula: { flexDirection: 'row', flexWrap: 'wrap', marginHorizontal: -5 },
  celda: { width: '50%' },
});
