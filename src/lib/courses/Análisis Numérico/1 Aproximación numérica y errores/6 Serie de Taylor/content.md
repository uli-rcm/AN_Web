---
number: 6
title: "Polinomios de Taylor"
description: "Aproximación de funciones mediante polinomios de Taylor, con un ejemplo resuelto."
hasVideo: true
videoLink: "https://www.youtube.com/embed/7cqVVWmHvbY"
---
## Polinomios de Taylor

Las funciones más sencillas dentro de las matemáticas son los polinomios, por ello se han desarrollado métodos para aproximar funciones suficientemente derivables a través de ellos. La serie de Taylor es una técnica que permite realizar dicha aproximación y esta puede obtenerse a través de la siguiente expresión:

$$
p(x) = \sum_{k=0}^{n} \frac{f^{(k)}(a)}{k!}(x-a)^k.
$$

Esta última expresión recibe el nombre de *polinomio de Taylor de grado $n$* generado por $f(x)$ en el punto $a$.

Para representarlo se establece la siguiente notación:

$$
p(x)=T_n[f(x;a)],
$$

donde $T_n$ se denomina *operador de Taylor* y significa que $p(x)$ es el polinomio de Taylor de $n$-ésimo grado de la función $f(x)$ en el entorno del punto $x=a$.

## Ejemplo

**Problema:** Obtenga los polinomios de Taylor de primer y tercer grado de la función $f(x)=\cos(x)$, en el entorno del punto $x=\frac{\pi}{2}$.  
**Solución:**  
Primero tienen que obtenerse las derivadas de la función y evaluarlas en $x=\frac{\pi}{2}$; dicha información puede colocarse tabularmente como se muestra en la siguiente tabla.

| $n$ |       $f^{(n)}(x)$       |         $f^{(n)}(\frac{\pi}{2})$          |
|:---:|:------------------------:|:-----------------------------------------:|
|  0  |        $\cos(x)$         |         $\cos(\frac{\pi}{2}) = 0$         |
|  1  | $-\operatorname{sen}(x)$ | $-\operatorname{sen}(\frac{\pi}{2}) = -1$ |
|  2  |        $-\cos(x)$        |        $-\cos(\frac{\pi}{2}) = 0$         |
|  3  | $\operatorname{sen}(x)$  |  $\operatorname{sen}(\frac{\pi}{2}) = 1$  |

Por lo que ya pueden formarse los polinomios de Taylor solicitados.  
**Para el de primer grado se obtiene lo siguiente:**

$$
T_1\left[f\left(x;\frac{\pi}{2}\right)\right] = \sum_{k=0}^{1} \frac{f^{(k)}(\frac{\pi}{2})}{k!}\left(x-\frac{\pi}{2}\right)^k,
$$

$$
T_1\left[f\left(x;\frac{\pi}{2}\right)\right] = \frac{\cancelto{0}{f^{(0)}(\frac{\pi}{2})}}{0!}\left(x-\frac{\pi}{2}\right)^0 + \frac{f^{(1)}(\frac{\pi}{2})}{1!}\left(x-\frac{\pi}{2}\right)^1 = -\left(x-\frac{\pi}{2}\right),
$$

$$
\boxed{T_1\left[f\left(x;\frac{\pi}{2}\right)\right] = - x + \frac{\pi}{2}.}
$$

**Realizando la expansión para el polinomio de tercer grado, se obtiene:**

$$
T_3\left[f\left(x;\frac{\pi}{2}\right)\right] = \sum_{k=0}^{3} \frac{f^{(k)}(\frac{\pi}{2})}{k!}\left(x-\frac{\pi}{2}\right)^k,
$$

$$
T_3\left[f\left(x;\frac{\pi}{2}\right)\right] = T_1\left[f\left(x;\frac{\pi}{2}\right)\right] + \frac{\cancelto{0}{f^{(2)}(\frac{\pi}{2})}}{2!}\left(x-\frac{\pi}{2}\right)^2 + \frac{f^{(3)}(\frac{\pi}{2})}{3!}\left(x-\frac{\pi}{2}\right)^3,
$$

$$
T_3\left[f\left(x;\frac{\pi}{2}\right)\right] = - x + \frac{\pi}{2} + \frac{1}{6}\left(x-\frac{\pi}{2}\right)^3,
$$

$$
T_3\left[f\left(x;\frac{\pi}{2}\right)\right] = - x + \frac{\pi}{2} + \frac{1}{6}\left( x^3 -\frac{3\pi}{2}x^2 + \frac{3\pi^2}{4}x - \frac{\pi^3}{8} \right),
$$

$$
\boxed{T_3\left[f\left(x;\frac{\pi}{2}\right)\right] = \frac{1}{6}x^3 -\frac{\pi}{4}x^2 + \left( \frac{\pi^2}{8} - 1 \right)x - \frac{\pi^3}{48} + \frac{\pi}{2}.}
$$

$\blacksquare$

## Referencias

1.  R. Iriarte V. Balderrama, *Métodos numéricos*. Trillas, México, 2007.

2.  R. L. Burden y J. D. Faires, *Análisis numérico*. 7.<sup>a</sup> ed., Thomson, México, 2002.

3.  S. C. Chapra y R. P. Canale, *Métodos numéricos para ingenieros*. 7.<sup>a</sup> ed., McGraw-Hill Interamericana, México, 2015.
