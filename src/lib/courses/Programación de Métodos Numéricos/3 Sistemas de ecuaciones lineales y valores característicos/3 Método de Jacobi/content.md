---
number: 3
title: "Método de Jacobi"
description: "Programación del método iterativo de Jacobi con criterio de paro por la norma infinito."
---
Es un método iterativo de aproximaciones sucesivas donde la matriz $A$ se descompone como $A = D + R$. 

**Fórmula de recurrencia vectorial:**
$$\vec{x}^{(k+1)} = D^{-1}\vec{b} - D^{-1}R\vec{x}^{(k)}$$

**Componentes escalares:**
$$x_i^{(k+1)} = \frac{1}{a_{ii}} \left( b_i - \sum_{j \neq i} a_{ij} x_j^{(k)} \right)$$

*Convergencia:* Garantizada si la matriz es estrictamente diagonal dominante: $\vert{}a_{ii}\vert{} > \sum_{j \neq i} \vert{}a_{ij}\vert{}$. El criterio de paro utiliza normas vectoriales, como la norma infinito: $\Vert{}\vec{x}^{(k+1)} - \vec{x}^{(k)}\Vert{}_\infty \leq \epsilon$.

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

#Jacobi
maxIter=50
epsilon=1e-4
for k in range(maxIter):
    xi=np.copy(x0)
    for i in range(n):
        s=0
        for j in range(n):
            if j!=i:
                s=s+A[i,j]*x0[j]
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

x1 = [ 0.6      2.27273 -1.1      1.875  ]^T, e = 2.27e+00
x2 = [ 1.04727  1.71591 -0.80523  0.88523]^T, e = 9.90e-01
x3 = [ 0.93264  2.05331 -1.04934  1.13088]^T, e = 3.37e-01
x4 = [ 1.0152   1.9537  -0.96811  0.97384]^T, e = 1.57e-01
x5 = [ 0.98899  2.01141 -1.01029  1.02135]^T, e = 5.77e-02
x6 = [ 1.0032   1.99224 -0.99452  0.99443]^T, e = 2.69e-02
x7 = [ 0.99813  2.00231 -1.00197  1.00359]^T, e = 1.01e-02
x8 = [ 1.00063  1.99867 -0.99904  0.99889]^T, e = 4.71e-03
x9 = [ 0.99967  2.00045 -1.00037  1.00062]^T, e = 1.78e-03
x10 = [ 1.00012  1.99977 -0.99983  0.99979]^T, e = 8.33e-04
x11 = [ 0.99994  2.00008 -1.00007  1.00011]^T, e = 3.23e-04
x12 = [ 1.00002  1.99996 -0.99997  0.99996]^T, e = 1.49e-04
x13 = [ 0.99999  2.00002 -1.00001  1.00002]^T, e = 5.96e-05

La solución es x = [ 1.  2. -1.  1.]^T, y se obtuvo con 13 iteraciones
```
