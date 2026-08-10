---
number: 1
title: Conceptos básicos
description: Lorem ipsum dolor sit amet
---
## Motivación

Los fenómenos físicos y de ingeniería suelen representarse mediante modelos matemáticos. En muchos casos, estos modelos se reducen a **ecuaciones diferenciales**, cuya solución es una función que describe detalladamente el comportamiento de dicho fenómeno a lo largo del tiempo o el espacio. 

Resolver ecuaciones diferenciales analíticamente suele ser complejo o incluso imposible para la gran mayoría de los casos reales. Los **métodos numéricos** facilitan esta tarea al transformar el problema continuo en operaciones aritméticas discretas ideales para su procesamiento en computadoras.

---

## Conceptos Básicos

### Clasificación de las Ecuaciones Diferenciales (ED)

* **Ecuación Diferencial (ED):** Ecuación que establece una relación entre una o más variables independientes, una variable dependiente (función incógnita) y sus derivadas o diferenciales.
* **Ecuación Diferencial Ordinaria (EDO):** Aquella en la que existe una **única variable independiente**. Por lo tanto, todas las derivadas presentes son totales (por ejemplo, respecto al tiempo $t$ o a una coordenada espacial $x$).
* **Ecuación Diferencial Parcial (EDP):** Aquella en la que participan **dos o más variables independientes**. Como consecuencia, las derivadas de la función incógnita son necesariamente parciales.

### Atributos Clave de una ED

* **Orden:** Está determinado por la **derivada más alta** que aparece explícitamente en la ecuación.
* **Grado:** Es el exponente algebraico al que está elevada la derivada de mayor orden, siempre y cuando la ecuación esté expresada en forma polinómica respecto a la función dependiente y sus derivadas. Si la derivada de mayor orden se encuentra dentro de funciones trascendentes (como $\sin(y')$, $e^{y''}$), la ecuación no posee grado.

### La Solución de una ED
Es una función explícita o implícita que no contiene términos diferenciales ni integrales indeterminadas y que, al ser sustituida junto con sus derivadas en la ED, la verifica de forma idéntica.

> **Ejemplo:** Para la ED elemental $y'(x) - \sin(x) = 0$:
> $$
> \frac{\mathrm{d}y}{\mathrm{d}x} = \sin(x) \implies \int \mathrm{d}y = \int \sin(x) \mathrm{d}x
> $$
> 
> $$
> y(x) = -\cos(x) + C
> $$
> 
> Al no especificar un punto de partida, el parámetro libre $C$ genera una **familia de soluciones** (solución general).

### Linealidad y Homogeneidad

* **Ecuación Diferencial Lineal:** Una ED de orden $n$ es lineal si la variable dependiente $y$ y todas sus derivadas son de primer grado y no interactúan entre sí (no hay productos como $y \cdot y'$). Su forma matemática general es:
  $$
  a_n(x)y^{(n)} + a_{n-1}(x)y^{(n-1)} + \dots + a_1(x)y' + a_0(x)y = g(x)
  $$
* **Ecuación Diferencial Lineal Homogénea:** Es un caso particular de la forma lineal donde el término fuente o independiente es nulo, es decir, $g(x) = 0$. Su espacio de soluciones forma un espacio vectorial puro.

---

## Ejemplos de Clasificación de ED

A continuación se muestra la clasificación de diversos tipos de ecuaciones utilizando los conceptos anteriores:

1. **$y'(x) - \sin(x) = 0$**
   * **Tipo:** EDO
   * **Orden:** 1
   * **Grado:** 1
   * **Propiedades:** Lineal, No homogénea (el término independiente es $\sin(x)$).

2. **$\sin(x)y''(x) - y' = y^2$**
   * **Tipo:** EDO
   * **Orden:** 2
   * **Grado:** 1
   * **Propiedades:** No lineal (debido al término cuadrático $y^2$).

3. **$y'''(x) - \sin(x)y' = e^{x}y \implies y'''(x) - \sin(x)y' - e^{x}y = 0$**
   * **Tipo:** EDO
   * **Orden:** 3
   * **Grado:** 1
   * **Propiedades:** Lineal, Homogénea ($g(x)=0$).

4. **$\frac{\partial^2 u}{\partial x^2} + \frac{\partial^2 u}{\partial y^2} = f(x,y)$**
   * **Tipo:** EDP (Variables independientes $x$ e $y$)
   * **Orden:** 2
   * **Grado:** 1
   * **Propiedades:** Lineal, No homogénea.

---

## Método de la Serie de Taylor

El método de la serie de Taylor no es un algoritmo estrictamente numérico (discreto), sino un **método analítico de aproximación local**. Permite estimar la curva solución $y(x)$ de un problema de valor inicial (PVI) en la vecindad de un punto conocido $x_0$.



Si la solución es continua y suficientemente diferenciable cerca de la condición inicial, esta se puede aproximar mediante su polinomio de Taylor de grado $n$:

$$
y(x) = \sum_{i=0}^{n} \frac{y^{(i)}(x_0)}{i!}(x - x_0)^i
$$

Expandiendo los primeros términos:

$$
y(x) \approx y(x_0) + y'(x_0)(x - x_0) + \frac{y''(x_0)}{2!}(x - x_0)^2 + \dots + \frac{y^{(n)}(x_0)}{n!}(x - x_0)^n
$$

### Obtención de los Coeficientes
Las incógnitas del polinomio son los valores numéricos de las derivadas evaluadas en el punto inicial: $y(x_0), y'(x_0), y''(x_0), \dots, y^{(n)}(x_0)$. Estos coeficientes se calculan de manera recursiva utilizando los datos del problema:

1. El valor base $y(x_0)$ se toma directamente de la **condición inicial** provista por el PVI.
2. Para encontrar $y'(x_0)$, se despeja la derivada de la EDO original y se evalúa utilizando el punto inicial $(x_0, y(x_0))$.
3. Para obtener las derivadas de orden superior ($y'', y''', \dots$), se deriva analíticamente la ecuación diferencial de forma sucesiva respecto a $x$ y se evalúan los resultados usando los valores numéricos obtenidos en los pasos previos.