---
number: 1
title: "Solución numérica de ecuaciones diferenciales ordinarias (conceptos básicos)"
description: "Conceptos básicos de ecuaciones diferenciales ordinarias y método de la serie de Taylor."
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

## Referencias

1.  R. Iriarte V. Balderrama, *Métodos numéricos*. Trillas, México, 2007.

2.  D. G. Zill, *Ecuaciones diferenciales con aplicaciones de modelado*. 9.<sup>a</sup> ed., Cengage Learning, México, 2009.

3.  R. L. Burden y J. D. Faires, *Análisis numérico*. 7.<sup>a</sup> ed., Thomson, México, 2002.

4.  S. C. Chapra y R. P. Canale, *Métodos numéricos para ingenieros*. 7.<sup>a</sup> ed., McGraw-Hill Interamericana, México, 2015.
