---
number: 4
title: "Derivación numérica con extrapolación de Richardson"
description: "Derivación numérica con extrapolación de Richardson, incluido el método recursivo."
hasVideo: true
videoLink: "https://www.youtube.com/embed/nbv2fJqNUeE"
---
## Método para un polinomio de grado $n$ ($h_2<h_1$)

### Extrapolación de Richardson

Existen diversas formas de mejorar la estimación obtenida al emplear diferencias finitas:

- Disminuir el tamaño de paso $h$.

- Usar una fórmula de grado superior que emplee más puntos.

- Un tercer procedimiento, basado en extrapolación de Richardson que utiliza dos estimaciones de la derivada para calcular una tercera aproximación más exacta.

Este método se basa en calcular una aproximación $D$ de la derivada utilizando una misma fórmula de derivación con dos tamaños de paso $h_1$ y $h_2$, obteniendo aproximaciones de la derivada $D_{h_1}$ y $D_{h_2}$, con $h_2<h_1$ (la segunda aproximación es más precisa).

Para este método, se tiene que utilizar la misma fórmula de derivación con ambos tamaños de paso y también el valor de $k$ tiene que ser el mismo.

La expresión general, cuando el error de la fórmula es de orden $\mathcal{O}(h^n)$ (en las fórmulas vistas, $n$ coincide con el grado del polinomio) y $h_2<h_1$, es:

$$
\boxed{D_{\text{ext}} = D_{h_2} + \frac{D_{h_2}-D_{h_1}}{\left( \frac{h_1}{h_2}\right)^n-1}} \tag{1}
$$

Además, es común asumir que $h_2=\frac{h_1}{2}$, con lo cual se obtiene la siguiente expresión:

$$
\boxed{D_{\text{ext}} = D_{h_2} + \frac{D_{h_2}-D_{h_1}}{2^n-1}}
$$

### Ejemplo 1: $h_2<h_1$

Estime la derivada de $f(x)=\cos(x)+e^{-x}$ en $x=0.5$, empleando una fórmula de derivación de segundo grado con tamaños de paso $h_1=0.5$ y $h_2=0.25$. Después, con la expresión (1) calcule una mejor aproximación con la extrapolación de Richardson y calcule el error absoluto. Redondee sus resultados a tres cifras decimales.

**Solución:** Se utiliza la expresión de derivación con un polinomio de segundo grado.

$$
p'_2(x) = 
\frac{1}{h} \left[
\Delta y_0
+
\frac{2k-1}{2}
\Delta^2 y_0
\right] \tag{2}
$$

Es necesario que $k$ sea la misma en ambos cálculos. Además, para tener una buena aproximación en este ejemplo se elige $k=1$, es decir, se elige la fórmula de diferencias centrales que tiene error del orden $\mathcal{O}(h^2)$, $p'_2(x_1) = \frac{y_2 - y_0}{2h}$.

Con **$h=0.5$** se obtiene la siguiente tabla de valores, con las diferencias correspondientes.

|  $i$  |  $x_i$  | $f(x_i)$  | $\Delta y_i$ | $\Delta^2 y_i$ |
|:-----:|:-------:|:---------:|:------------:|:--------------:|
|   0   |    0    |     2     |   $-0.516$   |    $-0.060$    |
| **1** | **0.5** | **1.484** |   $-0.576$   |       \-       |
|   2   |    1    |   0.908   |      \-      |       \-       |

Sustituyendo las diferencias, $h=0.5$, $k=1$ y $x=0.5$ en la expresión (2).

$$
p'_2(0.5) = 
\frac{1}{0.5} \left[
-0.516
+
\frac{2(1)-1}{2}
(-0.060)
\right]
$$

$$
\boxed{p'_2(0.5) = D_{h_1} = -1.092} \tag{3}
$$

Con **$h=0.25$** se obtiene la siguiente tabla de valores, con las diferencias correspondientes.

|  $i$  |  $x_i$  | $f(x_i)$  | $\Delta y_i$ | $\Delta^2 y_i$ |
|:-----:|:-------:|:---------:|:------------:|:--------------:|
|   0   |  0.25   |   1.748   |   $-0.264$   |    $-0.016$    |
| **1** | **0.5** | **1.484** |   $-0.280$   |       \-       |
|   2   |  0.75   |   1.204   |      \-      |       \-       |

Sustituyendo las diferencias, $h=0.25$, $k=1$ y $x=0.5$ en la expresión (2).

$$
p'_2(0.5) = 
\frac{1}{0.25} \left[
-0.264
+
\frac{2(1)-1}{2}
(-0.016)
\right]
$$

$$
\boxed{p'_2(0.5) = D_{h_2} = -1.088} \tag{4}
$$

Sustituyendo (3) y (4) en (1) se obtiene:

$$
D_{\text{ext}} = -1.088 + \frac{-1.088-(-1.092)}{\left( \frac{0.5}{0.25}\right)^2-1}
$$

$$
\boxed{D_{\text{ext}}=-1.087}
$$

El resultado anterior es la aproximación de la derivada con extrapolación de Richardson.

El resultado analítico es $f'(0.5)=-1.086$.

Por lo tanto, se obtuvo un error absoluto de **$e_{\text{abs}}=0.001$**.

## Método simplificado: grado $n=2$ con $h_2=\frac{h_1}{2}$

### Método para grado $n=2$ con $h_2=\frac{h_1}{2}$

Si se toma $n = 2$ en el método obtenido para $h_2=\frac{h_1}{2}$, se tiene:

$$
D_{\text{ext}} = D_{h_2} + \frac{D_{h_2}-D_{h_1}}{2^2-1}
$$

$$
D_{\text{ext}} = D_{h_2} + \frac{D_{h_2}-D_{h_1}}{3}
$$

Con lo que se obtiene:

$$
\boxed{D_{\text{ext}} = \frac{4}{3}D_{h_2} - \frac{1}{3}D_{h_1}}
$$

Con $h_2=\frac{h_1}{2}$.

### Ejemplo 2: grado $n=2$ con $h_2=\frac{h_1}{2}$

Realizando el mismo ejercicio anterior, pero con la expresión actualizada, y recuperando los resultados de las ecuaciones (3) y (4), se obtiene lo siguiente:

$$
D_{h_1} = -1.092, \quad D_{h_2} = -1.088
$$

$$
D_{\text{ext}} = \frac{4}{3}(-1.088) - \frac{1}{3}(-1.092)
$$

$$
\boxed{D_{\text{ext}} = -1.087}
$$

El resultado anterior es la aproximación de la derivada con extrapolación de Richardson.

El resultado analítico es $f'(0.5)=-1.086$.

Por lo tanto, se obtuvo un error absoluto de **$e_{\text{abs}}=0.001$**.

## Método recursivo (extrapolación sucesiva)

### Extrapolación de Richardson: método recursivo

La extrapolación de Richardson puede aplicarse de forma iterativa para mejorar el orden de la aproximación, o dicho de otra forma seguir eliminando los términos de error de orden superior $\mathcal{O}(h^4), \mathcal{O}(h^6)$, etc.

Si partimos de una aproximación inicial de orden $\mathcal{O}(h^2)$ (como las diferencias centrales), la fórmula recursiva general para generar aproximaciones de mayor orden es:

$$
\boxed{N_j(h) = N_{j-1}\left(\frac{h}{2}\right) + \frac{N_{j-1}\left(\frac{h}{2}\right) - N_{j-1}(h)}{4^{j-1} - 1}}
$$

donde:

- $N_1(h)$ es la aproximación original, con paso $h$.

- $j = 2, 3, 4, \dots$ es el nivel de extrapolación.

- Cada nivel $j$ requiere el denominador $4^{j-1} - 1$ (ej. 3, 15, 63...).

### Estructura de la tabla de extrapolación

Para sistematizar los cálculos, se suele construir una tabla triangular. Cada nueva columna a la derecha incrementa el orden de precisión de la aproximación.

| $\mathcal{O}(h^2)$                                                    | $\mathcal{O}(h^4)$                   | $\mathcal{O}(h^6)$                   | $\mathcal{O}(h^8)$ |
|:----------------------------------------------------------------------|:-------------------------------------|:-------------------------------------|:-------------------|
| **1:** $N_1(h) \equiv N(h)$                                           |                                      |                                      |                    |
| **2:** $N_1\left(\frac{h}{2}\right) \equiv N\left(\frac{h}{2}\right)$ | **3:** $N_2(h)$                      |                                      |                    |
| **4:** $N_1\left(\frac{h}{4}\right) \equiv N\left(\frac{h}{4}\right)$ | **5:** $N_2\left(\frac{h}{2}\right)$ | **6:** $N_3(h)$                      |                    |
| **7:** $N_1\left(\frac{h}{8}\right) \equiv N\left(\frac{h}{8}\right)$ | **8:** $N_2\left(\frac{h}{4}\right)$ | **9:** $N_3\left(\frac{h}{2}\right)$ | **10:** $N_4(h)$   |

### Ejemplo 3: método recursivo

Supongamos que $x_1 = 2.0$, $h = 0.2$ y $f(x) = xe^x$. Entonces

$$
\begin{aligned}
        N = p'_2(x_1) &= \frac{y_2 - y_0}{2h},
        \\
        N_1(0.2) &= N(0.2) = \frac{1}{0.4}[f(2.2) - f(1.8)] = 22.414160, \\
        N_1(0.1) &= N(0.1) = 22.228786, \\
        N_1(0.05) &= N(0.05) = 22.182564.
\end{aligned}
$$

En la siguiente diapositiva se muestran todos los resultados de aplicar el método recursivo. El valor exacto de $f'(x) = xe^x + e^x$ en $x_1 = 2.0$ con seis decimales es 22.167168 de modo que todos los dígitos de $N_3(0.2)$ son exactos, aunque la mejor aproximación original, $N_1(0.05)$, solo tenía una cifra decimal de precisión.

|                         |                                                                      |                                                                     |
|:------------------------|:---------------------------------------------------------------------|:--------------------------------------------------------------------|
| $N_1(0.2) = 22.414160$  |                                                                      |                                                                     |
|                         | $N_2(0.2) = N_1(0.1) + \dfrac{N_1(0.1) - N_1(0.2)}{3} = 22.166995$   |                                                                     |
| $N_1(0.1) = 22.228786$  |                                                                      | $N_3(0.2) = N_2(0.1) + \dfrac{N_2(0.1) - N_2(0.2)}{15} = 22.167168$ |
|                         | $N_2(0.1) = N_1(0.05) + \dfrac{N_1(0.05) - N_1(0.1)}{3} = 22.167157$ |                                                                     |
| $N_1(0.05) = 22.182564$ |                                                                      |                                                                     |

## Referencias

1.  R. Iriarte V. Balderrama, *Métodos numéricos*. Trillas, México, 2007.

2.  R. L. Burden y J. D. Faires, *Análisis numérico*. 7.<sup>a</sup> ed., Thomson, México, 2002.

3.  S. C. Chapra y R. P. Canale, *Métodos numéricos para ingenieros*. 7.<sup>a</sup> ed., McGraw-Hill Interamericana, México, 2015.

4.  L. F. Richardson y J. A. Gaunt, “The deferred approach to the limit”, *Philosophical Transactions of the Royal Society of London, Series A*, vol. 226, pp. 299–361, 1927.
