# 002 — Likes

## Problema

Implementar una función que recibe un array de nombres y retorna el texto de "likes" correspondiente.

```ts
likes([])                                // "no one likes this"
likes(["Peter"])                         // "Peter likes this"
likes(["Jacob", "Alex"])                 // "Jacob and Alex like this"
likes(["Max", "John", "Mark"])           // "Max, John and Mark like this"
likes(["Alex", "Jacob", "Mark", "Max"]) // "Alex, Jacob and 2 others like this"
```

## Conceptos usados

- **Dispatch table** — mapear un valor discreto a un comportamiento
- **Nullish coalescing (`??`)** — fallback cuando la clave no existe en la tabla
- **Inmutabilidad** — no mutar el array de entrada

## Solución inicial

```ts
export const likes = (a: string[]): string => {
  const isArray = Array.isArray(a)
  if(a.length === 0 || !isArray) return `no one likes this`;
  if(a.length === 1) return `${a[0]} likes this`
  if(a.length === 2) return `${a[0]} and ${a[1]} like this`
  if(a.length === 3) return `${a[0]}, ${a[1]} and ${a[2]} like this`
  if(a.length >= 4){
    let rest = a.splice(2) // BUG: splice muta el array original, usar slice
    return `${a[0]}, ${a[1]} and ${rest.length} others like this`
  }
  return `no one likes this` // dead code: nunca se alcanza
}
```

### Problemas identificados

- `Array.isArray` es redundante — TypeScript ya garantiza el tipo en la firma.
- `a.splice(2)` muta el array del caller. `a.slice(2)` es la versión inmutable.
- El último `return` es código muerto.
- La cadena de `if` sobre `a.length` es una señal de que hay una estructura de datos mejor.

## Solución refactorizada

Ver [solution.ts](./solution.ts).

## Análisis

### ¿Por qué dispatch table?

La señal es múltiples `if` sobre el **mismo valor discreto** donde cada rama retorna un valor sin efectos secundarios. Eso es un mapeo de dato a dato — va en una estructura, no en condicionales.

**Pregunta para reconocerlo**: ¿estoy describiendo *lógica* o *datos*?

```
length 0 → "no one likes this"
length 1 → "X likes this"
length 2 → "X and Y like this"
length 3 → "X, Y and Z like this"
```

Eso es una tabla. Los casos especiales son finitos y conocidos; el resto (`>= 4`) es el fallback.

### `??` vs `||`

`||` activa el fallback si el valor es falsy (incluye `""`, `0`, `false`).
`??` solo activa el fallback si el valor es `null` o `undefined`.
Acá la tabla puede retornar funciones, nunca falsy, pero `??` es más intencional.
