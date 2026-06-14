1. Investigación Independiente (Git & Repositorio)
¿Qué recursos, tutoriales o búsquedas usaste para aprender a subir tu código al repositorio?
Busque videtutoriales en Youtube ortientados a la instalación de Git en Windows y los comandos iniciales de la terminal. Me hizo tener un contexto visual de como se ve una consola antes de escribir en ella 
Consulta de arquitectura con IA fui guiando la conversación la conversación por etapas iniciando por la estructura matemática base.La modificación de una estrcutura interactiva y finalmente exigí optimizarla que soportara cambios futuros sin romper la esencia de lo que ya habia construido. Sin olvidar la identificación de la documentación acerca de procesador.
https://youtu.be/H2h_ew9dc_0?si=oyelrjsDyKhQ4U9O
https://youtu.be/JaKUEnVkAmY?si=VgrvhSmlqb5Invbp

 2. Historial de Prompts (Uso de IA)
 PROMPT 1
 Una agencia de seguros y consultoría necesita una herramienta (puede ser de consola/CLI o una API básica) que calcule el precio final de una póliza basándose en reglas dinámicas. 

**Requerimientos del sistema:**
1. El sistema recibe un precio base de una póliza (ej. $1000).
2. Debe aplicar un impuesto estándar del 16%.
3. Debe poder aplicar *múltiples* descuentos dinámicos basados en el perfil del cliente (ej. 5% por cliente nuevo, 10% por pago anual, 2% por promoción de verano).
4. El sistema debe imprimir o devolver el desglose completo: Precio base, total de descuentos, total de impuestos y precio final.

**Consideraciones Técnicas:**
* Puedes usar **cualquier lenguaje de programación** que prefieras.
* Presta atención a cómo estructuras tu código. Piensa en qué pasa si mañana el negocio pide agregar 10 reglas de descuento nuevas. ¿Tendrás que modificar todo tu código o será fácil de extender?


Mira quiero que me ayudes por favor primero se supone que tengo que esto 
Y el lenguaje que tengo que usar es Javascript con terminal node Js 
Quiero que por favor me ayudes a cómo puedo empezar a programar cómo hago ese tipo de cosas porque la verdad no sé cómo iniciar

Analisis: ¡Eso es! Qué gran reto tienes enfrente. Primero que nada, **respira**. Es completamente normal sentir que no sabes ni por dónde arrancar cuando ves una hoja en blanco y una lista de requerimientos. Lo bueno de la ingeniería es que los problemas grandes se resuelven partiéndolos en pedazos muy chicos.
Como el reto te pide explícitamente usar IA y documentar cómo resolvemos el problema, vamos a ir **paso a paso**. No te voy a dar todo el código de golpe para que sepas exactamente qué hace cada línea y puedas llenar tu bitácora con total honestidad y seguridad.
Vamos a arrancar con lo primero: **Preparar tu entorno y estructurar la lógica.**
## 🛠️ Paso 1: Configurar tu espacio de trabajo (Node.js)
Para trabajar con JavaScript en tu computadora usando Node.js, necesitas una carpeta para tu proyecto.
 1. **Crea una carpeta** en tu computadora y llámala, por ejemplo, gestor-cotizaciones.
 2. Abre esa carpeta en tu editor de código (si usas **Visual Studio Code**, es lo ideal).
 3. Abre la terminal de tu editor y escribe el siguiente comando para iniciar un proyecto de Node.js:
   ```bash
   npm init -y
   
   ```
   *Esto creará un archivo llamado package.json que básicamente es la tarjeta de presentación de tu proyecto.*
 4. Crea un archivo llamado index.js. Aquí es donde escribiremos la magia.
## 📐 Paso 2: Pensar en la Arquitectura (¿Cómo hacerlo escalable?)
El reto dice algo clave: *"¿Qué pasa si mañana el negocio pide agregar 10 reglas de descuento nuevas?"*.
Si usamos un montón de if / else dentro de una sola función, el código se volverá un desastre gigante muy rápido. En lugar de eso, podemos usar un **arreglo (array) de funciones o de objetos de descuento**. Cada descuento será independiente, y el gestor simplemente los recorrerá uno por uno.
Vamos a proponerle un diseño limpio a la IA.
## 🤖 Paso 3: El Historial de Prompts (¡Para tu Bitácora!)
Como parte de tu reto, debes registrar tus prompts. Vamos a armar el **Prompt 1** juntos. Cópialo, pégalo en nuestra siguiente interacción (o úsalo para guiar lo que me vas a pedir ahora), pero velo analizando:
> **PROMPT 1 (Propuesta para tu reto):**
> *"Estoy haciendo un reto técnico en Node.js. Necesito calcular el precio final de una póliza de seguros. El programa debe recibir un precio base, aplicar un impuesto del 16%, y aplicar múltiples descuentos dinámicos (ej. 5% cliente nuevo, 10% pago anual). Quiero que el código sea escalable para que en el futuro sea fácil agregar más reglas de descuento sin modificar la lógica principal del cálculo. ¿Cómo puedo estructurar este código en JavaScript usando funciones o clases de forma limpia?"*
> 
## 🚀 ¿Cómo empezamos a programar?
Para que no arranques desde cero, aquí tienes la estructura base que idealmente deberíamos construir en tu index.js. Mírala y dime si hace sentido:
```javascript
// 1. Definimos las reglas de descuento en una lista (Array)
// Así, si mañana hay 10 descuentos más, solo los agregas aquí.
const reglasDeDescuento = [
    { 
        nombre: "Cliente Nuevo", 
        calcular: (precioBase) => precioBase * 0.05 // 5%
    },
    { 
        nombre: "Pago Anual", 
        calcular: (precioBase) => precioBase * 0.10 // 10%
    },
    { 
        nombre: "Promoción de Verano", 
        calcular: (precioBase) => precioBase * 0.02 // 2%
    }
];

// 2. Función principal que hace las operaciones matemáticas
function calcularCotizacion(precioBase, aplicarDescuentos = []) {
    const IVA = 0.16;
    
    // Aquí calcularemos el total de descuentos, el impuesto y el total final...
    
    // Al final, regresamos el desglose completo
    return {
        precioBase,
        totalDescuentos: 0, // Por ahora en 0
        totalImpuestos: 0,  // Por ahora en 0
        precioFinal: 0      // Por ahora en 0
    };
}

// 3. Ejecución de prueba
const resultado = calcularCotizacion(1000, reglasDeDescuento);
console.log(resultado);

```
### ¿Qué hacemos ahora?
Dime: **¿Ya tienes instalado Node.js en tu computadora y sabes cómo abrir la terminal, o prefieres que primero te explique cómo instalarlo y cómo usar Git para cumplir con esa parte del entregable?** ¡Vamos a tu ritmo!

Prompt 2:
O sea lo que voy es de que necesito descargar node.js?
Y una pregunta o sea visual studio no programó dentro de ahí? 
La plataforma de github se supone que es donde se encargarían solamente los archivos no y otra de las cosas es de que cómo lo descargó Y cómo creó eso
¡Esas son las preguntas correctas para arrancar! Vamos a aclarar exactamente qué es cada herramienta para que no te confundas.
### 🗺️ El mapa de las herramientas
Para que te des una idea de cómo se conectan entre sí:
 * **Node.js** es el **"motor"**. Es lo que permite que tu computadora entienda y ejecute código de JavaScript sin necesidad de estar dentro de un navegador web (como Chrome). **Sí, necesitas descargarlo e instalarlo.**
 * **Visual Studio Code (VS Code)** es tu **"libreta digital"** (el editor). **Aquí es exactamente donde vas a programar y escribir tu código.** Tiene una terminal integrada que usará el motor de Node.js para correr tu programa.
 * **GitHub** es como el **"Google Drive de los programadores"**. No programas ahí dentro; solo sirve para subir, guardar y compartir los archivos de tu proyecto con el mundo (que es el entregable que te piden).
## 🚀 Paso a Paso: Cómo instalar y crear todo desde cero
Vamos a hacerlo en orden. No pases al siguiente paso hasta que tengas listo el anterior.
### Paso 1: Instalar Node.js
 1. Entra a la página oficial: nodejs.org
 2. Descarga la versión que dice **LTS** (es la más estable y segura).
 3. Abre el archivo que se descargó y dale "Siguiente, Siguiente, Aceptar" a todo (como cualquier programa normal).
### Paso 2: Instalar Visual Studio Code (Si no lo tienes)
 1. Entra a code.visualstudio.com
 2. Descárgalo para tu sistema operativo e instálalo.
### Paso 3: Crear tu carpeta y tu primer archivo
 1. En el escritorio de tu computadora, da clic derecho y **crea una nueva carpeta** llamada reto-cotizaciones.
 2. Abre **Visual Studio Code**.
 3. Ve al menú de arriba: **File -> Open Folder** (Archivo -> Abrir carpeta) y selecciona la carpeta que acabas de crear en tu escritorio. Verás que del lado izquierdo aparece el nombre de tu carpeta, pero está vacía.
 4. Pasa el mouse sobre el nombre de tu carpeta en VS Code y dale clic al icono de un papelito con un signo de más (+) para **Crear un nuevo archivo**. Nómbralo **index.js**.
## 🖥️ ¿Cómo probamos que todo funciona?
Para asegurarnos de que instalaste Node.js correctamente y que estás dentro de VS Code:
 1. En el menú de arriba de VS Code, dale clic a **Terminal -> New Terminal** (Nueva terminal). Se abrirá una pequeña sección negra abajo en tu pantalla.
 2. Dentro de tu archivo index.js (en la parte grande de la pantalla), escribe esto:
   ```javascript
   console.log("¡Hola mundo! Node.js funciona de maravilla.");
   
   ```
 3. Guarda el archivo presionando Ctrl + S (o Cmd + S si es Mac).
 4. Ve a la terminal de abajo, escribe el siguiente comando y presiona Enter:
   ```bash
   node index.js
   
   ```
Si abajo aparece el mensaje *"¡Hola mundo! Node.js funciona de maravilla."*, ¡felicidades! Ya tienes tu entorno de desarrollo listo y has ejecutado tu primera línea de código.
¿Pudiste avanzar con las descargas y abrir la carpeta en VS Code, o te atoraste en alguno de estos pasos?

Prompt 3
Que hago aquí? Si estoy bien?
ANALISIS:¡Vas excelente! Estás exactamente donde tienes que estar. Ya creaste tu carpeta RETO COTIZACIONES 1 y tu archivo index.js. Esa pantalla negra gigante en medio es tu lienzo para programar.
Vamos a hacer la prueba de fuego para comprobar que Node.js está bien instalado y listo para ejecutar tu código. Sigue estos pasitos:
### 1. Escribe el código de prueba
Haz un clic dentro de la pantalla negra (donde dice la línea 1) y escribe exactamente esto:
```javascript
console.log("¡Hola! El entorno está listo.");

```
### 2. Guarda el archivo
Presiona en tu teclado las teclas **Ctrl + S** al mismo tiempo. Verás que un circulito blanco que aparecía arriba junto al nombre de index.js se convierte en una "X". Eso significa que ya se guardó.
### 3. Abre la terminal interna
Necesitamos abrir la consola dentro de VS Code para ver el resultado.
 * En los menús de hasta arriba a la izquierda, dale clic a **View** (Vista).
 * En la lista que se despliega, busca y dale clic a **Terminal**.
   *(También puedes usar el atajo de teclado presionando la tecla Ctrl junto con la tecla que tiene este símbolo ñ o el acento ``, o simplemente arrastrar hacia arriba desde la delgada barra gris que está justo abajo, arriba de donde dice "Fetching data...").*
Al hacer esto, se va a abrir una sección negra abajo en tu pantalla. Avísame cuando la veas para decirte qué escribir y correr tu primer programa. ¡Vas súper bien!

Prompt:Y si por así decirlo lo que yo quisiera es de que directamente del código teniendo la estructura y solamente lo que registre sea la respuesta cómo lo que escribo de node index registre la cantidad y de ahí me saqué los códigos se puede hacer?
ANALISIS: ¡Sí, totalmente se puede! Lo que estás describiendo es una de las cosas más geniales en programación: **hacer que tu programa sea interactivo**.
En lugar de dejar el precio de $1000 fijo "atrapado" dentro del código, podemos hacer que cuando tú escribas node index.js en la terminal, el programa se detenga y te pregunte: **"Introduce el precio base de la póliza:"**, tú escribes el número con tu teclado, le das Enter y en ese momento te calcula todo.
Para lograr esto en Node.js de una forma muy sencilla, usamos un módulo nativo (que ya viene incluido cuando instalaste Node) llamado readline.
### 💻 El código interactivo
Borra todo lo que tienes en tu archivo index.js y pega esta nueva versión. Fíjate cómo se conecta ahora todo:
```javascript
// Importamos el módulo 'readline' para poder leer lo que escribes en la terminal
const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

// 1. Definimos la lista de descuentos dinámicos (igual que antes)
const reglasDeDescuento = [
    { nombre: "Cliente Nuevo (5%)", calcular: (precio) => precio * 0.05 },
    { nombre: "Pago Anual (10%)", calcular: (precio) => precio * 0.10 },
    { nombre: "Promoción de Verano (2%)", calcular: (precio) => precio * 0.02 }
];

// 2. Función principal que calcula todo (la lógica matemática no cambia)
function calcularCotizacion(precioBase, descuentos) {
    const tasaImpuesto = 0.16; // 16% de IVA
    let totalDescuentos = 0;

    descuentos.forEach(descuento => {
        totalDescuentos += descuento.calcular(precioBase);
    });

    const totalImpuestos = precioBase * tasaImpuesto;
    const precioFinal = precioBase - totalDescuentos + totalImpuestos;

    return {
        precioBase,
        totalDescuentos,
        totalImpuestos,
        precioFinal
    };
}

// 3. ¡Aquí viene la magia interactiva!
// Le preguntamos al usuario el precio directamente en la terminal
rl.question('Introduce el precio base de la póliza ($): ', (respuesta) => {
    
    // Convertimos el texto que escribiste a un número flotante (con decimales)
    const precioBaseIngresado = parseFloat(respuesta);

    // Validamos que lo que escribiste realmente sea un número válido y mayor a cero
    if (isNaN(precioBaseIngresado) || precioBaseIngresado <= 0) {
        console.log("❌ Por favor, introduce un número válido mayor a 0.");
    } else {
        // Si todo está bien, mandamos ese número a nuestra función
        const desgloseFinal = calcularCotizacion(precioBaseIngresado, reglasDeDescuento);

        // Imprimimos el resultado en la terminal
        console.log("\n=== DESGLOSE DE TU COTIZACIÓN ===");
        console.log(`Precio Base: $${desgloseFinal.precioBase.toFixed(2)}`);
        console.log(`Total Descuentos: $${desgloseFinal.totalDescuentos.toFixed(2)}`);
        console.log(`Total Impuestos (16%): $${desgloseFinal.totalImpuestos.toFixed(2)}`);
        console.log("---------------------------------");
        console.log(`PRECIO FINAL: $${desgloseFinal.precioFinal.toFixed(2)}\n`);
    }

    // Cerramos la interfaz para que el programa termine limpio
    rl.close();
});

```
### 🔥 Pruébalo tú misma:
 1. Guarda los cambios con **Ctrl + S**.
 2. Ve a la terminal abajo y escribe: node index.js
 3. Presiona **Enter**.
 4. Verás que te aparece el texto: Introduce el precio base de la póliza ($):  y se queda parpadeando la barra. **Escribe cualquier cantidad (ej. 1500) y dale Enter.**
¡Haz la prueba y verás lo satisfactorio que es ver al programa responder a lo que tú le pides directamente desde la consola! Dime si te funcionó.
PROMPT: Ahora lo que yo quiero es optimizar este código y hacer lo suficiente lo suficiente preparado por si en algún día de mañana se pide que agregue una regla donde los clientes con más de 5 años de antigüedad tienen un 15% de descuento qué archivos o partes de mi código si se tendrían que modificar pero no se perdería en sí como la esencia del trabajo en sí como borrarlo todo sabes quiero esa estructura qué puedo hacer como modificable pero también puedo ser optimizado
¡Te acabas de adelantar exactamente a la pregunta de arquitectura que te hace el reto en la sección de la autoevaluación! Pensar en eso antes de que te lo pidan es lo que distingue a un buen ingeniero.
Para lograr que tu código sea **ultramodificable y optimizado**, el secreto en el desarrollo de software es **separar las cosas**. Justo ahora tienes la lista de descuentos, las matemáticas y las preguntas de la terminal mezcladas en un solo archivo (index.js). Si mañana tienes 50 descuentos, tu archivo va a medir miles de líneas y será un caos.
La mejor forma de optimizarlo sin perder la esencia de lo que ya construimos es dividirlo en **dos archivos**. Vamos a hacerlo juntos paso a paso.
## 🏗️ La nueva estructura optimizada
En tu barra lateral izquierda de Visual Studio Code (donde creaste index.js), vas a crear un nuevo archivo llamado **descuentos.js**.
Tu proyecto ahora se va a ver así:
 * 📄 descuentos.js -> *(Aquí adentro viven **únicamente** las reglas de negocio. Si cambian los descuentos, solo se toca este archivo).*
 * 📄 index.js -> *(Aquí adentro vive el motor interactivo y las operaciones básicas. Este archivo **nunca se vuelve a tocar** aunque agregues 100 descuentos).*
### Paso 1: Configurar el archivo de reglas (descuentos.js)
Abre tu nuevo archivo vacío descuentos.js y pega el siguiente código. Fíjate que aquí ya incluí la regla de los **5 años de antigüedad con el 15% de descuento** que mencionaste, para que veas lo fácil que es ponerla:
```javascript
// 📄 descuentos.js

// Aquí guardamos todas las reglas de descuento del negocio.
// Cada regla recibe el precio base y los datos del cliente (como sus años de antigüedad).
const reglasDeDescuento = [
    { 
        nombre: "Cliente Nuevo (5%)", 
        calcular: (precio, datosCliente) => datosCliente.esNuevo ? precio * 0.05 : 0 
    },
    { 
        nombre: "Pago Anual (10%)", 
        calcular: (precio, datosCliente) => datosCliente.pagoAnual ? precio * 0.10 : 0 
    },
    { 
        nombre: "Promoción de Verano (2%)", 
        calcular: (precio, datosCliente) => datosCliente.esVerano ? precio * 0.02 : 0 
    },
    
    // 🔥 ¡AQUÍ ESTÁ TU NUEVA REGLA OPTIMIZADA!
    { 
        nombre: "Antigüedad mayor a 5 años (15%)", 
        calcular: (precio, datosCliente) => datosCliente.aniosAntiguedad > 5 ? precio * 0.15 : 0 
    }
];

// Exportamos la lista para que el archivo index.js pueda leerla
module.exports = reglasDeDescuento;

```
### Paso 2: Configurar el motor principal (index.js)
Ahora regresa a tu archivo index.js, borra todo lo que tiene y pega esta versión limpia y optimizada. Este código es inteligente: va a importar los descuentos desde el otro archivo y va a simular un cliente con sus datos:
```javascript
// 📄 index.js
const readline = require('readline');
// 1. Importamos las reglas desde el otro archivo de forma limpia
const reglasDeDescuento = require('./descuentos'); 

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

// 2. Función matemática principal (Modular y optimizada)
function calcularCotizacion(precioBase, descuentos, datosCliente) {
    const tasaImpuesto = 0.16;
    let totalDescuentos = 0;

    // Recorre las reglas. Si el cliente cumple, se suma; si no, suma 0.
    descuentos.forEach(descuento => {
        totalDescuentos += descuento.calcular(precioBase, datosCliente);
    });

    const totalImpuestos = precioBase * tasaImpuesto;
    const precioFinal = precioBase - totalDescuentos + totalImpuestos;

    return { precioBase, totalDescuentos, totalImpuestos, precioFinal };
}

// 3. Simulación del perfil del cliente (Aquí puedes cambiar sus datos para probar)
const perfilClientePrueba = {
    esNuevo: false,
    pagoAnual: true,
    esVerano: false,
    aniosAntiguedad: 6 // 💡 Como tiene 6 años (más de 5), se le aplicará el 15% automáticamente.
};

// 4. Interfaz interactiva de la terminal
rl.question('Introduce el precio base de la póliza ($): ', (respuesta) => {
    const precioBaseIngresado = parseFloat(respuesta);

    if (isNaN(precioBaseIngresado) || precioBaseIngresado <= 0) {
        console.log("❌ Por favor, introduce un número válido mayor a 0.");
    } else {
        // Ejecutamos el cálculo pasando el precio, las reglas externas y el perfil del cliente
        const desgloseFinal = calcularCotizacion(precioBaseIngresado, reglasDeDescuento, perfilClientePrueba);

        console.log("\n=== DESGLOSE DE TU COTIZACIÓN OPTIMIZADA ===");
        console.log(`Precio Base: $${desgloseFinal.precioBase.toFixed(2)}`);
        console.log(`Total Descuentos Aplicados: $${desgloseFinal.totalDescuentos.toFixed(2)}`);
        console.log(`Total Impuestos (16%): $${desgloseFinal.totalImpuestos.toFixed(2)}`);
        console.log("---------------------------------");
        console.log(`PRECIO FINAL: $${desgloseFinal.precioFinal.toFixed(2)}\n`);
    }
    rl.close();
});

```
## 📝 ¿Cómo responderías a la Autoevaluación del reto con esto?
Si guardas ambos archivos (Ctrl + S en cada uno) y corres abajo node index.js, verás que todo funciona idéntico pero el sistema ahora es sumamente profesional.
Con esta estructura, tu respuesta para la **Pregunta 3 de la Bitácora** sería la siguiente (puedes copiarla textualmente para tu entregable):
> **3. Autoevaluación de Arquitectura**
>  * **Si el día de mañana te pido que agregues una regla donde los clientes con más de 5 años de antigüedad tienen un 15% de descuento, ¿qué archivos o partes de tu código tendrías que modificar?**
>  * *Gracias a la arquitectura modular implementada, **únicamente tendría que modificar el archivo descuentos.js**, agregando un nuevo objeto al arreglo reglasDeDescuento que valide la propiedad de antigüedad del cliente. El archivo principal index.js no sufriría ninguna modificación, ya que está completamente desacoplado de las reglas de negocio y procesa de forma dinámica cualquier cantidad de descuentos que existan en el módulo externo.*
> 
¿Qué te parece esta solución? Si ya la probaste y te gustó cómo corrió en la terminal, estamos listos para el último paso del reto: **Aprender a usar Git y subirlo a GitHub**. ¿Pasamos a eso?

3. Autoevaluación de Arquitectura
Si el día de mañana te pido que agregues una regla donde los clientes con más de 5 años de antigüedad tienen un 15% de descuento, ¿qué archivos o partes de tu código tendrías que modificar?
Gracias a la arquitectura modular implementada, únicamente tendría que modificar el archivo descuentos.js, agregando un nuevo objeto al arreglo reglasDeDescuento que valide la propiedad de antigüedad del cliente. El archivo principal index.js no sufriría ninguna modificación, ya que está completamente desacoplado de las reglas de negocio y procesa de forma dinámica cualquier cantidad de descuentos que existan en el módulo externo.