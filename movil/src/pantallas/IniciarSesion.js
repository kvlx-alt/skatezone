// M06 - Iniciar sesión (RF02, RF11)
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text } from 'react-native';
import { Boton, Campo } from '../componentes/componentes';
import { colores, estilos } from '../tema/tema';

export default function IniciarSesion({ navigation }) {
  const [correo, setCorreo] = useState('laura.gomez@correo.com');
  const [contrasena, setContrasena] = useState('');
  const [errores, setErrores] = useState({});

  function ingresar() {
    const nuevos = {};
    if (!correo.includes('@')) nuevos.correo = 'Escribe un correo válido. Ej: usuario@correo.com';
    if (contrasena.length < 8) nuevos.contrasena = 'La contraseña tiene mínimo 8 caracteres.';
    setErrores(nuevos);
    if (Object.keys(nuevos).length === 0) navigation.replace('Principal');
  }

  return (
    <ScrollView style={estilos.pantalla} contentContainerStyle={estilos.contenido}>
      <Text style={s.logo}>SkateZone</Text>
      <Campo etiqueta="Correo electrónico *" value={correo} onChangeText={setCorreo} error={errores.correo}
        keyboardType="email-address" autoCapitalize="none" placeholder="usuario@correo.com" />
      <Campo etiqueta="Contraseña *" value={contrasena} onChangeText={setContrasena} error={errores.contrasena}
        secureTextEntry placeholder="Mínimo 8 caracteres" />
      <Boton texto="Ingresar" onPress={ingresar} />
      <Pressable style={s.enlace} accessibilityRole="link">
        <Text style={estilos.texto}>¿Olvidaste tu contraseña?</Text>
      </Pressable>
      <Pressable style={s.enlace} accessibilityRole="link" onPress={() => navigation.navigate('CrearCuenta')}>
        <Text style={[estilos.texto, { fontWeight: '700' }]}>¿No tienes cuenta? Regístrate</Text>
      </Pressable>
    </ScrollView>
  );
}

const s = StyleSheet.create({
  logo: { fontSize: 28, fontWeight: '700', color: colores.carbon, textAlign: 'center', marginVertical: 24 },
  enlace: { minHeight: 44, alignItems: 'center', justifyContent: 'center' },
});
