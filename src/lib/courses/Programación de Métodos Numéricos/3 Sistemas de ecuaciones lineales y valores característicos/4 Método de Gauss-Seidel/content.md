---
number: 4
title: "Método de Gauss-Seidel"
description: "Programación del método iterativo de Gauss-Seidel y comparación con Jacobi."
---
Es un método iterativo similar a Jacobi, con la ventaja de que utiliza de inmediato los valores $x_i^{(k+1)}$ recién calculados dentro de la misma iteración, acelerando la convergencia.

**Ecuaciones de actualización:**
$$x_i^{(k+1)} = \frac{1}{a_{ii}} \left( b_i - \sum_{j=1}^{i-1} a_{ij} x_j^{(k+1)} - \sum_{j=i+1}^{n} a_{ij} x_j^{(k)} \right)$$

```python
import numpy as np

A = np.array([[10.0, -1.0,  2.0,  0.0],
              [-1.0, 11.0, -1.0,  3.0],
              [ 2.0, -1.0, 10.0, -1.0],
              [ 0.0,  3.0, -1.0,  8.0]])
b = np.array([6.0, 25.0, -11.0, 15.0])

print(f"A =\n{A}")
print(f"b = {b}^T")
n=len(A) #Devuelve el tamaño de la primera dimensión
print(f"Es un sistema de {n}x{n}\n")
x0=0.0*np.zeros(n) #Condición inicial

#Gauss-Seidel
maxIter=50
epsilon=1e-4
for k in range(maxIter):
    xi=np.copy(x0)
    for i in range(n):
        s=0
        for j in range(n):
            if j!=i:
                s=s+A[i,j]*xi[j]
        xi[i]=(1/A[i,i])*(b[i]-s)
    e=np.linalg.norm(xi-x0, np.inf) #Norma infinito
    print(f"x{k+1} = {np.round(xi,5)}^T, e = {e:.2e}")
    if e<epsilon:
        break
    x0=np.copy(xi)
    
print(f"\nLa solución es x = {np.round(xi,4)}^T, y se obtuvo con {k+1} iteraciones")
```

```output
A =
[[10. -1.  2.  0.]
 [-1. 11. -1.  3.]
 [ 2. -1. 10. -1.]
 [ 0.  3. -1.  8.]]
b = [  6.  25. -11.  15.]^T
Es un sistema de 4x4

x1 = [ 0.6      2.32727 -0.98727  0.87886]^T, e = 2.33e+00
x2 = [ 1.03018  2.03694 -1.01446  0.98434]^T, e = 4.30e-01
x3 = [ 1.00659  2.00356 -1.00253  0.99835]^T, e = 3.34e-02
x4 = [ 1.00086  2.0003  -1.00031  0.99985]^T, e = 5.72e-03
x5 = [ 1.00009  2.00002 -1.00003  0.99999]^T, e = 7.70e-04
x6 = [ 1.00001  2.      -1.       1.     ]^T, e = 8.29e-05

La solución es x = [ 1.  2. -1.  1.]^T, y se obtuvo con 6 iteraciones
```
