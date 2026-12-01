// Estado del carrito compartido entre pantallas (Context de React).
import { createContext, useContext, useState } from 'react';
import { productos } from './datos';

const CarritoContexto = createContext(null);

export function CarritoProveedor({ children }) {
  // Empieza con dos productos, como en el mockup M04
  const [items, setItems] = useState([
    { producto: productos[0], cantidad: 1 },
    { producto: productos[1], cantidad: 1 },
  ]);

  function agregar(producto) {
    setItems((actual) => {
      const existe = actual.find((i) => i.producto.id === producto.id);
      if (existe) return actual.map((i) => (i.producto.id === producto.id ? { ...i, cantidad: i.cantidad + 1 } : i));
      return [...actual, { producto, cantidad: 1 }];
    });
  }

  function cambiarCantidad(id, cambio) {
    setItems((actual) =>
      actual.map((i) => (i.producto.id === id ? { ...i, cantidad: Math.max(1, i.cantidad + cambio) } : i))
    );
  }

  function quitar(id) {
    setItems((actual) => actual.filter((i) => i.producto.id !== id));
  }

  const subtotal = items.reduce((suma, i) => suma + i.producto.precio * i.cantidad, 0);
  const unidades = items.reduce((suma, i) => suma + i.cantidad, 0);

  return (
    <CarritoContexto.Provider value={{ items, agregar, cambiarCantidad, quitar, subtotal, unidades, vaciar: () => setItems([]) }}>
      {children}
    </CarritoContexto.Provider>
  );
}

export function useCarrito() {
  return useContext(CarritoContexto);
}
