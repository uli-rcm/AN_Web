---
number: 2
title: "Matrices y sistemas de ecuaciones lineales"
description: "Representación matricial de sistemas de ecuaciones lineales."
hasVideo: true
videoLink: "https://www.youtube.com/embed/TcmFZdagV08"
---
## Motivación

### Sistemas de ecuaciones en ingeniería

En diversas áreas de la ingeniería, se pueden obtener relaciones entre variables, de tal forma que no es inmediata la obtención del valor de una en particular, es decir, se forman sistemas de ecuaciones.

- **Ejemplo**: Determine la corriente que circula por cada resistencia del circuito, si $R_1 = 1\,[\Omega]$, $R_2 = 4\,[\Omega]$, $R_3 = 2\,[\Omega]$, $V_A = 10\,[\mathrm{V}]$ y $V_B = 5\,[\mathrm{V}]$.

![Sistemas de ecuaciones en ingeniería](/course-images/analisis-numerico/tema-3/2/circuito.JPG)

### Solución ejemplo

Utilizando las leyes de Kirchhoff en el circuito, se forma el siguiente sistema de ecuaciones:

$$
\begin{split}
    R_1i_1 + R_3i_3 &= V_A, \\
    R_2i_2 + R_3i_3 &= V_B, \\
    i_1 + i_2 - i_3 &= 0,
    \end{split}
$$

el cual se puede expresar matricialmente de la siguiente manera

$$
\left[\begin{array}{ccc|c}
    R_1 & 0 & R_3 & V_A \\
    0 & R_2 & R_3 & V_B \\
    1 & 1 & -1 & 0
    \end{array}\right].
$$

## Matrices y sistemas de ecuaciones

![Matrices y sistemas de ecuaciones](/course-images/analisis-numerico/tema-3/2/sisec.JPG)

> **Teorema.** Se obtiene una matriz equivalente si se aplica alguna de las siguientes operaciones elementales:
>
> 1.  Se intercambian dos renglones.
>
> 2.  Se multiplica o divide un renglón por una constante diferente de cero.
>
> 3.  Se multiplica un renglón por un escalar y se suma a otro renglón.
>
> [2, cap. 6]

### Clasificación de sistemas de ecuaciones

1.  **Sistema compatible**. El sistema de ecuaciones tiene solución.

    1.  **Compatible determinado**: Solución única.  
        ![Clasificación de sistemas de ecuaciones](/course-images/analisis-numerico/tema-3/2/cd.jpg)

    2.  **Compatible indeterminado**: Infinitas soluciones.  
        ![Clasificación de sistemas de ecuaciones](/course-images/analisis-numerico/tema-3/2/ci.jpg)

2.  **Sistema incompatible**. El sistema de ecuaciones no tiene solución.

    ![Clasificación de sistemas de ecuaciones](/course-images/analisis-numerico/tema-3/2/incompatible.jpg)

<!-- -->

1.  **Sistema homogéneo**. El vector de términos independientes es igual al vector nulo. Estos sistemas siempre son compatibles porque al menos admiten la solución trivial (el valor de todas las incógnitas es igual a cero). Ejemplo:

    $$
    \left[\begin{array}{ccc|c}
            1 & 0 & 2 & 0 \\
            0 & 4 & -2 & 0 \\
            1 & -1 & -1 & 0
            \end{array}\right]
    $$

2.  **Sistema no homogéneo**. El vector de términos independientes es diferente del vector nulo. Ejemplo:

    $$
    \left[\begin{array}{ccc|c}
            1 & 0 & 2 & 10 \\
            0 & 4 & -2 & -5 \\
            1 & -1 & -1 & 0
            \end{array}\right]
    $$

### Eliminación de Gauss simple

![Eliminación de Gauss simple](/course-images/analisis-numerico/tema-3/2/gauss.JPG)

Fuente: [3, fig. 9.3].

## Referencias

1.  R. Iriarte V. Balderrama, *Métodos numéricos*. Trillas, México, 2007.

2.  R. L. Burden y J. D. Faires, *Análisis numérico*. 7.<sup>a</sup> ed., Thomson, México, 2002.

3.  S. C. Chapra y R. P. Canale, *Métodos numéricos para ingenieros*. 7.<sup>a</sup> ed., McGraw-Hill Interamericana, México, 2015.

4.  S. I. Grossman y J. J. Flores Godoy, *Álgebra lineal*. 7.<sup>a</sup> ed., McGraw-Hill, México, 2012.
