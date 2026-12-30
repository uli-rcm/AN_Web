---
number: 4
title: "Ecuaciones diferenciales de orden n"
description: "Ecuaciones diferenciales de orden n, existencia y unicidad de soluciones."
hasVideo: true
videoLink: "https://www.youtube.com/embed/MpdrW5P1XDU"
---
## Introducción

Para mejorar la comprensión de los métodos numéricos, es necesario que el alumno esté familiarizado con la teoría de ecuaciones diferenciales. Por ello, se tienen que presentar los siguientes conceptos:

- Ecuación diferencial ordinaria de orden $n$.

- Existencia y unicidad de soluciones de una ecuación diferencial.

## Ecuación diferencial de orden $n$

Considere la siguiente forma vectorial de un sistema de $n$ ecuaciones diferenciales ordinarias de primer orden (en general no lineal), al que se puede reducir una EDO de orden $n$:

$$
\dot{\vec{x}} = \vec{f}(t;\vec{x})
$$

donde $\dot{\vec{x}} = \frac{\mathrm{d}\vec{x}}{\mathrm{d}t}$, $\vec{x} \in \mathbb{R}^n$ es el vector de variables de estado, $\vec{f}: \mathbb{R} \times \mathbb{R}^n \rightarrow \mathbb{R}^n$ es un campo vectorial y $t \in \mathbb{R}$ es un escalar. Cabe mencionar que se utiliza la variable $t$ porque las ecuaciones diferenciales permiten modelar fenómenos con dependencia temporal. Sin embargo, no es necesario que, en todos los casos, $t$ se interprete como tiempo.

De forma desarrollada, la representación vectorial es un sistema de $n$ ecuaciones diferenciales de primer orden:

$$
\begin{split}
\dot{x}_1 &= f_1(t;x_1,x_2,\dots,x_n) \\
\dot{x}_2 &= f_2(t;x_1,x_2,\dots,x_n) \\
&\vdots \\
\dot{x}_n &= f_n(t;x_1,x_2,\dots,x_n)
\end{split}
$$

Además, los vectores $\vec{x}$ y $\vec{f}(t;\vec{x})$ son:

$$
\vec{x} 
=
\begin{bmatrix}
x_1 \\
x_2 \\
\vdots \\
x_n
\end{bmatrix},
\quad \quad
\vec{f}(t;\vec{x})
=
\begin{bmatrix}
f_1(t;\vec{x}) \\
f_2(t;\vec{x}) \\
\vdots \\
f_n(t;\vec{x})
\end{bmatrix}
$$

Una EDO se puede entender como un campo vectorial en $\mathbb{R}^n$, es decir, un espacio $n$ dimensional con un vector asociado a cada elemento del mismo. A continuación se muestran ejemplos en $\mathbb{R}^2$ y $\mathbb{R}^3$.

![Ecuación diferencial de orden](/course-images/analisis-numerico/tema-5/4/fig1.png)

![Ecuación diferencial de orden](/course-images/analisis-numerico/tema-5/4/fig2.png)

Observando la forma del campo vectorial se pueden representar posibles trayectorias o soluciones de la EDO. En particular, a la representación en $\mathbb{R}^2$ se le conoce como plano de fase y fue una de las primeras técnicas para aproximar soluciones.

![Ecuación diferencial de orden](/course-images/analisis-numerico/tema-5/4/fig3.png)

## Existencia y unicidad de soluciones

Antes de aproximar la solución de una ecuación diferencial, es necesario determinar si la solución existe y es única, de lo contrario, la simulación numérica podría producir resultados incorrectos.

> **Definición.** **Continuidad a tramos**: $\vec{f}(t;\vec{x})$ es continua a tramos en $t$ en un intervalo $J \subset \mathbb{R}$ si para todo subintervalo acotado $J_0 \subset J$, $\vec{f}$ es continua en $t$ para todo $t \in J_0$, excepto, posiblemente, en un número finito de puntos, en los cuales $\vec{f}$ puede tener discontinuidades con saltos finitos. [3, cap. 3]

> **Definición.** **Función Localmente Lipschitz**: $\vec{f}(t;\vec{x})$ es localmente Lipschitz en $\vec{x}$, en un punto $\vec{x}_0$, si existe una vecindad (abierta) $N(\vec{x}_0, r) = \left\{\vec{x} \in \mathbb{R}^n \mid \lVert \vec{x} - \vec{x}_0\rVert < r\right\}$ en la cual $\vec{f}(t;\vec{x})$ satisface la condición de Lipschitz.
>
> $$
> \lVert \vec{f}(t;\vec{x})-\vec{f}(t;\vec{y})\rVert \leq L\lVert \vec{x}-\vec{y}\rVert, \ L>0
> $$
>
> Una función $\vec{f}(t; \vec{x})$ es localmente Lipschitz en $\vec{x}$ en un dominio (un conjunto abierto y conexo) $D \subset \mathbb{R}^n$ si es localmente Lipschitz en cada punto $\vec{x}_0 \in D$. [3, cap. 3]

En el caso escalar (cuando $n=1$) y $f$ depende solo de $x$:

- En una gráfica de $f(x)$ contra $x$ una línea recta que una dos puntos cualesquiera de $f(x)$ no puede tener una pendiente cuyo valor absoluto sea mayor que $L$.

- Cualquier función $f(x)$ que tiene una pendiente infinita en algún punto, no es localmente Lipschitz en el mismo.

- Una función discontinua no es localmente Lipschitz en los puntos de discontinuidad.

<!-- -->

- Por otro lado, si $f'(x)$ es continua en un punto $x_0$ entonces $f(x)$ es localmente Lipschitz en ese punto, ya que la continuidad de $f'(x)$ asegura que $|f'(x)|$ está acotada por una constante $k$ en una vecindad de $x_0$, lo que implica que $f(x)$ satisface la condición de Lipschitz con $L = k$.

- La función $f(x) = x^{1/3}$ no es localmente Lipschitz en $x = 0$, ya que

  $$
  f'(x) = \frac{1}{3x^{2/3}} \rightarrow \infty \ \text{cuando} \ x\rightarrow 0
  $$

En general, si para $t \in J \subset \mathbb{R}$ y $\vec{x}$ en un dominio $D \subset \mathbb{R}^n$,  $\vec{f}(t; \vec{x})$ y todas sus derivadas parciales $(\partial f_i(t; \vec{x}) /\partial x_j)$ son continuas, entonces $\vec{f}(t; \vec{x})$ es localmente Lipschitz en $\vec{x}$ en $J \times D$.

> **Lema.** Sea $\vec{f}(t; \vec{x})$ una función continua a tramos en $t$ y localmente Lipschitz en $\vec{x}$ en el punto $\vec{x}_0$, para toda $t \in [t_0, t_1]$. Entonces, existe $\delta > 0$ tal que la ecuación diferencial $\dot{\vec{x}} = \vec{f}(t; \vec{x})$, con $\vec{x}(t_0) = \vec{x}_0$ tiene una solución única en $[t_0, t_0 + \delta]$, que se denotará como
>
> $$
> \vec{x} (t) = \varphi (t; t_0; \vec{x}_0)
> $$
>
> [3, cap. 3]

Sin la condición local de Lipschitz no se puede asegurar la unicidad de la solución.

> **Ejemplo.** La ecuación diferencial
>
> $$
> \dot{x} = x^{1/3}
> $$
>
> con la condición inicial $x(0)=0$, tiene más de una solución; por ejemplo,
>
> $$
> x_1(t) = \left(\frac{2t}{3}\right)^{3/2} \qquad \text{y} \qquad x_2(t) = 0
> $$
>
> (La primera se obtiene utilizando separación de variables). Esto se debe a que $f(x)=x^{1/3}$ no es localmente Lipschitz en $x_0=0$.

El lema es un resultado local porque garantiza la existencia y unicidad de la solución en un intervalo $[t_0, t_0 + \delta]$, el cual podría no incluir un intervalo dado $[t_0, t_1]$. De hecho la solución puede cesar de existir después de cierto tiempo.

> **Ejemplo.** En la ecuación diferencial
>
> $$
> \dot{x} = -x^2
> $$
>
> $f(x) = -x^2$ es localmente Lipschitz para todo $x$.
>
> $$
> \text{Tomando} \ x(0)=-1 \Rightarrow x(t)=\frac{1}{t-1} \Rightarrow \lim_{t\rightarrow1^-} x(t) =-\infty
> $$
>
> Se verifica que la solución tiene un tiempo de escape finito en $t = 1$.

## Existencia global y unicidad de soluciones

> **Definición.** **Función Globalmente Lipschitz**: Una función $\vec{f}(t; \vec{x})$ es globalmente Lipschitz en $\vec{x}$ si
>
> $$
> \lVert \vec{f}(t;\vec{x})-\vec{f}(t;\vec{y})\rVert \leq L\lVert \vec{x}-\vec{y}\rVert, \ L>0
> $$
>
> para toda $\vec{x},\vec{y}\in\mathbb{R}^n$ con la misma constante de Lipschitz $L$.
>
> Si $\vec{f}(t; \vec{x})$ y sus derivadas parciales $(\partial f_i(t; \vec{x}) /\partial x_j)$ son continuas para toda $\vec{x} \in \mathbb{R}^n$, entonces $\vec{f}(t; \vec{x})$ es globalmente Lipschitz en $\vec{x}$ si y solo si las derivadas parciales $(\partial f_i(t; \vec{x}) /\partial x_j)$ son globalmente acotadas, uniformemente en $t$. [3, cap. 3]

$f(x) = -x^2$ es localmente Lipschitz para todo $x$, pero no globalmente Lipschitz porque $f'(x) = -2x$ no está acotada globalmente.

> **Lema.** Sea $\vec{f}(t; \vec{x})$ una función continua a tramos en $t$ y globalmente Lipschitz en $\vec{x}$ para toda $t \in [t_0, t_1]$. Entonces, la ecuación diferencial $\dot{\vec{x}} = \vec{f} (t; \vec{x})$, con $\vec{x}(t_0) = \vec{x}_0$, tiene una solución única en $[t_0, t_1]$. [3, cap. 3]

La condición global de Lipschitz es satisfecha por sistemas lineales de la forma

$$
\dot{\vec{x}} = A(t) \vec{x} + \vec{g} (t)
$$

si $A(t)$ está acotada, pero es una condición muy restrictiva para sistemas no lineales.

Existen otros teoremas de existencia global de soluciones que son menos restrictivos. Sin embargo, los conceptos presentados son suficientes para ofrecer un panorama global del problema.

## Ejercicios resueltos

### Ejercicio 1: cuestionario sobre existencia, unicidad y variables de estado

> **1.** ¿Qué significa que la ecuación diferencial sea un campo vectorial?

Una EDO $\dot{\vec{x}} = \vec{f}(t, \vec{x})$ asigna a cada punto $(t, \vec{x})$ un vector: la velocidad (o la pendiente) que debe tener ahí cualquier solución que pase por ese punto. La función $\vec{f}$ es, por lo tanto, un campo vectorial, y resolver la EDO equivale a encontrar las curvas que en cada uno de sus puntos son tangentes al campo (sus trayectorias o curvas integrales). Los métodos numéricos siguen ese campo paso a paso.

> **2.** Dadas las siguientes funciones, argumente si son localmente Lipschitz en $x$ en el intervalo proporcionado.

Una función es Lipschitz en un conjunto si existe $L$ tal que $\lvert f(x) - f(y) \rvert \le L\lvert x - y \rvert$; cuando $f$ es derivable, basta con que $\lvert f'(x) \rvert$ esté acotada en el conjunto.

- $f(x) = \lvert x \rvert$ en $[-1, 1]$: **sí**. Aunque no es derivable en $x = 0$, sus pendientes son $f'(x) = -1$ para $x < 0$ y $f'(x) = 1$ para $x > 0$, y por la desigualdad del triángulo $\big\lvert \lvert x \rvert - \lvert y \rvert \big\rvert \le \lvert x - y \rvert$, con $L = 1$.
- $f(x) = \sqrt{x}$ en $[0, 1)$: **no**. $f'(x) = \dfrac{1}{2\sqrt{x}} \to \infty$ cuando $x \to 0^+$; por ejemplo, $\dfrac{\lvert \sqrt{x} - \sqrt{0} \rvert}{\lvert x - 0 \rvert} = \dfrac{1}{\sqrt{x}}$ no está acotado cerca de $0$.
- $f(x) = x^3$ en $(1, 2)$: **sí**. $\lvert f'(x) \rvert = 3x^2 < 12$, así que $L = 12$.
- $f(x) = e^x$ en $(-10, 10)$: **sí**. $\lvert f'(x) \rvert = e^x < e^{10}$, así que $L = e^{10}$.

> **3.** ¿Cuáles de las siguientes funciones son globalmente Lipschitz (en todo $\mathbb{R}$)?

- $f(x) = \operatorname{sen}(x)$: **sí**, $\lvert \cos(x) \rvert \le 1$, con $L = 1$.
- $f(x) = x^3$: **no**, $3x^2$ no está acotada en $\mathbb{R}$.
- $f(x) = \arctan(x)$: **sí**, $\left\lvert \dfrac{1}{1 + x^2} \right\rvert \le 1$, con $L = 1$.
- $f(x) = e^x$: **no**, su derivada $e^x$ crece sin límite cuando $x \to \infty$. Es localmente Lipschitz (en cualquier intervalo acotado), pero no globalmente.

> **4.** ¿Qué significa existencia y unicidad de soluciones?

Para el problema de valor inicial $\dot{\vec{x}} = \vec{f}(t, \vec{x})$, $\vec{x}(t_0) = \vec{x}_0$, **existencia** significa que hay al menos una función que satisface la ecuación y la condición inicial en algún intervalo que contiene a $t_0$; **unicidad** significa que esa función es la única. El teorema de existencia y unicidad (Picard-Lindelöf) garantiza ambas si $\vec{f}$ es continua en $t$ y localmente Lipschitz en $\vec{x}$; si además es globalmente Lipschitz, la solución existe en todo el intervalo de interés.

> **5.** ¿Por qué es importante analizar la existencia y unicidad de una solución?

Porque un método numérico siempre produce números, aunque el problema no tenga solución o tenga varias. Si la solución no existe en todo el intervalo (por ejemplo, $\dot{x} = x^2$, $x(0) = 1$, cuya solución $x = \frac{1}{1 - t}$ se va a infinito en $t = 1$), los valores calculados después de ese punto no tienen sentido; y si no es única, el método puede seguir cualquiera de las soluciones según el redondeo o el tamaño de paso. Además, en un modelo físico la unicidad expresa que el sistema es determinista: las mismas condiciones iniciales producen el mismo comportamiento.

> **6.** ¿Existe solución única de las ecuaciones diferenciales en el intervalo proporcionado?
>
> a) $\dot{x} - \operatorname{sen}(x) = 0$, $x(0) = 0$, en el intervalo $t \in [0, 2\pi]$.
>
> b) $y' - \sqrt{y} = 0$, $y(0) = 0$, en el intervalo $x \in [0, 1]$.

a) **Sí.** $f(x) = \operatorname{sen}(x)$ es globalmente Lipschitz ($L = 1$), así que la solución existe y es única en todo el intervalo: es $x(t) = 0$.

b) **No.** $f(y) = \sqrt{y}$ no es Lipschitz en $y = 0$, de modo que el teorema no garantiza la unicidad, y en efecto hay más de una solución: $y(x) = 0$ y $y(x) = \dfrac{x^2}{4}$ cumplen la ecuación y la condición inicial.

> **7.** Clasifique y represente en variables de estado las siguientes ecuaciones diferenciales sujetas a condiciones iniciales.
>
> a) $5\dfrac{\mathrm{d}^2P}{\mathrm{d}T^2} - P^2T\dfrac{\mathrm{d}P}{\mathrm{d}T} - 2\operatorname{sen}(T) = 0$, con $P(0) = 1$, $\left.\dfrac{\mathrm{d}P}{\mathrm{d}T}\right|_{T=0} = 2$.
>
> b) $-3t\dddot{x} + e^{-t}\ddot{x} + \dot{x} + \operatorname{sen}(t)x - 4\cos(tx) = 0$, con $\ddot{x}(1) = 0$, $\dot{x}(1) = 0$, $x(1) = 2$.

**a) Clasificación:** EDO, orden 2, grado 1, no lineal (por el producto $P^2\,\frac{\mathrm{d}P}{\mathrm{d}T}$).

Variable dependiente $P$, variable independiente $T$ (se renombra $t = T$). Como el orden es 2, se definen dos variables de estado, $x_1 = P$ y $x_2 = P'$, y se despeja la derivada de mayor orden:

$$
P'' = \frac{1}{5}\left(P^2TP' + 2\operatorname{sen}(T)\right)
\quad\Longrightarrow\quad
\begin{cases}
\dot{x}_1 = x_2, \\
\dot{x}_2 = \dfrac{1}{5}\left(x_1^2\,t\,x_2 + 2\operatorname{sen}(t)\right),
\end{cases}
$$

$$
\dot{\vec{x}} = \begin{bmatrix} x_2 \\ \dfrac{1}{5}\left(x_1^2\,t\,x_2 + 2\operatorname{sen}(t)\right) \end{bmatrix} = \vec{f}(t, \vec{x}),
\qquad
\vec{x}_0 = \begin{bmatrix} P(0) \\ P'(0) \end{bmatrix} = \begin{bmatrix} 1 \\ 2 \end{bmatrix}, \quad t_0 = 0.
$$

**b) Clasificación:** EDO, orden 3, grado 1, no lineal (por el término $\cos(tx)$).

Con $x_1 = x$, $x_2 = \dot{x}$ y $x_3 = \ddot{x}$, se despeja la derivada de mayor orden:

$$
\dddot{x} = \frac{1}{3t}\left(e^{-t}\ddot{x} + \dot{x} + \operatorname{sen}(t)x - 4\cos(tx)\right)
\quad\Longrightarrow\quad
\dot{\vec{x}} = \begin{bmatrix} x_2 \\ x_3 \\ \dfrac{1}{3t}\left(e^{-t}x_3 + x_2 + \operatorname{sen}(t)x_1 - 4\cos(tx_1)\right) \end{bmatrix},
$$

$$
\vec{x}_0 = \begin{bmatrix} x(1) \\ \dot{x}(1) \\ \ddot{x}(1) \end{bmatrix} = \begin{bmatrix} 2 \\ 0 \\ 0 \end{bmatrix}, \quad t_0 = 1.
$$

## Referencias

1.  R. Iriarte V. Balderrama, *Métodos numéricos*. Trillas, México, 2007.

2.  D. G. Zill, *Ecuaciones diferenciales con aplicaciones de modelado*. 9.<sup>a</sup> ed., Cengage Learning, México, 2009.

3.  H. K. Khalil, *Nonlinear Systems*. 3.<sup>a</sup> ed., Prentice Hall, Upper Saddle River, NJ, 2002.

4.  R. L. Burden y J. D. Faires, *Análisis numérico*. 7.<sup>a</sup> ed., Thomson, México, 2002.
