---
number: 2
title: "Método de bisección"
description: "Método de bisección para aproximar raíces y condiciones para detener el algoritmo."
hasVideo: true
videoLink: "https://www.youtube.com/embed/Mu93ecU6-PA"
---
## Método de bisección

### Descripción del método

> **Método de bisección**
>
> Suponga que $f$ es una función continua definida en el intervalo $[a,b]$ con $f(a)$ y $f(b)$ de signos distintos.

![Descripción del método](/course-images/analisis-numerico/tema-2/2/BG1.png)

> **Método de bisección**
>
> De acuerdo con el teorema del valor intermedio, existe un número $\bar{x}$ en $(a,b)$ tal que $f(\bar{x})=0$.

![Descripción del método](/course-images/analisis-numerico/tema-2/2/BG2.png)

> **Método de bisección**
>
> El método requiere dividir varias veces a la mitad los subintervalos de $[a,b]$ y, en cada paso, localizar la mitad que contenga a $\bar{x}$.

$$
x_m = \frac{a+b}{2}
$$

![Descripción del método](/course-images/analisis-numerico/tema-2/2/BG3.png)

![Descripción del método](/course-images/analisis-numerico/tema-2/2/BG4.png)

## Condiciones para detener el algoritmo

### Condiciones de parada

**Error absoluto aproximado:**

$$
\varepsilon_a = |x_{i+1} - x_i| < \varepsilon_s.
$$

**Error relativo aproximado:**

$$
\varepsilon_r = \left| \frac{x_{i+1} - x_i}{x_{i+1}} \right| < \varepsilon_s, \quad x_{i+1} \neq 0.
$$

**Valor de la función:**

$$
|f(x_{i+1})| < \varepsilon_s.
$$

donde $\varepsilon_s$ es la tolerancia preestablecida [3, cap. 3].

## Ejercicios resueltos

### Ejercicio 1: bisección con tolerancia

> **Enunciado.** Aproxime la raíz de $f(x) = e^{x} - 3$ en el intervalo $[-1, 3]$ con el método de bisección. Utilice redondeo a tres cifras decimales y detenga el algoritmo cuando el error absoluto aproximado sea menor que $\varepsilon_s = 0.2$.

**Solución.** Como $f(-1) = -2.632 < 0$ y $f(3) = 17.086 > 0$, la función cambia de signo en el intervalo y, por ser continua, tiene al menos una raíz en él. En cada iteración se calcula $x_m = \frac{a+b}{2}$ y se conserva la mitad del intervalo donde $f$ cambia de signo:

- si $f(a) \, f(x_m) < 0$, la raíz está en $[a, x_m]$ y se hace $b = x_m$;
- si $f(a) \, f(x_m) > 0$, la raíz está en $[x_m, b]$ y se hace $a = x_m$.

| $i$ | $a$ | $b$ | $x_m$ | $f(a)$ | $f(b)$ | $f(x_m)$ | $\varepsilon_a = \lvert x_i - x_{i-1} \rvert$ |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| $1$ | $-1.000$ | $3.000$ | $1.000$ | $-2.632$ | $17.086$ | $-0.282$ | — |
| $2$ | $1.000$ | $3.000$ | $2.000$ | $-0.282$ | $17.086$ | $4.389$ | $1.000$ |
| $3$ | $1.000$ | $2.000$ | $1.500$ | $-0.282$ | $4.389$ | $1.482$ | $0.500$ |
| $4$ | $1.000$ | $1.500$ | $1.250$ | $-0.282$ | $1.482$ | $0.490$ | $0.250$ |
| $5$ | $1.000$ | $1.250$ | $1.125$ | $-0.282$ | $0.490$ | $0.080$ | $0.125$ |

En la iteración 5 el error es $\varepsilon_a = 0.125 < 0.2$, por lo que se detiene el algoritmo.

**Resultado.** $\bar{x} \approx 1.125$. El valor exacto es $\ln 3 = 1.0986\ldots$; la diferencia es menor que la tolerancia pedida.

### Ejercicio 2: bisección con un número fijo de iteraciones

> **Enunciado.** Aproxime la raíz de $f(x) = \dfrac{x}{4} + e^{x/5} - 2$ en el intervalo $[0, 6.9]$ realizando 5 iteraciones del método de bisección. Redondee a tres cifras decimales.

**Solución.** $f(0) = -1.000$ y $f(6.9) = 3.700$ tienen signos distintos, así que hay una raíz en el intervalo.

| $i$ | $a$ | $b$ | $x_m$ | $f(a)$ | $f(b)$ | $f(x_m)$ | $\varepsilon_a = \lvert x_i - x_{i-1} \rvert$ |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| $1$ | $0.000$ | $6.900$ | $3.450$ | $-1.000$ | $3.700$ | $0.856$ | — |
| $2$ | $0.000$ | $3.450$ | $1.725$ | $-1.000$ | $0.856$ | $-0.157$ | $1.725$ |
| $3$ | $1.725$ | $3.450$ | $2.588$ | $-0.157$ | $0.856$ | $0.325$ | $0.863$ |
| $4$ | $1.725$ | $2.588$ | $2.157$ | $-0.157$ | $0.325$ | $0.079$ | $0.431$ |
| $5$ | $1.725$ | $2.157$ | $1.941$ | $-0.157$ | $0.079$ | $-0.040$ | $0.216$ |

**Resultado.** Después de 5 iteraciones, $\bar{x} \approx 1.941$, con $\varepsilon_a = 0.216$. La raíz exacta es $\bar{x} = 2.0149\ldots$: con cinco iteraciones el intervalo aún mide $\frac{6.9}{2^5} \approx 0.216$, de modo que solo se garantiza esa precisión.

## Referencias

1.  R. Iriarte V. Balderrama, *Métodos numéricos*. Trillas, México, 2007.

2.  R. L. Burden y J. D. Faires, *Análisis numérico*. 7.<sup>a</sup> ed., Thomson, México, 2002.

3.  S. C. Chapra y R. P. Canale, *Métodos numéricos para ingenieros*. 7.<sup>a</sup> ed., McGraw-Hill Interamericana, México, 2015.
