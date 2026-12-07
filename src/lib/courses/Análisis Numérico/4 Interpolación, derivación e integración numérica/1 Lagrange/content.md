---
number: 1
title: "Interpolación polinomial de Lagrange y regresión"
description: "Interpolación polinomial de Lagrange y su diferencia con la regresión."
hasVideo: true
videoLink: "https://www.youtube.com/embed/n6ITHW6KHpg"
---
## Introducción: el problema de los datos discretos

### El reto de los datos de campo

**Interpolación, extrapolación, polinomios interpolantes y regresión**

En la ingeniería, es común enfrentarse a problemas donde no se dispone de una expresión matemática $f(x)$ conocida. En su lugar, **suponga que tiene un conjunto de datos discretos**, los cuales son el resultado de un experimento o mediciones de campo.

> **Tabla de $n+1$ puntos**
>
> |   $x$    |  $f(x)$  |
> |:--------:|:--------:|
> |  $x_0$   | $f(x_0)$ |
> |  $x_1$   | $f(x_1)$ |
> |  $x_2$   | $f(x_2)$ |
> | $\vdots$ | $\vdots$ |
> |  $x_n$   | $f(x_n)$ |
>
> Pares: $(x_i, f(x_i))$

Por ejemplo, al recolectar mediciones de presión, temperatura, diferencia de potencial, corriente, longitud o cualquier otra variable, irremediablemente se necesitará deducir el comportamiento en instantes en los que no se tomaron las mediciones o en lugares donde no se colocaron sensores físicos.

> **La pregunta fundamental**
>
> ¿Cómo se puede aproximar el valor $f(x_d)$ si la coordenada de interés $x_d$ **no se encuentra** en la tabla?

## Interpolación vs. extrapolación

### Dominio de los datos

Para responder a la pregunta anterior y trabajar con nuestro conjunto de datos, primero definimos los límites del dominio basándonos en los valores independientes recopilados: $x_{\min} = \min_i x_i$ y $x_{\max} = \max_i x_i$. Al buscar evaluar un valor desconocido $x_d$, nos enfrentamos a dos casos matemáticos:

> **Caso 1: interpolación**
>
> Ocurre cuando el valor deseado $x_d$ se encuentra **dentro** del rango de los datos conocidos, es decir, $x_d \in [x_{\min}, x_{\max}]$. Es un proceso confiable porque el comportamiento de la función está acotado por datos reales.

> **Caso 2: extrapolación**
>
> Ocurre cuando el valor deseado $x_d$ está **fuera** del rango muestral, es decir, $x_d \notin [x_{\min}, x_{\max}]$. Es un proceso riesgoso, ya que asume que la tendencia geométrica se mantiene indefinidamente más allá de las mediciones reales.

## El polinomio interpolante

### Fundamento de la interpolación polinomial

Un polinomio general de grado $n$ tiene una expresión de la forma:

$$
p_n(x) = a_n x^n + a_{n-1} x^{n-1} + \dots + a_1 x + a_0
$$

> **Teorema de unicidad del polinomio interpolante [2, cap. 3]**
>
> Dados $n+1$ puntos con abscisas $x_i$ distintas, existe **uno y solo un polinomio** de grado a lo más $n$ que pasa exactamente a través de todos ellos.

Esto significa que la interpolación polinomial consiste formalmente en determinar este polinomio único de grado máximo $n$ que pase estrictamente por todos los puntos de la forma $(x_i, f(x_i))$, donde $i \in \{0, 1, 2, \dots, n\}$.

### Ejemplos de interpolación polinomial

Dependiendo de la cantidad de puntos disponibles, el grado del polinomio interpolante aumenta para obligar a la curva a cruzar por cada coordenada:

- **Recta (2 puntos):** Requiere un polinomio de grado máximo $n=1$. Es la interpolación más simple.

- **Parábola (3 puntos):** Requiere un polinomio de grado máximo $n=2$. Describe curvaturas simples.

- **Cúbica (4 puntos):** Requiere un polinomio de grado máximo $n=3$. Permite puntos de inflexión.

> **Característica principal**
>
> El error residual en los puntos muestrales es estrictamente **cero**. La curva pasa exactamente por cada uno de los nodos $(x_i, f(x_i))$.

## Polinomios de interpolación de Lagrange

### El método de Lagrange

Construir un sistema de ecuaciones para despejar los coeficientes $a_i$ de un polinomio de alto grado es computacionalmente ineficiente y propenso a errores de redondeo.  
Para resolver esto, Joseph-Louis Lagrange reformuló el polinomio en una combinación lineal inteligente (**recordemos que:** $\sum_{i=0}^{n} a_i = a_0 + a_1 + \dots + a_n$ y $\prod_{i=0}^{n} a_i = a_0 \cdot a_1 \cdots a_n$).

> **Ecuación general de Lagrange**
>
> $$
> f_n(x) = \sum_{i=0}^{n} L_i(x)f(x_i)
> $$
>
> donde las funciones base $L_i(x)$ se definen como el producto:
>
> $$
> L_i(x) = \prod_{\substack{j=0\\ j\neq i}}^{n}\frac{x-x_j}{x_i-x_j}
> $$

### Desarrollo del polinomio de Lagrange

Para comprender el método, se expanden las sumas y productos para los casos base:

**Para $n=1$ (Interpolación Lineal, 2 puntos):**

$$
f_1(x) = \frac{x-x_1}{x_0-x_1} f(x_0) + \frac{x-x_0}{x_1-x_0} f(x_1)
$$

**Para $n=2$ (Interpolación Cuadrática, 3 puntos):**

$$
f_2(x) = \underbrace{\frac{x-x_1}{x_0-x_1} \cdot \frac{x-x_2}{x_0-x_2}}_{L_0(x)} f(x_0) + \underbrace{\frac{x-x_0}{x_1-x_0} \cdot \frac{x-x_2}{x_1-x_2}}_{L_1(x)} f(x_1) + \underbrace{\frac{x-x_0}{x_2-x_0} \cdot \frac{x-x_1}{x_2-x_1}}_{L_2(x)} f(x_2)
$$

## Diferencia con la regresión

### Cuando la interpolación falla: la regresión

Si tenemos cientos de puntos experimentales ruidosos, forzar a un polinomio a pasar por todos ellos requeriría un grado enorme, generando oscilaciones salvajes que arruinarían cualquier estimación entre los puntos.  
Aquí entra la **Regresión**. En lugar de tocar cada punto, se busca una función de grado bajo que describa la tendencia general del fenómeno empírico.

**Recta**  
$y = \beta_1 x + \beta_0$

**Parábola**  
$y = ax^2 + bx + c$

**Exponencial**  
$y = ae^{bx} + c$

> **Diferencia crucial**
>
> En la regresión, el número de datos observados ($m$) es mucho mayor que el número de parámetros a ajustar ($p$). La curva **no pasa** necesariamente por los puntos; minimiza el error global.

## Regresión matricial y la pseudoinversa

### Forma matricial de la regresión

Al ajustar una recta $y = \beta_1 x + \beta_0$ a $m$ puntos de campo, se genera un sistema *sobredeterminado* (con más ecuaciones que incógnitas):

$$
\begin{bmatrix}
            y_1 \\ y_2 \\ \vdots \\ y_m
        \end{bmatrix}
        =
        \begin{bmatrix}
            1 & x_1 \\ 1 & x_2 \\ \vdots & \vdots \\ 1 & x_m
        \end{bmatrix}
        \begin{bmatrix}
            \beta_0 \\ \beta_1
        \end{bmatrix}
        +
        \begin{bmatrix}
            e_1 \\ e_2 \\ \vdots \\ e_m
        \end{bmatrix}
$$

De forma compacta: $\vec{y} = X\vec{\beta} + \vec{e}$.

> **El problema matemático**
>
> Queremos despejar los parámetros óptimos $\vec{\beta}$. Sin embargo, la matriz de diseño $X$ es rectangular (alta y delgada, de $m \times 2$), por lo tanto **no posee una matriz inversa normal** ($X^{-1}$).

### El concepto de la pseudoinversa

Ya que no podemos hacer $\vec{\beta} = X^{-1} \vec{y}$, necesitamos un operador matemático que extraiga la mejor aproximación posible. Este operador es la **Pseudoinversa de Moore-Penrose** ($X^+$).

**Deducción (Mínimos Cuadrados):** Multiplicamos ambos lados por $X^T$; en el óptimo $X^T\vec{e}=\vec{0}$, así que el término del error desaparece:

$$
X^T \vec{y} = (X^T X) \vec{\beta}
$$

A este nuevo sistema simétrico se le conoce como las *ecuaciones normales*.

Si $X$ tiene rango completo por columnas, $X^T X$ es invertible y despejamos:

> **Ecuación de los parámetros óptimos**
>
> $$
> \vec{\beta} = \underbrace{(X^T X)^{-1} X^T}_{\text{Pseudoinversa } X^+} \vec{y}
> $$

### Conclusión: la necesidad de la pseudoinversa

- **¿Por qué se requiere?** Porque en aplicaciones experimentales e industriales, los sistemas de ecuaciones casi siempre están sobredeterminados (hay mucha más información muestral que variables teóricas en el modelo). La matriz resultante jamás será cuadrada.

- **¿Qué logra físicamente?** La pseudoinversa proyecta los datos para entregar los parámetros $\vec{\beta}$ que **minimizan la suma de los cuadrados de las diferencias (los errores) entre los puntos medidos y la función propuesta** ($\lVert\vec{e}\rVert^2$). Acepta que el error no puede ser cero y busca la curva “menos equivocada” posible.

> **Resumen del enfoque analítico**
>
> Si los datos no tienen ruido y buscamos cruzar por ellos (regularmente pocos datos) $\rightarrow$ **Interpolación de Lagrange**.  
> Si los datos son empíricos y buscamos la tendencia (regularmente muchos datos) $\rightarrow$ **Regresión por Pseudoinversa**.

## Ejercicios resueltos

### Ejercicio 1: interpolación de distintos grados

> **Enunciado.** Complete la siguiente tabla de valores utilizando 5 cifras decimales,
>
> | $x$ | $0.00$ | $0.10$ | $0.30$ | $0.60$ |
> | :---: | :---: | :---: | :---: | :---: |
> | $f(x) = \operatorname{sen}(x)$ | | | | |
>
> después calcule $f_n(0.2)$ con polinomios de interpolación de primero, segundo y tercer grado (no es necesario calcular el polinomio simbólico, solo evalúe en las fórmulas directamente). Adicionalmente, empleando los valores obtenidos con la función original, calcule el error absoluto cometido en cada cálculo.

**Solución.** Con la calculadora en radianes:

| $i$ | $x_i$ | $f(x_i) = \operatorname{sen}(x_i)$ |
| :---: | :---: | :---: |
| $0$ | $0.00$ | $0.00000$ |
| $1$ | $0.10$ | $0.09983$ |
| $2$ | $0.30$ | $0.29552$ |
| $3$ | $0.60$ | $0.56464$ |

El polinomio de Lagrange de grado $n$ que pasa por $n+1$ puntos es

$$
f_n(x) = \sum_{i=0}^{n} L_i(x)\,f(x_i), \qquad L_i(x) = \prod_{\substack{j=0\\ j \neq i}}^{n} \frac{x - x_j}{x_i - x_j}.
$$

Para que sea una interpolación (y no una extrapolación), el punto $x_d = 0.2$ debe quedar dentro del intervalo de los puntos que se usan. Con un polinomio de grado 1 la única opción es $\{0.1, 0.3\}$; con grado 2 hay dos opciones, y con grado 3 se usan los cuatro puntos.

**Grado 1**, con los puntos $x = 0.1, 0.3$:

$$
\begin{aligned}
f_1(0.2) &= \frac{0.2 - 0.3}{0.1 - 0.3}\,(0.09983) \\
&\quad + \frac{0.2 - 0.1}{0.3 - 0.1}\,(0.29552) \\
&= 0.19768
\end{aligned}
$$

**Grado 2 (opción 1)**, con los puntos $x = 0.0, 0.1, 0.3$:

$$
\begin{aligned}
f_2(0.2) &= \frac{0.2 - 0.1}{0.0 - 0.1} \cdot \frac{0.2 - 0.3}{0.0 - 0.3}\,(0.00000) \\
&\quad + \frac{0.2 - 0.0}{0.1 - 0.0} \cdot \frac{0.2 - 0.3}{0.1 - 0.3}\,(0.09983) \\
&\quad + \frac{0.2 - 0.0}{0.3 - 0.0} \cdot \frac{0.2 - 0.1}{0.3 - 0.1}\,(0.29552) \\
&= 0.19834
\end{aligned}
$$

**Grado 2 (opción 2)**, con los puntos $x = 0.1, 0.3, 0.6$:

$$
\begin{aligned}
f_2(0.2) &= \frac{0.2 - 0.3}{0.1 - 0.3} \cdot \frac{0.2 - 0.6}{0.1 - 0.6}\,(0.09983) \\
&\quad + \frac{0.2 - 0.1}{0.3 - 0.1} \cdot \frac{0.2 - 0.6}{0.3 - 0.6}\,(0.29552) \\
&\quad + \frac{0.2 - 0.1}{0.6 - 0.1} \cdot \frac{0.2 - 0.3}{0.6 - 0.3}\,(0.56464) \\
&= 0.19930
\end{aligned}
$$

**Grado 3**, con los puntos $x = 0.0, 0.1, 0.3, 0.6$:

$$
\begin{aligned}
f_3(0.2) &= \frac{0.2 - 0.1}{0.0 - 0.1} \cdot \frac{0.2 - 0.3}{0.0 - 0.3} \cdot \frac{0.2 - 0.6}{0.0 - 0.6}\,(0.00000) \\
&\quad + \frac{0.2 - 0.0}{0.1 - 0.0} \cdot \frac{0.2 - 0.3}{0.1 - 0.3} \cdot \frac{0.2 - 0.6}{0.1 - 0.6}\,(0.09983) \\
&\quad + \frac{0.2 - 0.0}{0.3 - 0.0} \cdot \frac{0.2 - 0.1}{0.3 - 0.1} \cdot \frac{0.2 - 0.6}{0.3 - 0.6}\,(0.29552) \\
&\quad + \frac{0.2 - 0.0}{0.6 - 0.0} \cdot \frac{0.2 - 0.1}{0.6 - 0.1} \cdot \frac{0.2 - 0.3}{0.6 - 0.3}\,(0.56464) \\
&= 0.19866
\end{aligned}
$$

**Resultados.** El valor exacto es $\operatorname{sen}(0.2) = 0.19867$.

| Grado | Puntos | $f_n(0.2)$ | Error absoluto $\lvert \operatorname{sen}(0.2) - f_n(0.2) \rvert$ |
| :---: | :---: | :---: | :---: |
| 1 | $0.1, 0.3$ | $0.19768$ | $0.00099$ |
| 2 (opción 1) | $0.0, 0.1, 0.3$ | $0.19834$ | $0.00033$ |
| 2 (opción 2) | $0.1, 0.3, 0.6$ | $0.19930$ | $0.00063$ |
| 3 | $0.0, 0.1, 0.3, 0.6$ | $0.19866$ | $0.00001$ |

El error disminuye al aumentar el grado del polinomio y, para un mismo grado, es menor cuando los puntos están más cerca de $x_d$.

## Referencias

1.  R. Iriarte V. Balderrama, *Métodos numéricos*. Trillas, México, 2007.

2.  R. L. Burden y J. D. Faires, *Análisis numérico*. 7.<sup>a</sup> ed., Thomson, México, 2002.

3.  S. C. Chapra y R. P. Canale, *Métodos numéricos para ingenieros*. 7.<sup>a</sup> ed., McGraw-Hill Interamericana, México, 2015.

4.  R. Penrose, “A generalized inverse for matrices”, *Mathematical Proceedings of the Cambridge Philosophical Society*, vol. 51, n.<sup>o</sup> 3, pp. 406–413, 1955.

5.  G. H. Golub y C. F. Van Loan, *Matrix Computations*. 4.<sup>a</sup> ed., Johns Hopkins University Press, Baltimore, 2013.
