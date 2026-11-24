---
number: 2
title: "Interpolación de Newton"
description: "Diferencias finitas hacia adelante e interpolación de Newton."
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

## Referencias

1.  R. Iriarte V. Balderrama, *Métodos numéricos*. Trillas, México, 2007.

2.  R. L. Burden y J. D. Faires, *Análisis numérico*. 7.<sup>a</sup> ed., Thomson, México, 2002.

3.  S. C. Chapra y R. P. Canale, *Métodos numéricos para ingenieros*. 7.<sup>a</sup> ed., McGraw-Hill Interamericana, México, 2015.
