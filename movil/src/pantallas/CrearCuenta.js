// M07 - Crear cuenta (RF01, RF11). Los campos son los de la tabla "usuario" de la base de datos.
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Boton, Campo } from '../componentes/componentes';
import { colores, estilos } from '../tema/tema';
import { validarCorreo, validarFecha, validarNombre } from '../utilidades/validaciones';

export default function CrearCuenta({ navigation }) {
  const [datos, setDatos] = useState({ nombres: '', apellidos: '', cedula: '', fecha: '', correo: '', contrasena: '' });
  const [acepta, setAcepta] = useState(false);
  const [errores, setErrores] = useState({});
  const cambiar = (campo) => (valor) => setDatos({ ...datos, [campo]: valor });

  function crear() {
    const e = {};
    // Cada validación devuelve un mensaje o '' (ver src/utilidades/validaciones.js)
    const revisar = { nombres: validarNombre(datos.nombres), apellidos: validarNombre(datos.apellidos),
      fecha: validarFecha(datos.fecha), correo: validarCorreo(datos.correo) };
    Object.entries(revisar).forEach(([campo, mensaje]) => { if (mensaje) e[campo] = mensaje; });
    if (!/^[0-9]{6,10}$/.test(datos.cedula)) e.cedula = 'Solo números, entre 6 y 10 dígitos.';
    if (datos.contrasena.length < 8) e.contrasena = 'Mínimo 8 caracteres.';
    else if (datos.contrasena.length > 64) e.contrasena = 'Máximo 64 caracteres.';
    if (!acepta) e.acepta = 'Debes aceptar la política de datos.';
    setErrores(e);
    if (Object.keys(e).length === 0) navigation.replace('Principal');
  }

  const total = Object.keys(errores).length;
  return (
    <View style={estilos.pantalla}>
      <ScrollView contentContainerStyle={estilos.contenido}>
        {total > 0 ? (
          <View style={s.alerta} accessibilityRole="alert">
            <Text style={[estilos.texto, { fontWeight: '700' }]}>Revisa {total} campo(s) marcados en naranja.</Text>
          </View>
        ) : (
          <Text style={[estilos.ayuda, { marginBottom: 12 }]}>Los campos con * son obligatorios.</Text>
        )}
        <Campo etiqueta="Nombres *" value={datos.nombres} onChangeText={cambiar('nombres')} error={errores.nombres} />
        <Campo etiqueta="Apellidos *" value={datos.apellidos} onChangeText={cambiar('apellidos')} error={errores.apellidos} />
        <Campo etiqueta="Número de cédula *" value={datos.cedula} onChangeText={cambiar('cedula')} error={errores.cedula}
          keyboardType="number-pad" maxLength={10} ayuda="Solo números, sin puntos" />
        <Campo etiqueta="Fecha de nacimiento *" value={datos.fecha} onChangeText={cambiar('fecha')} error={errores.fecha}
          placeholder="DD/MM/AAAA" />
        <Campo etiqueta="Correo electrónico *" value={datos.correo} onChangeText={cambiar('correo')} error={errores.correo}
          keyboardType="email-address" autoCapitalize="none" />
        <Campo etiqueta="Contraseña *" value={datos.contrasena} onChangeText={cambiar('contrasena')} error={errores.contrasena}
          secureTextEntry ayuda="Mínimo 8 caracteres" />
        <Pressable style={s.casilla} onPress={() => setAcepta(!acepta)}
          accessibilityRole="checkbox" accessibilityState={{ checked: acepta }}>
          <View style={[s.cuadro, acepta && s.cuadroMarcado, errores.acepta && !acepta && { borderColor: colores.naranja, borderWidth: 2.5 }]}>
            {acepta ? <Text style={s.chulo}>✓</Text> : null}
          </View>
          <Text style={[estilos.texto, { flex: 1 }]}>Acepto la política de tratamiento de datos (Ley 1581 de 2012) *</Text>
        </Pressable>
        {errores.acepta && !acepta ? <Text style={s.error}>⚠ {errores.acepta}</Text> : null}
      </ScrollView>
      <View style={estilos.zonaBotonFija}>
        <Boton texto="Crear cuenta" onPress={crear} />
      </View>
    </View>
  );
}

const s = StyleSheet.create({
  alerta: { borderWidth: 2, borderColor: colores.naranja, borderLeftWidth: 8, borderRadius: 6, padding: 10, marginBottom: 12 },
  casilla: { flexDirection: 'row', alignItems: 'center', minHeight: 44 },
  cuadro: {
    width: 24, height: 24, borderWidth: 1.5, borderColor: colores.carbon, borderRadius: 4,
    marginRight: 10, alignItems: 'center', justifyContent: 'center',
  },
  cuadroMarcado: { backgroundColor: colores.naranja },
  chulo: { fontWeight: '700', color: colores.carbon },
  error: { fontSize: 13, fontWeight: '600', color: colores.carbon, marginTop: 4 },
});
