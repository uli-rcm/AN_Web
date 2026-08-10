---
number: 4
title: Extrapolación de Richardson
description: Lorem ipsum dolor sit amet
---
## Introducción

Existen diversas formas de mejorar la estimación obtenida al emplear diferencias finitas:

* Disminuir el tamaño de paso $h$.
* Usar una fórmula de grado superior que emplee más puntos.
* Un tercer procedimiento, basado en la **extrapolación de Richardson**, el cual utiliza dos estimaciones de la derivada para calcular una tercera aproximación más exacta.

---

## Método h_2 < h_1

Este método se basa en calcular una aproximación de la derivada utilizando una misma fórmula de derivación con dos tamaños de paso $h_1$ y $h_2$, con $h_2 < h_1$ (lo que significa que la segunda aproximación es más precisa).

> **Nota importante:** Se tiene que utilizar la misma fórmula de derivación con ambos tamaños de paso y el valor de $k$ debe mantenerse idéntico en ambos cálculos.

La expresión general es:

$$
D = D_{h_2} + \frac{1}{\left( \frac{h_1}{h_2}\right)^2-1}\left[D_{h_2}-D_{h_1}\right]
$$

### Ejemplo 1: h_2 < h_1

Estime la derivada de $f(x)=\cos(x)+e^{-x}$ en $x=0.5$, empleando una fórmula de derivación de segundo grado con tamaños de paso $h_1=0.5$ y $h_2=0.25$. Después, calcule una mejor aproximación con la extrapolación de Richardson y obtenga el error absoluto. Redondee sus resultados a tres cifras decimales.

**Solución:**
Se utiliza la expresión de derivación con un polinomio de segundo grado:

$$
p'_2(x) = \frac{1}{h} \left[ \Delta y_0 + \frac{2k-1}{2} \Delta^2 y_0 \right]
$$

Es necesario que $k$ sea la misma en ambos cálculos. Para asegurar una buena aproximación en este ejemplo, se elige un nodo pivote tal que $k=1$.

#### Paso I: Cálculo con h_1 = 0.5
Con $h=0.5$ se obtiene la siguiente tabla de valores y sus respectivas diferencias finitas:

| $i$ | $x_i$ | $f(x_i)$ | $\Delta y_i$ | $\Delta^2 y_i$ |
| :---: | :---: | :---: | :---: | :---: |
| 0 | 0.0 | 2.000 | -0.516 | -0.060 |
| **1** | **0.5** | **1.484** | -0.576 | — |
| 2 | 1.0 | 0.908 | — | — |

Sustituyendo las diferencias, $h=0.5$, $k=1$ y $x=0.5$:

$$
p'_2(0.5) = \frac{1}{0.5} \left[ -0.516 + \frac{2(1)-1}{2} (-0.060) \right]
$$

$$
D_{h_1} = -1.092
$$

#### Paso II: Cálculo con h_2 = 0.25
Con $h=0.25$ se construye la tabla centrada bajo los mismos criterios de indexación simbólica:

| $i$ | $x_i$ | $f(x_i)$ | $\Delta y_i$ | $\Delta^2 y_i$ |
| :---: | :---: | :---: | :---: | :---: |
| 0 | 0.25 | 1.748 | -0.264 | -0.016 |
| **1** | **0.5** | **1.484** | -0.280 | — |
| 2 | 0.75 | 1.204 | — | — |

Sustituyendo las diferencias, $h=0.25$, $k=1$ y $x=0.5$:

$$
p'_2(0.5) = \frac{1}{0.25} \left[ -0.264 + \frac{2(1)-1}{2} (-0.016) \right]
$$

$$
D_{h_2} = -1.088
$$

#### Paso III: Extrapolación de Richardson
Sustituyendo los valores de $D_{h_1}$ y $D_{h_2}$ en la fórmula general:

$$
D = -1.088 + \frac{1}{\left( \frac{0.5}{0.25}\right)^2-1}\left[-1.088-(-1.092)\right]
$$

$$
D = -1.087
$$

El valor analítico exacto de la derivada es $f'(0.5) = -\sin(0.5) - e^{-0.5} \approx -1.086$. Por lo tanto, se redujo el error notablemente, obteniendo un error absoluto de **$e = 0.001$**.

---

## Caso particular: Método con h_2 = h_1/2

Si el tamaño de paso se reduce exactamente a la mitad de la estimación anterior ($h_2 = \frac{h_1}{2}$), el factor algebraico de la fórmula se simplifica:

$$
D = D_{h_2} + \frac{1}{\left( \frac{h_1}{h_1/2}\right)^2-1}\left[D_{h_2}-D_{h_1}\right]
$$

$$
D = D_{h_2} + \frac{1}{2^2-1}\left[D_{h_2}-D_{h_1}\right] = D_{h_2} + \frac{1}{3}\left[D_{h_2}-D_{h_1}\right]
$$

Dando lugar a la ecuación simplificada de Richardson:

$$
D = \frac{4}{3}D_{h_2} - \frac{1}{3}D_{h_1}
$$

### Ejemplo 2: h_2 = h_1/2

Si aplicamos esta fórmula directa a los resultados obtenidos en el problema anterior donde $D_{h_1} = -1.092$ y $D_{h_2} = -1.088$:

$$
D = \frac{4}{3}(-1.088) - \frac{1}{3}(-1.092)
$$

$$
D = -1.087
$$

Al igual que en el procedimiento general, la aproximación arroja un error absoluto de **$e = 0.001$** respecto al valor real teórico.