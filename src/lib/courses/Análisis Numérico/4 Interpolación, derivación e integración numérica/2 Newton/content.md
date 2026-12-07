---
number: 2
title: "Interpolación de Newton"
description: "Diferencias finitas hacia adelante e interpolación de Newton."
hasVideo: true
videoLink: "https://www.youtube.com/embed/YBhijrFcigc"
---
## Introducción

Para desarrollar los métodos básicos de interpolación se parte de una función continua y diferenciable en el intervalo $x_0 \leq x \leq x_n$, de la cual solo se conocen algunos puntos tabulados como los que se muestran en la tabla.

|   $x$    | $y=f(x)$ |
|:--------:|:--------:|
|  $x_0$   |  $y_0$   |
|  $x_1$   |  $y_1$   |
|  $x_2$   |  $y_2$   |
| $\vdots$ | $\vdots$ |
|  $x_n$   |  $y_n$   |

Sin embargo, un caso de especial interés ocurre cuando los datos están equiespaciados y en orden ascendente; en este caso las variables independientes asumen los valores de:

$$
\begin{split}
x_1 &= x_0 + h \\
x_2 &= x_1 + h = x_0 + 2h \\
x_3 &= x_2 + h = x_0 + 3h \\
&\ \ \vdots \\
x_k &= x_{k-1} + h = x_0 + kh \\
&\ \ \vdots \\
x_n &= x_{n-1} + h = x_0 + nh
\end{split}
$$

donde $h$ es el **intervalo**, **tamaño de paso** o **incremento** entre esos datos.  
Cabe mencionar que la forma de Newton presentada en esta sección (con diferencias hacia adelante) es más restrictiva que la de Lagrange porque requiere incremento constante y, por ende, datos ordenados.

## Diferencias hacia adelante o diferencias finitas

### Primeras y segundas diferencias hacia adelante

Las primeras diferencias hacia adelante se definen como:

$$
\begin{split}
\Delta y_i &= y_{i+1} - y_i, \quad i=0,1,\dots,n-1
\end{split}
$$

donde $\Delta$ es el operador diferencia.  
Las segundas diferencias hacia adelante se definen como:

$$
\begin{split}
        \Delta^2 y_i &= \Delta y_{i+1} - \Delta y_i, \quad i=0,1,\dots,n-2
    \end{split}
$$

### $k$-ésimas diferencias hacia adelante

Las $k$-ésimas diferencias hacia adelante se definen como:

$$
\begin{split}
\Delta^k y_i &= \Delta^{k-1} y_{i+1} - \Delta^{k-1} y_i, \quad i=0,1,\dots,n-k
\end{split}
$$

donde $\Delta$ es el operador diferencia.  
Como se aprecia, la diferencia de orden $k$ se obtiene a partir de las diferencias de orden $k-1$.

### Tabla de diferencias

Los resultados de calcular las diferencias se pueden colocar en una tabla, como la siguiente:

| $i$ |  $x$  | $y=f(x)$ | $\Delta y_i$ | $\Delta^2 y_i$ | $\Delta^3 y_i$ | $\Delta^4 y_i$ |
|:---:|:-----:|:--------:|:------------:|:--------------:|:--------------:|:--------------:|
|  0  | $x_0$ |  $y_0$   | $\Delta y_0$ | $\Delta^2 y_0$ | $\Delta^3 y_0$ | $\Delta^4 y_0$ |
|  1  | $x_1$ |  $y_1$   | $\Delta y_1$ | $\Delta^2 y_1$ | $\Delta^3 y_1$ |                |
|  2  | $x_2$ |  $y_2$   | $\Delta y_2$ | $\Delta^2 y_2$ |                |                |
|  3  | $x_3$ |  $y_3$   | $\Delta y_3$ |                |                |                |
|  4  | $x_4$ |  $y_4$   |              |                |                |                |

### Relación entre polinomios y diferencias

Si todas las **$j$-ésimas** diferencias de los puntos de una función tabulada con espaciamientos constantes son **iguales**, entonces dichos datos corresponden a un **polinomio de grado $j$**.

Cuando las diferencias de una función tabulada no se hacen constantes en ningún momento, pero en la **$j$-ésima** etapa son muy semejantes, se puede utilizar un polinomio de grado $j$ como aproximación.

## Interpolación de Newton

De los valores de la tabla de valores de $x$:

$$
\begin{split}
x_1 &= x_0 + h \\
x_2 &= x_1 + h = x_0 + 2h \\
x_3 &= x_2 + h = x_0 + 3h \\
&\ \ \vdots \\
x_k &= x_{k-1} + h = x_0 + kh \\
&\ \ \vdots \\
x_n &= x_{n-1} + h = x_0 + nh
\end{split}
$$

Se puede despejar $k$, donde $x_k$ puede ser un valor simbólico $x$:

$$
k = \frac{x_k - x_0}{h} = \frac{x - x_0}{h}
$$

La expresión de la interpolación de Newton es:

$$
y_k = y_0 + 
\binom{k}{1}
\Delta y_0
+
\binom{k}{2}
\Delta^2 y_0
+
\binom{k}{3}
\Delta^3 y_0
+
\dots
+
\binom{k}{j}
\Delta^j y_0
$$

donde $\binom{k}{i}$ son las combinaciones de $k$ en $i$.

Las combinaciones de $\binom{k}{i}$ son:

$$
\binom{k}{i}
=
\frac{k(k-1)(k-2)(k-3)\cdots(k-i+1)}{i!}
$$

Cuando se desea obtener la interpolación entre dos puntos de $f(x)$ no es indispensable obtener el polinomio en función de $x$. Basta con calcular el valor de $k$ con la expresión $k = \frac{x - x_0}{h}$ al sustituir el valor deseado de $x$.

Al sustituir el valor de $k$ con $x$ simbólica se obtiene un polinomio en $x$, de grado $j$:

$$
y=b_jx^j + b_{j-1}x^{j-1} + \dots + b_2x^2 + b_1 x + b_0.
$$

Al polinomio obtenido mediante este método se le denomina polinomio de Newton con espaciamientos constantes.

## Ejercicios resueltos

### Ejercicio 1: interpolación de Newton y de Lagrange

> **Enunciado.**
>
> 1. Complete la tabla redondeando a cinco decimales en cada caso.
>
>    | $x$ | $0.5$ | $1.0$ | $1.5$ | $2.0$ |
>    | :---: | :---: | :---: | :---: | :---: |
>    | $f(x) = 2e^{-x} + 2\cos(x)$ | | | | |
>
> 2. Por medio de interpolación de Newton y de Lagrange, obtenga aproximaciones de primer, segundo y tercer grado para $f(1.75)$. Calcule el error absoluto y el error relativo cometidos en cada caso. (Utilice cinco cifras decimales para realizar cada cálculo y no es necesario que obtenga la expresión simbólica del polinomio interpolante.)
> 3. Obtenga la expresión del polinomio interpolante de segundo grado $p_2(x)$.

**1. Tabla de diferencias.** Con la calculadora en radianes, $h = 0.5$ y

| $k$ | $x_k$ | $y_k = f(x_k)$ | $\Delta y_k$ | $\Delta^2 y_k$ | $\Delta^3 y_k$ |
| :---: | :---: | :---: | :---: | :---: | :---: |
| $0$ | $0.5$ | $2.96823$ | $-1.15187$ | $-0.07676$ | $0.15604$ |
| $1$ | $1.0$ | $1.81636$ | $-1.22863$ | $0.07928$ |  |
| $2$ | $1.5$ | $0.58773$ | $-1.14935$ |  |  |
| $3$ | $2.0$ | $-0.56162$ |  |  |  |

**2. Interpolación de Newton.** La fórmula de Newton con diferencias hacia adelante es

$$
y_k = y_0 + \binom{k}{1}\Delta y_0 + \binom{k}{2}\Delta^2 y_0 + \binom{k}{3}\Delta^3 y_0 + \cdots,
\qquad
\binom{k}{m} = \frac{k(k-1)\cdots(k-m+1)}{m!},
$$

donde $k = \dfrac{x - x_0}{h}$. El valor exacto es $f(1.75) = -0.00894$.

**Grado 1.** Se toma $x_0 = 1.5$ (puntos $x = 1.5, 2.0$), de modo que $k = \dfrac{x_d - x_0}{h} = \dfrac{1.75 - 1.5}{0.5} = 0.5$ y

$$
\binom{0.5}{1} = 0.5000,
$$

$$
f_1(1.75) = y_k = 0.58773 + (0.5000)(-1.14935) = 0.01306.
$$

Error absoluto: $\lvert -0.00894 - (0.01306) \rvert = 0.02200$; error relativo: $\dfrac{0.02200}{0.00894} \times 100 = 246.1\,\%$.

**Grado 2.** Se toma $x_0 = 1.0$ (puntos $x = 1.0, 1.5, 2.0$), de modo que $k = \dfrac{x_d - x_0}{h} = \dfrac{1.75 - 1.0}{0.5} = 1.5$ y

$$
\binom{1.5}{1} = 1.5000, \quad \binom{1.5}{2} = 0.3750,
$$

$$
f_2(1.75) = y_k = 1.81636 + (1.5000)(-1.22863) + (0.3750)(0.07928) = 0.00315.
$$

Error absoluto: $\lvert -0.00894 - (0.00315) \rvert = 0.01209$; error relativo: $\dfrac{0.01209}{0.00894} \times 100 = 135.2\,\%$.

**Grado 3.** Se toma $x_0 = 0.5$ (puntos $x = 0.5, 1.0, 1.5, 2.0$), de modo que $k = \dfrac{x_d - x_0}{h} = \dfrac{1.75 - 0.5}{0.5} = 2.5$ y

$$
\binom{2.5}{1} = 2.5000, \quad \binom{2.5}{2} = 1.8750, \quad \binom{2.5}{3} = 0.3125,
$$

$$
f_3(1.75) = y_k = 2.96823 + (2.5000)(-1.15187) + (1.8750)(-0.07676) + (0.3125)(0.15604) = -0.00661.
$$

Error absoluto: $\lvert -0.00894 - (-0.00661) \rvert = 0.00233$; error relativo: $\dfrac{0.00233}{0.00894} \times 100 = 26.1\,\%$.

**Interpolación de Lagrange.** Con los mismos puntos, el polinomio interpolante es el mismo, así que se obtienen los mismos valores:

**Grado 1** (puntos $x = 1.5, 2.0$):

$$
L_0(1.75) = 0.50000, \quad L_1(1.75) = 0.50000,
$$

$$
f_1(1.75) = (0.50000)(0.58773) + (0.50000)(-0.56162) = 0.01306.
$$

**Grado 2** (puntos $x = 1.0, 1.5, 2.0$):

$$
L_0(1.75) = -0.12500, \quad L_1(1.75) = 0.75000, \quad L_2(1.75) = 0.37500,
$$

$$
f_2(1.75) = (-0.12500)(1.81636) + (0.75000)(0.58773) + (0.37500)(-0.56162) = 0.00315.
$$

**Grado 3** (puntos $x = 0.5, 1.0, 1.5, 2.0$):

$$
L_0(1.75) = 0.06250, \quad L_1(1.75) = -0.31250, \quad L_2(1.75) = 0.93750, \quad L_3(1.75) = 0.31250,
$$

$$
f_3(1.75) = (0.06250)(2.96823) + (-0.31250)(1.81636) + (0.93750)(0.58773) + (0.31250)(-0.56162) = -0.00661.
$$

**Resultados.**

| Grado | Puntos | $f_n(1.75)$ | Error absoluto | Error relativo |
| :---: | :---: | :---: | :---: | :---: |
| 1 | $1.5, 2.0$ | $0.01306$ | $0.02200$ | $246.1\,\%$ |
| 2 | $1.0, 1.5, 2.0$ | $0.00315$ | $0.01209$ | $135.2\,\%$ |
| 3 | $0.5, 1.0, 1.5, 2.0$ | $-0.00661$ | $0.00233$ | $26.1\,\%$ |

> **Observación.** Los errores relativos son muy grandes porque $f(1.75) \approx -0.009$ está muy cerca de cero: un error absoluto pequeño, dividido entre un valor casi nulo, da un error relativo grande. En estos casos conviene juzgar la aproximación con el error absoluto.

**3. Polinomio de segundo grado.** Con $x_0 = 1$ y $h = 0.5$ se tiene $k = \dfrac{x - 1}{0.5} = 2x - 2$, y

$$
\binom{k}{1} = 2x - 2, \qquad \binom{k}{2} = \frac{(2x-2)(2x-3)}{2} = 2x^2 - 5x + 3.
$$

Sustituyendo $y_0 = 1.81636$, $\Delta y_0 = -1.22863$ y $\Delta^2 y_0 = 0.07928$:

$$
p_2(x) = 1.81636 + (2x - 2)(-1.22863) + (2x^2 - 5x + 3)(0.07928)
$$

$$
\boxed{p_2(x) = 0.15856x^2 - 2.85366x + 4.51146}
$$

Como comprobación, $p_2(1.75) = 0.00315$, igual que con la fórmula de Newton.

## Referencias

1.  R. Iriarte V. Balderrama, *Métodos numéricos*. Trillas, México, 2007.

2.  R. L. Burden y J. D. Faires, *Análisis numérico*. 7.<sup>a</sup> ed., Thomson, México, 2002.

3.  S. C. Chapra y R. P. Canale, *Métodos numéricos para ingenieros*. 7.<sup>a</sup> ed., McGraw-Hill Interamericana, México, 2015.
