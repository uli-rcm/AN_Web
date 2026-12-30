---
number: 7
title: "Método de Lin (factores cuadráticos)"
description: "Método de Lin (factores cuadráticos) para obtener las raíces de un polinomio."
hasVideo: true
videoLink: "https://www.youtube.com/embed/pWi7zQJDEFI"
---
## Introducción

### Planteamiento del problema

Considere un polinomio de grado $n$ con coeficientes complejos $\{a_i\}$:

$$
p(x) = a_nx^n + a_{n-1}x^{n-1} + a_{n-2}x^{n-2} + a_{n-3}x^{n-3} + \dots + a_{1}x + a_0.
$$

Además, considere las siguientes afirmaciones:

> **Teorema (Fundamental del álgebra).** Todo polinomio de grado $n \geq 1$, de una sola variable y con coeficientes complejos, tiene exactamente $n$ raíces complejas, contadas con su multiplicidad. [6, cap. 2]

> **Teorema (Abel-Ruffini).** No es posible encontrar las soluciones de la ecuación general $a_nx^n + a_{n-1}x^{n-1} + a_{n-2}x^{n-2} + a_{n-3}x^{n-3} + \dots + a_{1}x + a_0=0$ de grado superior o igual a cinco, aplicando únicamente un número finito de sumas, restas, multiplicaciones, divisiones y extracción de raíces a los coeficientes $a_i$ de la ecuación. [7]

Una ecuación polinómica puede ser resuelta mediante radicales si y solo si su grupo de Galois es un grupo resoluble.  
**Problema**: Si no se pueden calcular exactamente todas las raíces y sabiendo que son $n$, ¿cómo se podrían aproximar todas las raíces?

### ¿Cómo se resolvían los polinomios en álgebra?

Probablemente recuerdes que cuando cursaste álgebra te enseñaron a encontrar las raíces de un polinomio de grado $n$, empleando las siguientes herramientas:

> **Teorema (Regla de los signos de Descartes).**
>
> - La cantidad de raíces reales positivas es igual al número de cambios de signo de $p(x)$ o disminuido en ese número en una cantidad entera par.
>
> - La cantidad de raíces reales negativas es igual al número de cambios de signo de $p(-x)$ o disminuido en este número en una cantidad entera par.
>
> [8]

> **Teorema (Raíz racional o de Gauss).**
>
> $$
> p(x) = a_nx^n + a_{n-1}x^{n-1} + a_{n-2}x^{n-2} + a_{n-3}x^{n-3} + \dots + a_{1}x + a_0.
> $$
>
> Si todos los coeficientes son enteros, con $a_0$ y $a_n$ diferentes de cero, entonces las posibles soluciones del tipo $\frac{r}{s}$ satisfacen:
>
> - $r$ es divisor de $a_0$.
>
> - $s$ es divisor de $a_n$.
>
> - $r$ y $s$ son coprimos.
>
> [8]

Es decir que las posibles raíces racionales de $p(x)$ son $\pm\frac{\text{Divisores de } a_0}{\text{Divisores de } a_n}$.

Con dichas herramientas, al encontrar alguna **raíz racional**, se empleaba división sintética para disminuir el grado del polinomio.  
Así sucesivamente hasta que el grado fuera 2 y finalmente aplicar la fórmula general de segundo grado.  
No obstante, cuando se tienen raíces irracionales o complejas, lo anterior ya no es útil.

## Descripción del método

### Método de Lin - descripción

El método consiste en extraer pares de raíces de polinomios de grado mayor o igual a 2 en la forma de factores del tipo $x^2 + px + q$, los cuales pueden resolverse con la fórmula general de segundo grado, lo que permite obtener raíces complejas con facilidad.  
Si el polinomio es de grado $n$, deberán extraerse raíces de dos en dos hasta que se agote el procedimiento. Como se percibe, este método se aplica solo a polinomios y proporciona raíces reales o complejas.  
Sin embargo, no tiene un criterio de convergencia, lo cual impide conocer en qué polinomios puede aplicarse.

Sea el polinomio (En el método de Lin los coeficientes se numeran a partir del término de mayor grado: $a_0$ es el coeficiente principal, al contrario de las secciones anteriores.):

$$
p(x) = a_0x^n + a_1x^{n-1} + a_2x^{n-2} + a_3x^{n-3} + \dots + a_{n-1}x + a_n.
$$

El método consiste en dividir el polinomio $p(x)$ por el factor $x^2 + px + q$, a diferencia de la división sintética que lo hace por el factor $x-a$. Por lo que el polinomio se factoriza de la siguiente manera:

$$
p(x) = (x^2 + px + q) (b_0x^{n-2} + b_1x^{n-3} + \dots + b_{n-3}x + b_{n-2})+ Rx + S.
$$

El término $Rx + S$ es el residuo.

### Condiciones iniciales

- Condiciones iniciales (iteración cero)

  $$
  p_0 = 0,  \quad q_0=0,
  $$
  $$
  \Delta p_0 = \frac{a_{n-1}}{a_{n-2}},  \quad \Delta q_0 = \frac{a_n}{a_{n-2}}.
  $$

### Ecuaciones de recurrencia

- Ecuaciones de recurrencia para todas las iteraciones

  $$
  \begin{aligned}
          p_{i} &= p_{i-1} + \Delta p_{i-1}, \\
          q_{i} &= q_{i-1} + \Delta q_{i-1}, \\
          b_k &= a_k - p_{i} b_{k-1} - q_{i} b_{k-2}, \quad (b_{-1} = b_{-2}=0), \\
          R &= a_{n-1} - p_{i} b_{n-2} - q_{i}b_{n-3}, \\
          S &= a_n - q_{i}b_{n-2}, \\
          \Delta p_i &= \frac{R}{b_{n-2}}, \\
          \Delta q_i &= \frac{S}{b_{n-2}}.
  \end{aligned}
  $$

  donde $k=0,1,\dots,n-2$, y $n$ es el grado del polinomio.

## Condiciones para detener el algoritmo

### Condiciones de parada

Como se debe asegurar que el residuo sea cercano a cero, entonces el error puede calcularse contemplando los valores de $R$ y $S$, de la siguiente forma:

$$
\varepsilon_a = \sqrt{R^2 + S^2} < \varepsilon_s.
$$

## Organización tabular de la información

| Datos Iniciales | Valor |   Par/It.    |  1  |  2  |  …  | $i$ |
|:---------------:|:-----:|:------------:|:---:|:---:|:---:|:---:|
|      $p_0$      |       |    $p_i$     |     |     |     |     |
|      $q_0$      |       |    $q_i$     |     |     |     |     |
|      $a_0$      |       |    $b_0$     |     |     |     |     |
|      $a_1$      |       |    $b_1$     |     |     |     |     |
|      $a_2$      |       |    $b_2$     |     |     |     |     |
|    $\vdots$     |       |   $\vdots$   |     |     |     |     |
|    $a_{n-3}$    |       |  $b_{n-3}$   |     |     |     |     |
|    $a_{n-2}$    |       |  $b_{n-2}$   |     |     |     |     |
|    $a_{n-1}$    |       |     $R$      |     |     |     |     |
|     $a_{n}$     |       |     $S$      |     |     |     |     |
|  $\Delta p_0$   |       | $\Delta p_i$ |     |     |     |     |
|  $\Delta q_0$   |       | $\Delta q_i$ |     |     |     |     |
|       \-        |  \-   |     $e$      |     |     |     |     |

## Referencias

1.  R. Iriarte V. Balderrama, *Métodos numéricos*. Trillas, México, 2007.

2.  Facultad de Ingeniería, UNAM, “Método de factores cuadráticos” (apuntes), <https://www.ingenieria.unam.mx/pinilla/PE105117/pdfs/tema2/2-3_factores_cuadraticos.pdf>

3.  S.-N. Lin, “A method of successive approximations of evaluating the real and complex roots of cubic and higher-order equations”, *Journal of Mathematics and Physics*, vol. 20, pp. 231–242, 1941.

4.  S.-N. Lin, “A method for finding roots of algebraic equations”, *Journal of Mathematics and Physics*, vol. 22, pp. 60–77, 1943.

5.  S. C. Chapra y R. P. Canale, *Métodos numéricos para ingenieros*. 7.<sup>a</sup> ed., McGraw-Hill Interamericana, México, 2015.

6.  R. L. Burden y J. D. Faires, *Análisis numérico*. 7.<sup>a</sup> ed., Thomson, México, 2002.

7.  I. Stewart, *Galois Theory*. 4.<sup>a</sup> ed., CRC Press, Boca Raton, FL, 2015.

8.  E. W. Swokowski y J. A. Cole, *Álgebra y trigonometría con geometría analítica*. 13.<sup>a</sup> ed., Cengage Learning, México, 2011.
