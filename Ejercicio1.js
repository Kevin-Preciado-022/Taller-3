// Función principal para ejecutar el algoritmo con N estudiantes
function ejecutarAlgoritmo(n) {
  const inicio = performance.now();

  // Generar lista de estudiantes ficticios
  const estudiantes = Array.from({ length: n }, (_, i) => `Estudiante_${i + 1}`);

  // Lista de estudiantes con beneficio especial (simulamos que los primeros 3 tienen beneficio)
  const beneficios = new Set(["Estudiante_1", "Estudiante_2", "Estudiante_3"]);

  // Verificar quién tiene beneficio
  estudiantes.forEach(est => {
    if (beneficios.has(est)) {
      console.log(`✅ ${est} puede pasar sin hacer fila.`);
    }
  });

  // Calcular combinaciones únicas de 2 estudiantes
  const totalCombinaciones = estudiantes.length * (estudiantes.length - 1) / 2;
  console.log(`\nTotal de combinaciones posibles para mesas de dos: ${totalCombinaciones}`);

  const fin = performance.now();
  const tiempoTranscurrido = fin - inicio;
  console.log(`⏱️ Tiempo de ejecución con ${n} estudiantes: ${tiempoTranscurrido.toFixed(4)} ms\n`);
}

// Ejecutar el algoritmo con diferentes tamaños
[100, 1000, 10000,].forEach(n => ejecutarAlgoritmo(n));