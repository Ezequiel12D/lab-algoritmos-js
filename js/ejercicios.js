
function ejercicio1() {
    const meses = [
        "Enero", "Febrero", "Marzo", "Abril",
        "Mayo", "Junio", "Julio", "Agosto",
        "Septiembre", "Octubre", "Noviembre", "Diciembre"
    ];

    console.clear();
    console.log("=== EJERCICIO 1 ===");
    meses.forEach((mes, i) => console.log((i + 1) + ": " + mes));

    document.getElementById("resultado").innerText =
        "Los meses fueron mostrados en la consola.";
}


function ejercicio2() {
    const valores = [true, 5, false, "hola", "adios", 2];

    console.clear();
    console.log("=== EJERCICIO 2 ===");

    let texto1 = valores[3];
    let texto2 = valores[4];

    let mayorTexto = texto1.length > texto2.length ? texto1 : texto2;

    console.log("1) Texto mayor:", mayorTexto);

    let bool1 = valores[0];
    let bool2 = valores[2];

    let resultadoTrue = bool1 || bool2;
    let resultadoFalse = bool1 && bool2;

    console.log("2) Resultado TRUE usando booleanos:", resultadoTrue);
    console.log("2) Resultado FALSE usando booleanos:", resultadoFalse);

    let num1 = valores[1];
    let num2 = valores[5];

    console.log("3) Operaciones matemáticas:");
    console.log("   Suma:", num1 + num2);
    console.log("   Resta:", num1 - num2);
    console.log("   Multiplicación:", num1 * num2);
    console.log("   División:", num1 / num2);
    console.log("   Potencia:", num1 ** num2);

    document.getElementById("resultado").innerText =
        "Los resultados del ejercicio 2 fueron mostrados en la consola.";
}

function ejercicio3() {
    console.clear();
    console.log("=== EJERCICIO 3 ===");

    var numero1 = 5;
    var numero2 = 8;

    if (numero1 <= numero2) {
        console.log("numero1 no es mayor que numero2");
    }

    if (numero2 > 0) {
        console.log("numero2 es positivo");
    }

    if (numero1 < 0 || numero1 !== 0) {
        console.log("numero1 es negativo o distinto de cero");
    }

    if ((numero1 + 1) < numero2) {
        console.log("Incrementar en 1 unidad el valor de numero1 no lo hace mayor o igual que numero2");
    }

    document.getElementById("resultado").innerText =
        "Los mensajes del ejercicio 3 fueron mostrados en consola.";
}


function ejercicio4() {
    console.clear();
    console.log("=== EJERCICIO 4 ===");

    const letras = [
        'T', 'R', 'W', 'A', 'G', 'M', 'Y', 'F', 'P', 'D', 'X', 'B',
        'N', 'J', 'Z', 'S', 'Q', 'V', 'H', 'L', 'C', 'K', 'E'
    ];

    let dni = parseInt(prompt("Ingrese su número de DNI (solo números):"));

    if (isNaN(dni) || dni < 0 || dni > 99999999) {
        alert("El número proporcionado no es válido.");
        console.log("El número proporcionado no es válido.");
        document.getElementById("resultado").innerText =
            "ERROR: El número de DNI no es válido.";
        return;
    }

    let resto = dni % 23;
    let letraCorrecta = letras[resto];

    console.log("Número de DNI:", dni);
    console.log("Resto:", resto);
    console.log("Letra que corresponde:", letraCorrecta);

    let letraUsuario = prompt("Indique la letra de su DNI:").toUpperCase();

    if (letraUsuario === letraCorrecta) {
        console.log("CORRECTO: El número y la letra coinciden.");
        alert("La letra indicada es correcta.");
        document.getElementById("resultado").innerText =
            "La letra indicada es correcta.";
    } else {
        console.log("INCORRECTO: La letra indicada no coincide con la calculada.");
        alert("La letra indicada NO es correcta.");
        document.getElementById("resultado").innerText =
            "La letra indicada NO es correcta.";
    }
}


function ejercicio5() {
    console.clear();
    console.log("=== EJERCICIO 5 ===");

    let num = parseInt(prompt("Ingrese un número entero para calcular su factorial:"));

    if (isNaN(num) || num < 0) {
        alert("Debe ingresar un número entero mayor o igual a 0.");
        document.getElementById("resultado").innerText =
            "ERROR: Número inválido.";
        return;
    }

    let factorial = 1;

    for (let i = 1; i <= num; i++) {
        factorial *= i;
    }

    console.log(`El factorial de ${num} es: ${factorial}`);
    document.getElementById("resultado").innerText =
        `El factorial de ${num} es ${factorial}`;
}

function ejercicio6() {
    console.clear();
    console.log("=== EJERCICIO 6 ===");

    function parImpar(numero) {
        return (numero % 2 === 0)
            ? "El número es PAR"
            : "El número es IMPAR";
    }

    let num = parseInt(prompt("Ingrese un número entero:"));

    if (isNaN(num)) {
        alert("Debe ingresar un número válido.");
        document.getElementById("resultado").innerText =
            "ERROR: Entrada inválida.";
        return;
    }

    let resultado = parImpar(num);

    console.log(resultado);
    document.getElementById("resultado").innerText = resultado;
}

function ejercicio7() {
    console.clear();
    console.log("=== EJERCICIO 7 ===");

    let texto = prompt("Ingrese una cadena de texto:");

    if (!texto) {
        alert("Debe ingresar una cadena.");
        document.getElementById("resultado").innerText =
            "ERROR: No se ingresó texto.";
        return;
    }

    function analizarCadena(cadena) {
        if (cadena === cadena.toUpperCase()) {
            return "La cadena está formada solo por MAYÚSCULAS.";
        }
        if (cadena === cadena.toLowerCase()) {
            return "La cadena está formada solo por minúsculas.";
        }
        return "La cadena contiene una mezcla de mayúsculas y minúsculas.";
    }

    let resultado = analizarCadena(texto);

    console.log(resultado);
    document.getElementById("resultado").innerText = resultado;
}

function ejercicio8() {
    console.clear();
    console.log("=== EJERCICIO 8 ===");

    let texto = prompt("Ingrese una frase o palabra:");

    if (!texto) {
        alert("Debe ingresar texto.");
        document.getElementById("resultado").innerText =
            "ERROR: No se ingresó texto.";
        return;
    }

    function esPalindromo(cadena) {
        let limpia = cadena.toLowerCase().replace(/\s+/g, "");
        let invertida = limpia.split("").reverse().join("");

        return limpia === invertida;
    }

    let resultado = esPalindromo(texto)
        ? "La cadena ES un palíndromo."
        : "La cadena NO es un palíndromo.";

    console.log(resultado);
    document.getElementById("resultado").innerText = resultado;
}

function ejercicio9() {
    console.clear();
    console.log("=== EJERCICIO 9 ===");

    function Persona(nombre, edad, genero) {
        this.nombre = nombre;
        this.edad = edad;
        this.genero = genero;
    }

    Persona.prototype.obtDetalles = function () {
        console.log(`Nombre: ${this.nombre}, Edad: ${this.edad}, Género: ${this.genero}`);
    };

    function Estudiante(nombre, edad, genero, curso, grupo) {
        Persona.call(this, nombre, edad, genero);
        this.curso = curso;
        this.grupo = grupo;
    }

    Estudiante.prototype = Object.create(Persona.prototype);
    Estudiante.prototype.constructor = Estudiante;

    Estudiante.prototype.registrar = function () {
        console.log(`Estudiante registrado: ${this.nombre}, Curso: ${this.curso}, Grupo: ${this.grupo}`);
    };

    function Profesor(nombre, edad, genero, asignatura, nivel) {
        Persona.call(this, nombre, edad, genero);
        this.asignatura = asignatura;
        this.nivel = nivel;
    }

    Profesor.prototype = Object.create(Persona.prototype);
    Profesor.prototype.constructor = Profesor;

    Profesor.prototype.asignar = function () {
        console.log(`Profesor asignado: ${this.nombre}, Asignatura: ${this.asignatura}, Nivel: ${this.nivel}`);
    };

    let persona1 = new Persona("Juan", 30, "Masculino");
    let estudiante1 = new Estudiante("Ana", 20, "Femenino", "3ro", "A");
    let profesor1 = new Profesor("Carlos", 45, "Masculino", "Matemática", "Avanzado");

    console.log("Prueba Persona:");
    persona1.obtDetalles();

    console.log("\nPrueba Estudiante:");
    estudiante1.obtDetalles();
    estudiante1.registrar();

    console.log("\nPrueba Profesor:");
    profesor1.obtDetalles();
    profesor1.asignar();

    document.getElementById("resultado").innerText =
        "Los resultados del Ejercicio 9 están en la consola.";
}

function ejercicio10() {
    console.clear();
    console.log("=== EJERCICIO 10 ===");

    const repeticiones = 36000;

    let resultados = Array(13).fill(0);

    for (let i = 0; i < repeticiones; i++) {
        let dado1 = Math.floor(Math.random() * 6) + 1;
        let dado2 = Math.floor(Math.random() * 6) + 1;
        let suma = dado1 + dado2;

        resultados[suma]++;
    }

    console.log("Resultados (suma → apariciones):");
    for (let i = 2; i <= 12; i++) {
        console.log(`${i}: ${resultados[i]} veces`);
    }

    document.getElementById("resultado").innerText =
        "Simulación completa. Revisar resultados en la consola.";
}