---
number: 6
title: "Método de Krylov"
description: "Coeficientes del polinomio característico con el método de Krylov y sus raíces."
---
Basado en el **Teorema de Cayley-Hamilton** (toda matriz satisface su propia ecuación característica $P(A) = 0$). Permite obtener los coeficientes $b_i$ de la ecuación característica de forma directa mediante vectores auxiliares.

**Planteamiento matricial:**
$$\begin{bmatrix} A^{n-1}\vec{y} & A^{n-2}\vec{y} & \dots & A\vec{y} & \vec{y} \end{bmatrix} \vec{b} = -A^n\vec{y}$$

Donde $\vec{b} = [b_1, b_2, \dots, b_n]^T$ son los coeficientes del polinomio característico:
$$\lambda^n + b_1\lambda^{n-1} + b_2\lambda^{n-2} + \dots + b_n = 0$$

```python
import numpy as np

#Matriz A
A = np.array([[10.0, -1.0,  2.0,  0.0],
              [-1.0, 11.0, -1.0,  3.0],
              [ 2.0, -1.0, 10.0, -1.0],
              [ 0.0,  3.0, -1.0,  8.0]])
n=len(A)

#Vector inicial y (cualquier vector no nulo; aquí, el primer vector canónico)
y=np.zeros(n)
y[0]=1

#Vectores y, Ay, A^2 y, ..., A^n y
v=[y]
for k in range(n):
    v.append(np.matmul(A,v[k]))

#Sistema [A^(n-1)y  A^(n-2)y  ...  Ay  y] b = -A^n y
M=np.column_stack([v[k] for k in range(n-1,-1,-1)])
coef=np.linalg.solve(M,-v[n])

print("Matriz del sistema [A^(n-1)y ... Ay y]:")
print(M)
print(f"\nVector -A^n y: {-v[n]}")
print(f"\nCoeficientes b1, ..., bn: {np.round(coef,6)}")

#Polinomio característico: lambda^n + b1 lambda^(n-1) + ... + bn = 0
p=np.concatenate(([1.0],coef))
print(f"Polinomio característico: {np.round(p,6)}")
print(f"Comparación con numpy.poly: {np.round(np.poly(A),6)}")

#Los valores característicos son las raíces del polinomio
print(f"\nValores característicos (raíces del polinomio): {np.round(np.sort(np.roots(p)),5)}")
```

```output
Matriz del sistema [A^(n-1)y ... Ay y]:
[[ 1.155e+03  1.050e+02  1.000e+01  1.000e+00]
 [-4.140e+02 -2.300e+01 -1.000e+00  0.000e+00]
 [ 6.480e+02  4.100e+01  2.000e+00  0.000e+00]
 [-1.500e+02 -5.000e+00  0.000e+00  0.000e+00]]

Vector -A^n y: [-13260.   6807.  -9354.   3090.]

Coeficientes b1, ..., bn: [  -39.   552. -3357.  7395.]
Polinomio característico: [ 1.000e+00 -3.900e+01  5.520e+02 -3.357e+03  7.395e+03]
Comparación con numpy.poly: [ 1.000e+00 -3.900e+01  5.520e+02 -3.357e+03  7.395e+03]

Valores característicos (raíces del polinomio): [ 5.96403  8.14344 10.81906 14.07348]
```
