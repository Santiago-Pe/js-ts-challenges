# 001 — Even or Odd

## Problema

Crear una función u objeto invocable que:
- Llamado como función `evenOrOdd(2)` retorne `"Even"` o `"Odd"`.
- Accedido por índice `evenOrOdd[2]` retorne lo mismo.

```ts
evenOrOdd(2);  // 'Even'
evenOrOdd[2];  // 'Even'
evenOrOdd(7);  // 'Odd'
evenOrOdd[7];  // 'Odd'
```

## Conceptos usados

- **Proxy** — intercepta llamadas (`apply`) y accesos por propiedad (`get`)
- **Callable type** en TypeScript — `(n: number): string`
- **Index signature** en TypeScript — `[index: number]: string`

## Análisis

El reto exige que el mismo objeto sea **invocable** y **indexable**.

- Una función es invocable pero no tiene traps sobre sus propiedades numéricas.
- Un objeto es indexable pero no es invocable.

`Proxy` sobre una función resuelve ambos: la función base habilita la invocación, y los traps `apply` y `get` interceptan cada forma de acceso.

### ¿Por qué `Math.abs(n)`?

Para manejar números negativos. `-3 % 2` en JS retorna `-1`, no `1`, rompiendo la condición `=== 0`.

### Tipo `EvenOrOdd`

TypeScript no permite directamente combinar call signature e index signature en un mismo tipo aplicado a una función, por eso se necesita el cast `as unknown as EvenOrOdd` al pasarle `fn` al Proxy.
