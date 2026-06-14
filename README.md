# Reto 2 — Cotizador con Contrato y Pruebas

## Contexto

En el **Reto 1** construiste un gestor de cotizaciones en Node.js con reglas de descuento modulares (`descuentos.js`) y una CLI interactiva (`index.js`). La agencia quedó satisfecha con la dirección, pero el sistema aún no está listo para producción:

- El perfil del cliente está **hardcodeado** en el código.
- El motor de cálculo está **mezclado** con la interfaz de terminal.
- No hay **pruebas automatizadas** que validen los escenarios de negocio.
- La regla fiscal del IVA no está **formalizada** ni documentada.

Tu misión en este reto es evolucionar ese código hacia un **servicio con contrato claro**, sin tirar lo que ya funciona.

> **Importante:** Debes usar IA para resolver partes del reto, pero esta vez con **prompts granulares** (una función o un test por vez). Documenta todo en la bitácora de este README.

La bitácora del Reto 1 se conserva en [`BITACORA-RETO-1.md`](BITACORA-RETO-1.md).

---

## Objetivo

Entregar una **API REST** que calcule cotizaciones de pólizas aplicando las reglas de descuento existentes, con lógica fiscal corregida, tope de descuento y pruebas automatizadas.

---

## Requerimientos Funcionales

### 1. Regla fiscal oficial (nueva)

A partir de este reto, el cálculo **debe** seguir este orden:

```
precio_neto      = precio_base - total_descuentos
total_impuestos  = precio_neto × 0.16
precio_final     = precio_neto + total_impuestos
```

Documenta en tu bitácora **por qué** este orden difiere del Reto 1 y qué implica para el cliente.

### 2. Tope de descuento

Ningún cliente puede recibir más del **25% acumulado** de descuento sobre el precio base.

- Si la suma de reglas supera el 25%, aplica solo hasta el tope.
- El desglose debe indicar si se aplicó el tope (`topeAplicado: true`) y el monto recortado (`montoRecortado`).

**Orden de aplicación cuando hay tope:** respeta el orden del arreglo `reglasDeDescuento` en `descuentos.js`.

### 3. Perfil de cliente dinámico

La API debe recibir el perfil del cliente en el cuerpo de la petición, no hardcodeado:

```json
{
  "precioBase": 1000,
  "cliente": {
    "esNuevo": true,
    "pagoAnual": false,
    "esVerano": true,
    "aniosAntiguedad": 3
  }
}
```

### 4. Desglose enriquecido

La respuesta debe incluir:

- `precioBase`
- `descuentosAplicados`: array con `{ nombre, monto }` — solo reglas con monto > 0
- `totalDescuentos`
- `precioNeto`
- `totalImpuestos`
- `precioFinal`
- `topeAplicado` (boolean)
- `montoRecortado` (number, 0 si no hubo recorte)

### 5. Endpoint REST

| Método | Ruta | Descripción |
|--------|------|-------------|
| `POST` | `/cotizar` | Calcula la cotización con el JSON de entrada |
| `GET`  | `/salud`   | Responde `{ "status": "ok" }` para verificar que el servidor está activo |

**Errores esperados:**

| Caso | Código HTTP | Mensaje |
|------|-------------|---------|
| `precioBase` ausente, no numérico o ≤ 0 | `400` | Mensaje descriptivo |
| `cliente` ausente o no es objeto | `400` | Mensaje descriptivo |
| Cálculo exitoso | `200` | Desglose completo |

---

## Requerimientos Técnicos

### Estructura de carpetas obligatoria

```
reto-gestor-cotizaciones/
├── src/
│   ├── descuentos.js      ← Reglas de negocio (puedes migrar el actual)
│   ├── calculadora.js     ← Motor puro de cálculo (SIN readline ni Express)
│   └── servidor.js        ← API Express + validación de entrada
├── tests/
│   └── calculadora.test.js
├── .gitignore
├── package.json
└── README.md              ← Bitácora + instrucciones de ejecución
```

### Separación de responsabilidades

| Archivo | Responsabilidad | NO debe contener |
|---------|-----------------|------------------|
| `descuentos.js` | Definir reglas de descuento | Lógica HTTP, I/O de terminal |
| `calculadora.js` | Calcular cotización (función pura) | `readline`, Express |
| `servidor.js` | Recibir peticiones, validar, responder | Lógica de cada descuento individual |

### Git (obligatorio)

- Archivo `.gitignore` (mínimo: `node_modules/`)
- **Mínimo 4 commits** con mensajes descriptivos. Ejemplos:
  - `feat: extraer motor de cálculo a calculadora.js`
  - `feat: aplicar tope del 25% en descuentos`
  - `test: agregar casos de calculadora`
  - `feat: exponer endpoint POST /cotizar`
- Trabaja en una rama `feature/reto-2-api` y documenta en la bitácora cómo la creaste y fusionaste.

### Uso de IA (obligatorio)

En la sección **Bitácora** de este README documenta:

1. **Investigación independiente** — qué aprendiste sobre Express, tests en Node o Git con ramas.
2. **Historial de prompts** — mínimo 3 prompts **granulares**. Ejemplo válido:
   > *"Escribe una función pura `calcularCotizacion(precioBase, reglas, cliente, config)` que aplique descuentos sobre el precio base, limite el total al 25% y calcule IVA sobre el precio neto. Sin Express ni readline."*
3. **Autoevaluación** — responde con tus propias palabras (no copies la respuesta de la IA):
   - ¿Qué archivo tocarías para agregar un descuento nuevo?
   - ¿Qué archivo tocarías para cambiar la tasa de IVA al 8%?
   - ¿Cómo probarías un escenario sin levantar el servidor?

---

## Escenarios de Prueba (tu mentor los verificará)

Implementa tests automatizados para **todos** estos casos en `tests/calculadora.test.js`:

| # | Escenario | Entrada | Resultado esperado |
|---|-----------|---------|-------------------|
| 1 | Sin descuentos | base 1000, cliente sin flags activos | neto 1000, IVA 160, final **1160** |
| 2 | Cliente nuevo | base 500, `esNuevo: true` | descuento 25, neto 475, IVA 76, final **551** |
| 3 | Tope 25% | base 1000, todos los flags true, `aniosAntiguedad: 10` | descuentos brutos 32% → tope 250, neto 750, IVA 120, final **870**, `topeAplicado: true` |
| 4 | Antigüedad límite | `aniosAntiguedad: 5` (exactamente 5) | **NO** aplica descuento del 15% |
| 5 | Precio inválido | base 0 o -100 | debe lanzar error o retornar resultado inválido (según tu diseño) |

Puedes usar el módulo nativo `node:test` de Node.js (no necesitas instalar nada extra) o Jest, según prefieras.

---

## Cómo ejecutar

```bash
# Instalar dependencias
npm install

# Correr tests
npm test

# Levantar servidor (puerto 3000 por defecto)
npm start
```

### Probar la API manualmente

```bash
curl -X POST http://localhost:3000/cotizar \
  -H "Content-Type: application/json" \
  -d '{
    "precioBase": 1000,
    "cliente": {
      "esNuevo": true,
      "pagoAnual": true,
      "esVerano": false,
      "aniosAntiguedad": 6
    }
  }'
```

Respuesta esperada (estructura, no valores exactos sin calcular):

```json
{
  "precioBase": 1000,
  "descuentosAplicados": [
    { "nombre": "Cliente Nuevo (5%)", "monto": 50 },
    { "nombre": "Pago Anual (10%)", "monto": 100 }
  ],
  "totalDescuentos": 150,
  "precioNeto": 850,
  "totalImpuestos": 136,
  "precioFinal": 986,
  "topeAplicado": false,
  "montoRecortado": 0
}
```

---

## Criterios de Evaluación

| Dimensión | 🟢 Acelerado | 🟡 En Desarrollo | 🔴 Riesgo Operativo |
|-----------|-------------|-----------------|---------------------|
| **Git** | ≥4 commits atómicos, `.gitignore`, rama documentada | Repo subido pero 1-2 commits o sin `.gitignore` | No sube repo o README vacío |
| **Prompts (IA)** | Prompts granulares, evidencia de correcciones a la IA | Un prompt largo para todo el proyecto | Código que no entiende / comentarios sin sentido |
| **Arquitectura** | 3 capas separadas, tests pasan, API responde 200/400 | Funciona pero calculadora acoplada a Express | IVA mal calculado o tests fallan en casos básicos |

---

## Ruta sugerida (no es obligatoria, pero ayuda)

1. Crear rama `feature/reto-2-api` y `.gitignore` → **commit 1**
2. Extraer `calcularCotizacion` a `src/calculadora.js` con la nueva regla fiscal → **commit 2**
3. Implementar tope del 25% y escribir los 5 tests → **commit 3**
4. Crear `src/servidor.js` con Express y los endpoints → **commit 4**
5. Completar bitácora en este README

### Prompts semilla (úsalos como guía, no los copies sin entender)

**Prompt A — Motor de cálculo:**
> Tengo un arreglo de reglas de descuento en `descuentos.js`. Necesito una función pura en `calculadora.js` que reciba precio base, reglas, datos del cliente y un objeto `config` con `tasaImpuesto: 0.16` y `topeDescuento: 0.25`. Debe retornar el desglose enriquecido. No uses Express ni readline.

**Prompt B — Tests:**
> Escribe tests con `node:test` para `calcularCotizacion` cubriendo: sin descuentos, cliente nuevo con base 500, tope del 25% con todos los flags activos, antigüedad exactamente 5 sin descuento del 15%, y precio base inválido.

**Prompt C — API:**
> Crea un servidor Express en `servidor.js` con `POST /cotizar` que valide el body, llame a `calcularCotizacion` y responda JSON. Errores de validación deben ser HTTP 400.

---

## Entregables

- [ ] Repositorio actualizado en GitHub (misma URL del Reto 1)
- [ ] Estructura de carpetas según especificación
- [ ] Tests pasando (`npm test`)
- [ ] API funcional (`npm start` + prueba con `curl`)
- [ ] README con bitácora completa (investigación, prompts, autoevaluación)
- [ ] Mínimo 4 commits descriptivos en rama `feature/reto-2-api`

---

## Referencia — Reto 1 (completado)

El Reto 1 dejó como base:

- `descuentos.js` — reglas modulares con `calcular(precio, datosCliente)`
- `index.js` — CLI con `readline` (puedes conservarlo o moverlo a `src/cli.js`; no es obligatorio para este reto)

Commit de referencia: `RETO 1 terminado: modular, interactivo y bitacora lista`

---

## Bitácora (completa esta sección al entregar)

### 1. Investigación Independiente

<!-- ¿Qué recursos usaste para Express, tests, ramas en Git? -->

### 2. Historial de Prompts

<!-- Mínimo 3 prompts granulares con tu análisis de cada respuesta -->

**Prompt 1:**

**Análisis:**

**Prompt 2:**

**Análisis:**

**Prompt 3:**

**Análisis:**

### 3. Autoevaluación de Arquitectura

**¿Qué archivo modificarías para agregar un descuento nuevo?**

**¿Qué archivo modificarías para cambiar el IVA al 8%?**

**¿Cómo probarías un escenario sin levantar el servidor?**
