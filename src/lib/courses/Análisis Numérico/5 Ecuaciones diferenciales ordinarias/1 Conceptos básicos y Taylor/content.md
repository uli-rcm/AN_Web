---
number: 1
title: "Solución numérica de ecuaciones diferenciales ordinarias (conceptos básicos)"
description: "Conceptos básicos de ecuaciones diferenciales ordinarias y método de la serie de Taylor."
hasVideo: true
videoLink: "https://www.youtube.com/embed/9WDqr69mMLY"
---
## Motivación

- Desde el comienzo del curso de Análisis Numérico se mencionó que los fenómenos estudiados por la ingeniería se pueden representar mediante modelos matemáticos.

- En algunos de los casos, los modelos matemáticos se reducen a una ecuación diferencial cuya solución es una función que representa el comportamiento del fenómeno.

- La solución de ecuaciones diferenciales no es, en general, un problema sencillo, pero se facilita en buena medida gracias a los métodos numéricos, los cuales permiten la utilización de equipo de cómputo.

## Conceptos básicos

- ****Ecuación diferencial (ED)****: es una ecuación que relaciona dos o más variables en términos de derivadas o diferenciales.

- ****Ecuación diferencial ordinaria (EDO)****: es aquella en la que existe solamente una variable independiente, por lo tanto sus derivadas serán totales.

- ****Ecuación diferencial parcial (EDP)****: es aquella en la que existen dos o más variables independientes, por lo que sus derivadas serán parciales.

- ****Orden de una ED****: es el orden de la derivada de mayor orden que aparece en la ecuación.

<!-- -->

- ****Grado de una ED****: es el exponente de la derivada de mayor orden que se encuentra en la ecuación diferencial, siempre y cuando la ecuación esté en forma polinómica (para $y$ y sus derivadas), de no ser así se considera que no tiene grado.

- ****Solución de una ED****: es una función que no contiene derivadas o integrales de funciones y que verifica idénticamente la ecuación diferencial (revise existencia y unicidad). **Ejemplo**.

  $$
  \begin{split}
      y'(x)-\operatorname{sen}(x) &= 0, \\
      y'(x) &= \operatorname{sen}(x), \quad \frac{\mathrm{d}y}{\mathrm{d}x}=\operatorname{sen}(x), \\
      \int \mathrm{d}y &= \int \operatorname{sen}(x) \,\mathrm{d}x
      \end{split}
  $$
  $$
  \boxed{y(x) = -\cos(x) + C} \ \leftarrow {\color{red}{\text{Familia de soluciones}}}
  $$

<!-- -->

- ****Ecuación diferencial lineal****: una ecuación diferencial es lineal cuando la variable dependiente y todas sus derivadas aparecen a la primera potencia, sin productos entre ellas, y sus coeficientes dependen solo de la variable independiente (su espacio de soluciones es afín). Matemáticamente tiene la siguiente estructura:

  $$
  a_n(x)y^{(n)}+a_{n-1}(x)y^{(n-1)}+ \dots +a_1(x)y'+a_0(x)y=g(x) \tag{1}
  $$

- ****Ecuación diferencial lineal homogénea****: una ecuación diferencial lineal es homogénea cuando en la expresión (1), $g(x)=0$. (Su espacio de soluciones es lineal).

## Ejemplos

### Ejemplos de clasificación de ED

Clasifique las siguientes ecuaciones diferenciales, con base en las definiciones previas.

- $y'(x)-\operatorname{sen}(x)=0$

  EDO, orden 1, grado 1, lineal, no homogénea.

- $\operatorname{sen}(x)y''- y' = y^2$

  EDO, orden 2, grado 1, no lineal.

- $y'''- \operatorname{sen}(x)y' = e^{x}y$

  EDO, orden 3, grado 1, lineal, homogénea.

- $\frac{\partial^2 u}{\partial x^2} + \frac{\partial^2 u}{\partial y^2} = f(x,y)$

  EDP, orden 2, grado 1, lineal, no homogénea.

## Método de la serie de Taylor

- El método de la serie de Taylor **no es un método numérico**, sino un método de aproximación de la solución de una EDO, cerca de la condición inicial.

- La solución de una EDO de cualquier orden, para un problema de condiciones iniciales, es una función $y(x)$ que verifica idénticamente la ecuación diferencial, y esta puede aproximarse por medio del polinomio de Taylor como:

  $$
  y(x)\approx T_n= \sum_{i=0}^{n}\frac{y^{(i)}(x_0)}{i!}(x-x_0)^i
  $$
  $$
  \boxed{y(x)\approx y(x_0) + y'(x_0)(x-x_0) + \dots + \frac{y^{(n)}(x_0)}{n!}(x-x_0)^n} \tag{2}
  $$

<!-- -->

- Las únicas incógnitas de la expresión (2) son los valores de $y(x_0)$, $y'(x_0)$, $\dots$, $y^{(n)}(x_0)$. Sin embargo, estos se pueden obtener con las condiciones iniciales y también con la misma ecuación diferencial.

- Para ello se despeja la derivada de mayor orden y se sustituyen las condiciones iniciales en la misma.

- Después, se deriva y se aplica el paso anterior, tantas veces como sea necesario para obtener todos los coeficientes $y^{(i)}(x_0)$.

## Ejercicios resueltos

### Ejercicio 1: solución analítica y polinomio de Taylor (opción múltiple)

> **Enunciado.** Obtenga la solución analítica de la siguiente ecuación diferencial; posteriormente, aproxime la solución empleando un polinomio de Taylor de segundo grado. Es importante recordar que la serie de Taylor no es un método numérico, sino un método de aproximación de la solución de una EDO cerca de la condición inicial.
>
> $$
> \frac{\mathrm{d}y}{\mathrm{d}x} - \left(0.2x - \cos(x)\right)y = 0, \qquad y(0) = 2, \qquad x_n = 1.0, \quad y_n = ?
> $$
>
> (a) 2.40 &nbsp; (b) 0.00 &nbsp; (c) 1.20 &nbsp; (d) 4.80

**Solución con el polinomio de Taylor.**

1. Se despeja la derivada: $\dfrac{\mathrm{d}y}{\mathrm{d}x} = \left(0.2x - \cos(x)\right)y$.

2. Se plantea el polinomio de segundo grado alrededor de $x_0 = 0$:

   $$
   y(x) \approx y(x_0) + y'(x_0)(x - x_0) + \frac{y''(x_0)}{2}(x - x_0)^2.
   $$

3. Se evalúa la EDO en la condición inicial:

   $$
   y'(x_0) = \left(0.2(0) - \cos(0)\right)(2) = -2.
   $$

4. Para $y''$ se deriva la EDO con respecto a $x$ (regla del producto):

   $$
   y''(x) = \left(0.2 + \operatorname{sen}(x)\right)y + \left(0.2x - \cos(x)\right)y',
   $$

   $$
   y''(x_0) = \left(0.2 + \operatorname{sen}(0)\right)(2) + \left(0.2(0) - \cos(0)\right)(-2) = 0.4 + 2 = 2.4.
   $$

5. Se sustituye:

   $$
   p_2(x) = 2 - 2x + \frac{2.4}{2}x^2 = 1.2x^2 - 2x + 2,
   \qquad
   \boxed{p_2(1.0) = 1.2}
   $$

**Resultado.** $y_n \approx p_2(1.0) = 1.2$: **respuesta (c)**.

**Solución analítica.** La ecuación es de variables separables:

$$
\int_2^{y} \frac{\mathrm{d}y}{y} = \int_0^{x} \left(0.2x - \cos(x)\right)\mathrm{d}x
\quad\Longrightarrow\quad
\ln(y) - \ln(2) = 0.1x^2 - \operatorname{sen}(x),
$$

$$
\boxed{y(x) = 2e^{0.1x^2 - \operatorname{sen}(x)}}, \qquad y(1.0) = 2e^{0.1 - \operatorname{sen}(1)} = 0.9528.
$$

El polinomio de Taylor ($1.2$) se aleja del valor exacto ($0.9528$) porque $x_n = 1$ ya no está cerca de la condición inicial.

> **Las otras opciones** corresponden a errores frecuentes: (a) se obtiene si se olvida dividir $y''(x_0)$ entre $2!$; (b), si solo se usa el polinomio de primer grado, $2 - 2x$; y (d), si se despeja mal la derivada y se usa $y' = -(0.2x - \cos(x))y$.

### Ejercicio 2: clasificación, solución analítica y tabla de errores

> **Enunciado.** Clasifique y obtenga la solución analítica de la siguiente ecuación diferencial. Posteriormente, aproxime la solución empleando un polinomio de Taylor de segundo grado y genere una tabla en la que aparezca el valor de $x$, el valor de la solución analítica, el valor de la aproximación de Taylor y el error, para el intervalo $x_0 \le x \le x_0 + 5h$ (considere $h = 0.5$).
>
> $$
> \frac{\mathrm{d}y}{\mathrm{d}x} - x - 2xy = 0, \qquad y(1) = 3.
> $$

**Clasificación.** EDO, orden 1, grado 1, lineal, no homogénea (al escribirla como $y' - 2xy = x$, el término independiente es $g(x) = x \neq 0$).

**Polinomio de Taylor.** Con $x_0 = 1$, $y_0 = 3$ y $y' = x + 2xy$:

$$
y'(1) = 1 + 2(1)(3) = 7, \qquad y'' = 1 + 2y + 2xy', \qquad y''(1) = 1 + 2(3) + 2(1)(7) = 21,
$$

$$
p_2(x) = 3 + 7(x - 1) + \frac{21}{2}(x - 1)^2
\quad\Longrightarrow\quad
\boxed{p_2(x) = 10.5x^2 - 14x + 6.5}
$$

**Solución analítica.** La ecuación también es separable: $y' = x(1 + 2y)$, así que

$$
\int_3^{y} \frac{\mathrm{d}y}{1 + 2y} = \int_1^{x} x\,\mathrm{d}x
\quad\Longrightarrow\quad
\frac{1}{2}\ln\left(\frac{1 + 2y}{7}\right) = \frac{x^2 - 1}{2}
\quad\Longrightarrow\quad
\boxed{y(x) = \frac{7e^{x^2 - 1} - 1}{2}}
$$

**Tabla** ($x_0 = 1$, $h = 0.5$):

| $x$ | $y$ analítica | $p_2(x)$ (Taylor) | Error $\lvert y - p_2 \rvert$ |
| :---: | :---: | :---: | :---: |
| $1.0$ | $3.0000$ | $3.0000$ | $0.0000$ |
| $1.5$ | $11.7162$ | $9.1250$ | $2.5912$ |
| $2.0$ | $69.7994$ | $20.5000$ | $49.2994$ |
| $2.5$ | $666.4819$ | $37.1250$ | $629.3569$ |
| $3.0$ | $10432.8530$ | $59.0000$ | $10373.8530$ |
| $3.5$ | $269079.2192$ | $86.1250$ | $268993.0942$ |

La aproximación de Taylor solo es buena muy cerca de $x_0 = 1$: la solución crece como $e^{x^2}$ y un polinomio de segundo grado no puede seguirla, por lo que el error crece rápidamente al alejarse de la condición inicial. Para obtener buenas aproximaciones en todo el intervalo se usan los métodos numéricos paso a paso (Euler, Runge-Kutta).

## Referencias

1.  R. Iriarte V. Balderrama, *Métodos numéricos*. Trillas, México, 2007.

2.  D. G. Zill, *Ecuaciones diferenciales con aplicaciones de modelado*. 9.<sup>a</sup> ed., Cengage Learning, México, 2009.

3.  R. L. Burden y J. D. Faires, *Análisis numérico*. 7.<sup>a</sup> ed., Thomson, México, 2002.

4.  S. C. Chapra y R. P. Canale, *Métodos numéricos para ingenieros*. 7.<sup>a</sup> ed., McGraw-Hill Interamericana, México, 2015.
