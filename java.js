let pasos = 0; // Variable global para contar el número de comparaciones

function quickSort(arr, elegirPivote) { 
  if (arr.length <= 1) return arr; // Caso base: si el arreglo tiene 0 o 1 elementos, ya está ordenado

  const pivotIndex = elegirPivote(arr); // Se elige el índice del pivote según la estrategia
  const pivot = arr[pivotIndex];        // Se obtiene el valor del pivote

  const left = [];  // Arreglo auxiliar para elementos menores al pivote
  const right = []; // Arreglo auxiliar para elementos mayores o iguales al pivote

  for (let i = 0; i < arr.length; i++) {    // Recorremos todo el arreglo
    if (i === pivotIndex) continue;         // Saltamos el pivote (no se compara consigo mismo)
    pasos++;                                // Contamos una comparación
    if (arr[i] < pivot) {                   // Si el elemento es menor al pivote
      left.push(arr[i]);                    // Se agrega al subarreglo izquierdo
    } else {                                
      right.push(arr[i]);                   // Si es mayor o igual, va al subarreglo derecho
    }
  }

  // Se hace recursión para ordenar los subarreglos y se combinan con el pivote
  return [...quickSort(left, elegirPivote), pivot, ...quickSort(right, elegirPivote)];
}

// ==== Funciones de pivote ==== //
function pivoteInicio(arr) { return 0; }                         // Primer elemento como pivote
function pivoteFinal(arr) { return arr.length - 1; }             // Último elemento como pivote
function pivoteMedio(arr) { return Math.floor(arr.length / 2); } // Elemento del medio como pivote
function pivoteAleatorio(arr) { return Math.floor(Math.random() * arr.length); } // Pivote aleatorio

// ==== Arreglos de prueba ==== //
const ordenado = [1, 2, 3, 4, 5, 6, 7, 8, 9];     // Arreglo ordenado ascendente
const invertido = [9, 8, 7, 6, 5, 4, 3, 2, 1];    // Arreglo en orden descendente
const aleatorio = [4, 9, 1, 7, 2, 5, 8, 3, 6];    // Arreglo en orden aleatorio

// ==== Pruebas con todas las combinaciones ==== //
console.log("== RESULTADOS ==");

// Ordenado - Inicio
pasos = 0; // Reinicia contador
const resultado1 = quickSort([...ordenado], pivoteInicio); // Se ordena usando pivote inicial
console.log(`Ordenado - Inicio: ${pasos} comparaciones`);  // Muestra las comparaciones

// Ordenado - Final
pasos = 0;
const resultado2 = quickSort([...ordenado], pivoteFinal);
console.log(`Ordenado - Final: ${pasos} comparaciones`);

// Ordenado - Medio
pasos = 0;
const resultado3 = quickSort([...ordenado], pivoteMedio);
console.log(`Ordenado - Medio: ${pasos} comparaciones`);

// Ordenado - Aleatorio
pasos = 0;
const resultado4 = quickSort([...ordenado], pivoteAleatorio);
console.log(`Ordenado - Aleatorio: ${pasos} comparaciones`);

// Invertido - Inicio
pasos = 0;
const resultado5 = quickSort([...invertido], pivoteInicio);
console.log(`Invertido - Inicio: ${pasos} comparaciones`);

// Invertido - Final
pasos = 0;
const resultado6 = quickSort([...invertido], pivoteFinal);
console.log(`Invertido - Final: ${pasos} comparaciones`);

// Invertido - Medio
pasos = 0;
const resultado7 = quickSort([...invertido], pivoteMedio);
console.log(`Invertido - Medio: ${pasos} comparaciones`);

// Invertido - Aleatorio
pasos = 0;
const resultado8 = quickSort([...invertido], pivoteAleatorio);
console.log(`Invertido - Aleatorio: ${pasos} comparaciones`);

// Aleatorio - Inicio
pasos = 0;
const resultado9 = quickSort([...aleatorio], pivoteInicio);
console.log(`Aleatorio - Inicio: ${pasos} comparaciones`);

// Aleatorio - Final
pasos = 0;
const resultado10 = quickSort([...aleatorio], pivoteFinal);
console.log(`Aleatorio - Final: ${pasos} comparaciones`);

// Aleatorio - Medio
pasos = 0;
const resultado11 = quickSort([...aleatorio], pivoteMedio);
console.log(`Aleatorio - Medio: ${pasos} comparaciones`);

// Aleatorio - Aleatorio
pasos = 0;
const resultado12 = quickSort([...aleatorio], pivoteAleatorio);
console.log(`Aleatorio - Aleatorio: ${pasos} comparaciones`);
