// Pruebas de las reglas de funciones/caras.js.
// Todo va dentro de cada prueba(...): así no choca con otros archivos.

prueba("advierte con 2 y 3 toques seguidos, se enoja al 4.º y luego vuelve a advertir", () => {
  const r = reglasDe("caras");
  igual(r.reaccionAlToque(1, false, false), null);
  igual(r.reaccionAlToque(1, true, false), { cara: "regano", frases: "distraccion" });
  igual(r.reaccionAlToque(2, false, false), { cara: "regano", frases: "advertencia" });
  igual(r.reaccionAlToque(3, false, false), { cara: "regano", frases: "advertencia" });
  igual(r.reaccionAlToque(4, false, false), { cara: "enojada", frases: "enojo" });
  igual(r.reaccionAlToque(1, false, true), { cara: "regano", frases: "advertencia" });
});

prueba("sólo cuentan los toques de los últimos 6 segundos", () => {
  const r = reglasDe("caras");
  igual(r.toquesRecientes([1000, 5000, 9000], 10000), [5000, 9000]);
  igual(r.toquesRecientes(undefined, 11000), []);
});

prueba("los pomodoros se cuentan por día y vuelven a cero al cambiar de día", () => {
  const r = reglasDe("caras");
  igual(r.sumarPomodoro(null, "2026-12-05"), { dia: "2026-12-05", n: 1 });
  igual(r.sumarPomodoro({ dia: "2026-12-05", n: 3 }, "2026-12-05"), { dia: "2026-12-05", n: 4 });
  igual(r.sumarPomodoro({ dia: "2026-12-04", n: 3 }, "2026-12-05"), { dia: "2026-12-05", n: 1 });
});

prueba("la pausa larga llega cada 4 pomodoros", () => {
  const r = reglasDe("caras");
  igual(r.esPausaLarga(3), false);
  igual(r.esPausaLarga(4), true);
  igual(r.esPausaLarga(8), true);
  igual(r.esPausaLarga(0), false);
});

prueba("de noche se ve cansada; de día come papita o suelta un dato", () => {
  const r = reglasDe("caras");
  igual(r.elegirOcio(22, () => 0.1).cara, "cansada");
  igual(r.elegirOcio(5, () => 0.9).cara, "cansada");
  igual(r.elegirOcio(15, () => 0.1), { cara: "come", categoria: "aburrida" });
  igual(r.elegirOcio(15, () => 0.9), { cara: "dato", categoria: "datoCurioso" });
});

prueba("el ocio respeta el botón de charla", () => {
  const r = reglasDe("caras");
  igual(r.esperaOcioMs("nunca", () => 0.5), null);
  igual(r.esperaOcioMs("normal", () => 0), 4 * 60 * 1000);
  igual(r.esperaOcioMs("poca", () => 1), 14 * 60 * 1000);
});
