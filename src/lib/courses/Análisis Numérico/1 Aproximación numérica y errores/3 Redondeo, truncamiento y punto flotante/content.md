---
number: 3
title: "Representación numérica, precisión y errores"
description: "Tipos de números, representación en punto flotante (IEEE 754), cifras significativas y redondeo."
hasVideo: true
videoLink: "https://www.youtube.com/embed/_a-s4vccC0w"
---
## Tipos de números y su naturaleza

### Clasificación de los números

En matemáticas, los números se clasifican en distintos conjuntos:

- **Naturales ($\mathbb{N}$):** sirven para contar $\{1, 2, 3, \dots\}$.

- **Enteros ($\mathbb{Z}$):** diferencia de naturales $\{\dots, -1, 0, 1, \dots\}$.

- **Racionales ($\mathbb{Q}$):** cociente de enteros $p/q$ ($q \neq 0$). Tienen una expresión decimal exacta o periódica.

- **Irracionales ($\mathbb{I}$):** no tienen una expresión decimal exacta ni periódica (ej. $\pi, e, \sqrt{2}$).

- **Reales ($\mathbb{R}$):** unión de los racionales e irracionales $\mathbb{R}=\mathbb{Q} \cup \mathbb{I}$.

![Clasificación de los números](/course-images/analisis-numerico/tema-1/3/diagrama_3.png)

### Indefinición e indeterminación

Al trabajar con números racionales y límites, surgen dos conceptos que **no deben confundirse**:

> **Indefinición (falta de significado algebraico)**
>
> Ocurre al dividir una constante no nula entre cero ($k/0$, con $k \neq 0$). Carece de sentido en $\mathbb{R}$ porque no existe un número que multiplicado por cero dé $k$.

> **Indeterminación (requiere análisis de límites)**
>
> Situaciones donde la expresión no tiene un valor numérico concluyente a simple vista (ej. la forma $\frac{0}{0}$, $\frac{\infty}{\infty}$). Su verdadero valor (si existe) se halla mediante herramientas de cálculo de límites como la regla de L’Hôpital.

## El infinito: cardinalidad y la hipótesis del continuo

### Cardinalidad de conjuntos numerables

¿Qué significa *contar* el infinito?  
En teoría de conjuntos, el *tamaño* o **cardinalidad** se define por la capacidad de establecer una correspondencia biunívoca (1 a 1) entre conjuntos.

> **Infinito numerable ($\aleph_0$)**
>
> El conjunto de los Naturales ($\mathbb{N}$) tiene una cardinalidad llamada **Aleph-cero ($\aleph_0$)**. Sorprendentemente, los Enteros ($\mathbb{Z}$) y los Racionales ($\mathbb{Q}$) pueden emparejarse 1 a 1 con $\mathbb{N}$. Por lo tanto:
>
> $$
> |\mathbb{N}| = |\mathbb{Z}| = |\mathbb{Q}| = \aleph_0
> $$
>
> ¡Matemáticamente, existen tantos números racionales como enteros o naturales!

### El continuo y la hipótesis de Cantor

A través de su famoso *argumento de la diagonal*, Georg Cantor demostró que los Reales ($\mathbb{R}$) **no pueden emparejarse** con $\mathbb{N}$. Hay muchos más reales; constituyen un infinito más grande, no numerable: el **Continuo** ($\mathfrak{c} = 2^{\aleph_0}$).

> **Hipótesis del continuo de Cantor**
>
> ¿Existe un conjunto infinito cuyo tamaño esté *estrictamente entre* $\aleph_0$ y el Continuo? Cantor hipotetizó que **no existe tal conjunto intermedio**. Como $\aleph_1$ es, por definición, el cardinal que sigue a $\aleph_0$, la hipótesis equivale a:
>
> $$
> |\mathbb{R}| = 2^{\aleph_0} = \aleph_1
> $$

Gödel (1940) y Cohen (1963) demostraron que la hipótesis del continuo es independiente de los axiomas de ZFC (Zermelo-Fraenkel con el axioma de elección): no puede demostrarse ni refutarse a partir de ellos [7, 8, 6].

### La paradoja computacional de la ingeniería

**¿Por qué nos importa este concepto matemático en Análisis Numérico?**

![La paradoja computacional de la ingeniería](/course-images/analisis-numerico/tema-1/3/diagrama_1.png)

En ingeniería intentamos mapear un infinito de tamaño $\mathfrak{c}=2^{\aleph_0}$ utilizando combinaciones finitas de datos (bits).  
**Consecuencia ineludible:** Es matemáticamente imposible representar todos los números. *La pérdida de información y los errores de precisión son una certeza matemática, no un defecto de hardware.*

## Notación de punto flotante

### Arquitectura de 64 bits (IEEE 754)

Para mapear los reales en una computadora, se utiliza la notación de **Punto Flotante de Doble Precisión (Real largo de 64 bits)**.

![Arquitectura de 64 bits (IEEE 754)](/course-images/analisis-numerico/tema-1/3/diagrama_2.png)

Un número representado bajo este esquema tiene entre **15 y 17 cifras significativas** de precisión.

### Interpretación y normalización

El valor del número decimal se interpreta a partir de sus bits usando la fórmula:

> **Fórmula del estándar IEEE 754 [2]**
>
> $$
> \text{Valor} = (-1)^s \cdot 2^{c-1023} \cdot (1+f)
> $$

- **El sesgo (1023):** Se utiliza para poder representar tanto exponentes negativos como positivos sin requerir un bit de signo adicional para el exponente.

- **Normalización $(1+f)$:** Se impone que el número binario comience siempre con $1$. Dado que *siempre* es $1$, la computadora no lo almacena (bit oculto implícito), ganando $1$ bit extra de precisión de forma gratuita y asegurando que la representación de cada número normalizado sea única.

### Casos especiales (IEEE 754)

La fórmula anterior solo es válida para $1 \leq c \leq 2046$. Los valores extremos del exponente se reservan para casos especiales [2, 3]:

|         $c$          |    $f$     | Valor representado                                 |
|:--------------------:|:----------:|:---------------------------------------------------|
|         $0$          |    $0$     | $\pm 0$                                            |
|         $0$          |  $\neq 0$  | Subnormal: $(-1)^s \cdot 2^{-1022} \cdot (0+f)$    |
| $1 \leq c \leq 2046$ | cualquiera | Normalizado: $(-1)^s \cdot 2^{c-1023} \cdot (1+f)$ |
|        $2047$        |    $0$     | $\pm\infty$                                        |
|        $2047$        |  $\neq 0$  | NaN (*Not a Number*)                               |

Los subnormales representan números menores que $2^{-1022}$ en magnitud, a costa de perder precisión. El resultado $\pm\infty$ aparece, por ejemplo, al dividir entre cero o al desbordarse un cálculo, y NaN en operaciones como $0/0$ o $\sqrt{-1}$.

### Ejemplos de representación (IEEE 754)

> **Ejemplo 1: representar el número entero ($1.0$)**
>
> Primero convertimos a binario: $1.0_{10} = 1.0_2$. Como ya tiene un solo $1$ a la izquierda del punto, está normalizado y equivale a $1.0_2 \times 2^0$.
>
> - **Signo ($s$):** $0 \implies$ Positivo.
>
> - **Exponente ($c$):** $c = 0 + 1023 = 1023$ (exponente sesgado).
>
> - **Mantisa ($f$):** La parte fraccionaria es $0_2$ (en decimal $0$).
>
> **Cálculo:** $1 \cdot 2^0 \cdot (1 + 0) = 1 \cdot 1 = \mathbf{1.0}$

> **Ejemplo 2: número negativo y fraccionario ($-0.75$)**
>
> Ignorando el signo, convertimos a binario: $0.75_{10} = 0.11_2$. Normalizando el valor, recorremos el punto 1 posición a la derecha: $1.1_2 \times 2^{-1}$.
>
> - **Signo ($s$):** $1 \implies$ Negativo.
>
> - **Exponente ($c$):** $c = -1 + 1023 = 1022$ (exponente sesgado).
>
> - **Mantisa ($f$):** La parte fraccionaria es $0.1_2$ (en decimal $0.5$).
>
> **Cálculo:** $(-1) \cdot 2^{-1} \cdot (1 + 0.5) = (-0.5) \cdot 1.5 = \mathbf{-0.75}$

### Ejemplos avanzados de representación

> **Ejemplo 3: número con parte entera y fraccionaria ($13.125$)**
>
> Primero convertimos a binario: $13.125_{10} = 1101.001_2$. Normalizando el valor, recorremos el punto 3 posiciones a la izquierda: $1.101001_2 \times 2^3$.
>
> - **Signo ($s$):** $0 \implies$ Positivo.
>
> - **Exponente ($c$):** $c = 3 + 1023 = 1026$ (exponente sesgado).
>
> - **Mantisa ($f$):** La parte fraccionaria es $0.101001_2$ (en decimal $0.640625$).
>
> **Cálculo:** $1 \cdot 2^3 \cdot (1 + 0.640625) = 8 \cdot 1.640625 = \mathbf{13.125}$

> **Ejemplo 4: el problema computacional del número $0.1$**
>
> Aunque $0.1$ es exacto en base 10, en binario es periódico e infinito: $0.0001100110011\dots_2$, lo que normalizado equivale a $1.100110011\dots_2 \times 2^{-4}$.
>
> - **Signo ($s$):** $0 \implies$ Positivo.
>
> - **Exponente ($c$):** $c = -4 + 1023 = 1019$ (exponente sesgado).
>
> - **Mantisa ($f$):** $0.100110011\dots_2$ (que tiende a $0.6_{10}$).
>
> **Cálculo:** $1 \cdot 2^{-4} \cdot (1 + f) \approx \mathbf{0.1}$  
> *Nota: Al ser infinito en binario, sus bits no caben en los 52 espacios de la mantisa. La máquina se ve obligada a redondear, creando un inevitable error de almacenamiento.*

## Precisión: cifras y redondeo

### Cifras decimales vs. cifras significativas

Al realizar mediciones y análisis numéricos, es vital distinguir:

> **Cifras decimales**
>
> Son los dígitos posicionados estrictamente **a la derecha del punto decimal**, aporten o no precisión a la medida general.
>
> Ej: $0.00045$ (**5** decimales)

> **Cifras significativas**
>
> Son los dígitos que aportan información real, confiable y significativa sobre la **magnitud y precisión** del valor.
>
> Ej: $0.00045$ (**2** significativas)

### Reglas de las cifras significativas

1.  La **primera cifra distinta de cero** (de izquierda a derecha) es significativa.

2.  Todas las cifras distintas de cero son significativas, al igual que los **ceros atrapados** entre cifras significativas ($2004 \rightarrow$ 4 cif.).

3.  Si el número **no tiene punto decimal**, los ceros a la derecha de las cifras significativas NO son significativos ($1500 \rightarrow$ 2 cif.).

4.  Los **ceros a la derecha del punto** y al final del número SÍ son significativos ($3.500 \rightarrow$ 4 cif.).

5.  Todas las cifras en la **notación científica** de la forma $A \times 10^n$ son significativas ($4.0 \times 10^3 \rightarrow$ 2 cif.).

### Manejo de errores: redondeo vs truncamiento

Al limitar un número real a la memoria finita, aplicamos dos técnicas:

- **Truncamiento:** Se descartan todos los dígitos sobrantes más allá del límite requerido. (Genera un mayor error acumulado).

- **Redondeo:** Se ajusta el último dígito conservado evaluando el primero que se descarta. Si el descartado es $\geq 5$, se suma $1$ al anterior. (Genera un menor error en promedio).

> **Ejemplo con constantes a 4 cifras**
>
> | **Criterio (4 Cifras)**         | $\pi$ ($3.14159\dots$) | $e$ ($2.71828\dots$) |
> |:--------------------------------|:----------------------:|:--------------------:|
> | Truncamiento (4 Decimales)      |         3.1415         |        2.7182        |
> | Redondeo (4 Decimales)          |         3.1416         |        2.7183        |
> | Truncamiento (4 Significativas) |         3.141          |        2.718         |
> | Redondeo (4 Significativas)     |         3.142          |        2.718         |

## Ejercicios resueltos

### Ejercicio 1: conversión de decimal a binario

> **Enunciado.** Convierta el número $28_{10}$ al sistema binario y compruebe el resultado.

**Solución.** En un sistema posicional cada dígito se multiplica por una potencia de la base. En base 10, por ejemplo,

$$
150_{10} = 1 \cdot 10^2 + 5 \cdot 10^1 + 0 \cdot 10^0,
$$

y en base 2 los dígitos $B_i \in \{0, 1\}$ multiplican a las potencias $2^0 = 1,\ 2^1 = 2,\ 2^2 = 4,\ 2^3 = 8,\ 2^4 = 16, \dots$

Para convertir de decimal a binario se divide sucesivamente entre 2; cada residuo es un dígito binario, empezando por el de menor peso ($B_0$):

| Dividendo | Cociente | Residuo | Dígito |
| :---: | :---: | :---: | :---: |
| $28$ | $14$ | $0$ | $B_0$ |
| $14$ | $7$ | $0$ | $B_1$ |
| $7$ | $3$ | $1$ | $B_2$ |
| $3$ | $1$ | $1$ | $B_3$ |
| $1$ | $0$ | $1$ | $B_4$ |

Leyendo los residuos de abajo hacia arriba ($B_4 B_3 B_2 B_1 B_0$):

$$
\boxed{28_{10} = 11100_2}
$$

**Comprobación.**

$$
11100_2 = 1 \cdot 2^4 + 1 \cdot 2^3 + 1 \cdot 2^2 + 0 \cdot 2^1 + 0 \cdot 2^0 = 16 + 8 + 4 + 0 + 0 = 28_{10}
$$

## Referencias

1.  R. Iriarte V. Balderrama, *Métodos numéricos*. Trillas, México, 2007.

2.  IEEE, *IEEE Standard for Floating-Point Arithmetic* (IEEE Std 754-2019). IEEE, Nueva York, 2019. doi:10.1109/IEEESTD.2019.8766229.

3.  D. Goldberg, “What every computer scientist should know about floating-point arithmetic”, *ACM Computing Surveys*, vol. 23, n.<sup>o</sup> 1, pp. 5–48, 1991.

4.  S. C. Chapra y R. P. Canale, *Métodos numéricos para ingenieros*. 7.<sup>a</sup> ed., McGraw-Hill Interamericana, México, 2015.

5.  R. L. Burden y J. D. Faires, *Análisis numérico*. 7.<sup>a</sup> ed., Thomson, México, 2002.

6.  K. Hrbacek y T. Jech, *Introduction to Set Theory*. 3.<sup>a</sup> ed., Marcel Dekker, Nueva York, 1999.

7.  K. Gödel, *The Consistency of the Continuum Hypothesis*. Princeton University Press, Princeton, NJ, 1940.

8.  P. J. Cohen, “The independence of the continuum hypothesis”, *Proceedings of the National Academy of Sciences*, vol. 50, n.<sup>o</sup> 6, pp. 1143–1148, 1963.
