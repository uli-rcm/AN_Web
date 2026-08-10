---
number: 7
title: Método de los factores cuadráticos
description: Extracción numérica de las n raíces de un polinomio.
---
## Introducción

### Planteamiento del problema

Considere un polinomio de grado $n$ con coeficientes complejos $\{a_i\}$:
$$
p(x) = a_nx^n + a_{n-1}x^{n-1} + a_{n-2}x^{n-2} + a_{n-3}x^{n-3} + \dots + a_{1}x + a_0.
$$

Además, considere las siguientes afirmaciones: 

> **Teorema fundamental del álgebra:** Todo polinomio de grado $n$ no nulo, de una sola variable con coeficientes complejos tiene, contadas con multiplicidad, exactamente $n$ raíces complejas.

> **Teorema de Abel-Ruffini:** No es posible encontrar las soluciones de la ecuación general $a_nx^n + a_{n-1}x^{n-1} + a_{n-2}x^{n-2} + a_{n-3}x^{n-3} + \dots + a_{1}x + a_0=0$ de grado superior o igual a cinco, aplicando únicamente un número finito de sumas, restas, multiplicaciones, divisiones y extracción de raíces a los coeficientes $a_i$ de la ecuación.

Una ecuación polinómica puede ser resuelta mediante radicales si y sólo si su grupo de Galois es un grupo resoluble.

**Problema:** Si no se pueden calcular exactamente todas las raíces y sabiendo que son $n$ ¿cómo se podrían aproximar todas las raíces?

### ¿Cómo se resolvían los polinomios en álgebra?

Probablemente recuerdes que cuando cursaste álgebra te enseñaron a encontrar las ecuaciones de un polinomio de grado $n$. Empleando las siguientes herramientas:

**Regla de los signos de descartes**
- La cantidad de raíces reales positivas es igual al número de cambios de signo de $f(x)$ o disminuido en ese número en una cantidad entera par.
- La cantidad de raíces reales negativas es igual al número de cambios de signo de $f(-x)$ o disminuido en este número en una cantidad entera par.

**Raíz racional o de Gauss**
$$
p(x) = a_nx^n + a_{n-1}x^{n-1} + a_{n-2}x^{n-2} + a_{n-3}x^{n-3} + \dots + a_{1}x + a_0.
$$
Si $a_0$ y $a_n$ son enteros y diferentes de cero, entonces las posibles soluciones que son del tipo $\frac{p}{q}$ satisfacen:
- $p$ es divisor de $a_0$.
- $q$ es divisor de $a_n$.
- $p$ y $q$ son coprimos.

Es decir que las posibles raíces racionales de $p(x)$ son $\pm\frac{\text{Divisores de } a_0}{\text{Divisores de } a_n}$.

Con dichas herramientas, al encontrar alguna \textbf{raíz racional}, se empleaba división sintética para disminuir el grado del polinomio.

Así sucesivamente hasta que el grado fuera 2 y finalmente aplicar la fórmula de general de segundo grado.

No obstante, cuando se tienen raíces irracionales o complejas, lo anterior ya no es útil.

## Descripción del método

El método consiste en extraer de polinomios de grado mayor o igual a 2 pares de raíces en la forma de factores del tipo $x^2 + px + q$, los cuales pueden resolverse con la fórmula general de segundo grado, lo que permite obtener raíces complejas con facilidad.

Si el polinomio es de grado $n$, deberán extraerse raíces de dos en dos hasta que se agote el procedimiento. Como se percibe, este método se aplica sólo a polinomios y proporciona raíces reales o complejas.

Sin embargo, no tiene un criterio de convergencia lo cual impide conocer en qué polinomios puede aplicarse

Sea el polinomio:
$$
p(x) = a_0x^n + a_1x^{n-1} + a_2x^{n-2} + a_3x^{n-3} + \dots + a_{n-1}x + a_n.
$$

El método consiste en dividir el polinomio $p(x)$ por el factor $x^2 + px + q$, a diferencia de la división sintética que lo hace por el factor $x-a$. Por lo que el polinomio se factoriza de la siguiente manera:

$$
p(x) = (x^2 + px + q) (b_0x^{n-2} + b_1x^{n-3} + \dots + b_{n-3}x + b_{n-2})+ Rx + S.
$$

El término $Rx + S$ es el residuo.

### Condiciones iniciales

#### Iteración cero
$$
p_0 = 0,  \quad q_0=0,
$$
$$
\Delta p_0 = \frac{a_{n-1}}{a_{n-2}},  \quad \Delta q_0 = \frac{a_n}{a_{n-2}}.
$$
### Ecuaciones de recurrencia
Ecuaciones de recurrencia para todas las iteraciones

$$
p_{i} = p_{i-1} + \Delta p_{i-1},
$$
$$
q_{i} = q_{i-1} + \Delta q_{i-1},
$$
$$
b_k = a_k - p_{i} b_{k-1} - q_{i} b_{k-2}, \quad (b_{-1} = b_{-2}=0),
$$
$$
R = a_{n-1} - p_{i} b_{n-2} - q_{i}b_{n-3},
$$
$$
S = a_n - q_{i}b_{n-2},
$$
$$
\Delta p_i = \frac{R}{b_{n-2}},
$$
$$
\Delta q_i = \frac{S}{b_{n-2}}.
$$
donde: $k=0,1,\dots,n-2$, y $n$ es el grado del polinomio.

### Condiciones para detener el algoritmo
Como se debe de asegurar que el residuo sea cercano a cero, entonces el error puede calcularse contemplando los valores de $R$ y $X$, de la siguiente forma:
$$
e = \sqrt{R^2 + S^2} < \epsilon.
$$

### Organización tabular de la información
| Datos Iniciales | Valor | Par/It.      | 1   | 2   | ... | i   |
| --------------- | ----- | ------------ | --- | --- | --- | --- |
| $p_0$           |       | $p_i$        |     |     |     |     |
| $q_0$           |       | $q_i$        |     |     |     |     |
| $a_0$           |       | $b_0$        |     |     |     |     |
| $a_1$           |       | $b_1$        |     |     |     |     |
| $a_2$           |       | $b_2$        |     |     |     |     |
| $\vdots$        |       | $\vdots$     |     |     |     |     |
| $a_{n-3}$       |       | $b_{n-3}$    |     |     |     |     |
| $a_{n-2}$       |       | $b_{n-2}$    |     |     |     |     |
| $a_{n-1}$       |       | $R$          |     |     |     |     |
| $a_n$           |       | $S$          |     |     |     |     |
| $\Delta p_0$    |       | $\Delta p_i$ |     |     |     |     |
| $\Delta q_0$    |       | $\Delta q_i$ |     |     |     |     |
| -               | -     | $e$          |     |     |     |     |
## Referencias
- Método de factores cuadráticos, UNAM, https://www.ingenieria.unam.mx/pinilla/PE105117/pdfs/tema2/2-3_factores_cuadraticos.pdf
