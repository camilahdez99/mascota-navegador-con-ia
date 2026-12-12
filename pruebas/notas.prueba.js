// Pruebas de las reglas de funciones/notas.js.

prueba("una nota vacía o de puros espacios no se guarda", () => {
  const r = reglasDe("notas");
  igual(r.agregar([], "   ", 1000), []);
  igual(r.agregar(undefined, "", 1000), []);
});

prueba("agregar devuelve una lista nueva con la nota limpia al final", () => {
  const r = reglasDe("notas");
  const antes = [{ id: "1-0", texto: "vieja", fecha: 1 }];
  const despues = r.agregar(antes, "  comprar papitas  ", 5000);
  igual(despues.length, 2);
  igual(despues[1], { id: "5000-1", texto: "comprar papitas", fecha: 5000 });
  igual(antes.length, 1);
});

prueba("una nota larga se corta en 280 letras", () => {
  const r = reglasDe("notas");
  igual(r.limpiar("a".repeat(300)).length, 280);
});

prueba("quitar borra sólo la nota de ese id", () => {
  const r = reglasDe("notas");
  const lista = [{ id: "a" }, { id: "b" }, { id: "c" }];
  igual(r.quitar(lista, "b"), [{ id: "a" }, { id: "c" }]);
  igual(lista.length, 3);
});

prueba("el hace cuánto se lee como una persona", () => {
  const r = reglasDe("notas");
  const min = 60 * 1000;
  igual(r.haceCuanto(20 * 1000), "hace un momento");
  igual(r.haceCuanto(5 * min), "hace 5 min");
  igual(r.haceCuanto(2 * 60 * min), "hace 2 h");
  igual(r.haceCuanto(24 * 60 * min), "hace 1 día");
  igual(r.haceCuanto(3 * 24 * 60 * min), "hace 3 días");
});
