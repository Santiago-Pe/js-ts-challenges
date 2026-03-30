# 003 — Color Channels

## Problema

Dado un array de 3 subarrays con hex codes, cada subarray tiene exactamente 2 canales predominantes.
Retornar `"Major+Minor"` por subarray, separados por coma.

```ts
getColors([
  ['FFA07A', 'FA8072', '8DC4DE'],      // Red, Red, Blue  → "Red+Blue"
  ['7FFF00', 'ADFF2F', 'FF0000', ...], // Green x4, Red   → "Green+Red"
  ['ADD8E6', '6B8E23', '9ACD32', ...], // Blue, Green x4  → "Green+Blue"
])
// "Red+Blue,Green+Red,Green+Blue"
```

## Conceptos usados

- **Accumulator con `reduce`** — construir un mapa de frecuencias
- **Nullish coalescing (`??`)** — inicializar contadores sin falsy bugs
- **Pipeline de funciones** — cada función transforma y pasa al siguiente
- **`Object.entries` + `sort`** — rankear por valor sin estructuras extras

---

## Evolución: primera versión vs solución final

### El bug central de la primera versión

```ts
// PROBLEMA: Set elimina duplicados, perdiendo la información de frecuencia
function converRgbToColorName(arr) {
  return arr.map(r => {
    const repeat = getElementHigherFrecuency(r) // busca el más frecuente
    let a = new Set(r)                          // pero acá ya pierde las repeticiones
    let ai = [...a]
    if (!(repeat === ai[0])) {
      return ai.reverse()  // intenta ordenar, pero la lógica es frágil
    }
    return ai
  })
}
```

`Set` sirve para deduplicar. Si lo usás sobre `['Red', 'Red', 'Blue']`, obtenés `['Red', 'Blue']` — perdiste que Red aparece 2 veces. Después intentás reordenar comparando con el elemento más frecuente, pero ya no tenés esa información disponible de forma confiable.

**La raíz del problema**: se intentó resolver frecuencia y unicidad en el mismo paso usando la herramienta equivocada.

### Cómo lo resuelve la versión final

```
hex codes → canal dominante por código → mapa de frecuencias → sort por frecuencia → top 2
```

Cada paso tiene una responsabilidad:

| Función | Entrada | Salida | Responsabilidad |
|---------|---------|--------|-----------------|
| `getDominantChannel` | `"FF0000"` | `"Red"` | Parsear hex y detectar canal |
| `countFrequencies` | `["Red","Red","Blue"]` | `{Red:2, Blue:1}` | Contar ocurrencias |
| `getMajorMinor` | `["FF0000","8DC4DE",...]` | `"Red+Blue"` | Orquestar el pipeline |
| `getColors` | `string[][]` | `"Red+Blue,..."` | Mapear y unir |

### Otros problemas de la primera versión

**`getElementHigherFrecuency` es O(n²)**
```ts
arr.filter(v => v === a).length  // recorre el array entero por cada elemento
```
Para cada elemento del array, filtra todo el array. `countFrequencies` con `reduce` hace una sola pasada: O(n).

**Parseo con regex innecesariamente complejo**
```ts
let code = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(color)
```
Los inputs son hex puros sin `#`. `hex.match(/.{2}/g)` es suficiente y más legible.

---

## Patrón: accumulator con `reduce`

```ts
function countFrequencies(arr: string[]): Record<string, number> {
  return arr.reduce<Record<string, number>>((acc, val) => {
    acc[val] = (acc[val] ?? 0) + 1;
    return acc;
  }, {});
}
```

**Cuándo usar este patrón**: cuando necesitás transformar un array en un objeto agrupando o contando. La señal es "quiero saber cuántas veces aparece cada X".

`?? 0` en lugar de `|| 0`: si el valor pudiera ser `0` (un conteo válido), `|| 0` lo pisaría. `??` solo actúa sobre `null`/`undefined`.

---

## Patrón: rankear con `Object.entries` + `sort`

```ts
const [major, minor] = Object.entries(frequencies)
  .sort((a, b) => b[1] - a[1])
  .map(([color]) => color);
```

1. `Object.entries` convierte `{Red: 2, Blue: 1}` en `[["Red", 2], ["Blue", 1]]`
2. `sort((a, b) => b[1] - a[1])` ordena descendente por el valor (frecuencia)
3. `.map(([color]) => color)` destruye el par y queda solo el nombre
4. Destructuring directo en `[major, minor]`

La alternativa sería `Object.keys` + buscar el máximo manualmente — más código, misma lógica.
