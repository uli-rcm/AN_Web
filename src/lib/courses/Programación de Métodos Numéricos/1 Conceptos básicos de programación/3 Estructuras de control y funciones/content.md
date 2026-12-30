---
number: 3
title: "Estructuras de control y funciones"
description: "Condicionales if-elif-else, ciclos for con range y break, y definición de funciones."
---
## Condicional If-Else

Con `if` se ejecuta un bloque de instrucciones solo si se cumple una condición; el bloque de `else` se ejecuta en caso contrario. El siguiente programa usa el discriminante de $ax^2+bx+c=0$ para saber si sus raíces son reales:

```python
a, b, c = 1, -2, -3
d = b**2 - 4*a*c        #Discriminante
if d >= 0:
    print("Las raíces son reales")
else:
    print("Las raíces son complejas")
```

```output
Las raíces son reales
```

Con `elif` se agregan más condiciones, que se revisan en orden; en cuanto una se cumple, las demás ya no se evalúan:

```python
animal = "perro"

if animal == "perro":
    print("El perro ladra")
    #Comentario
    print("Hola")
elif animal == "gato":
    print("El gato maulla")
elif animal == "caballo":
    print("El caballo relincha")
elif animal == "gato":
    print("El gato jajajaj") #Esto nunca se va a imprimir, porque este caso ya está considerado en un caso previo
else:
    print("No sé qué sonido hace ese animal :(")
```

```output
El perro ladra
Hola
```

## Ciclo For y break

```python
range(5)
```

```output
range(0, 5)
```

```python
for i in range(5):
    print(i)
```

```output
0
1
2
3
4
```

```python
for i in range(1,10):
    print(i)
```

```output
1
2
3
4
5
6
7
8
9
```

```python
for i in range(2,12,3):
    print(i)
```

```output
2
5
8
11
```

```python
for i in range(100):
    print(i)
    if i==8:
        break
```

```output
0
1
2
3
4
5
6
7
8
```

```python
for i in range(2,100,3):
    print(i)
    if i==11:
        break
```

```output
2
5
8
11
```

Las funciones permiten agrupar bloques de código para que puedan ser reutilizados mediante la palabra reservada `def`.

```python
def suma(a,b):
    return a+b

print(suma(2,2))
c=suma(1,2)
print(c)
suma(2,3)
```

```output
4
3
```

```output
5
```

A continuación, un ejemplo que define una función para calcular el peralte de equilibrio $h$ (mm) de una vía férrea, dada la velocidad $V$ (km/h) y el radio de la curva $R$ (m):
$$ h_e = 11.8\frac{V^2}{R} $$

```python
def peralte(V,R):
    he = 11.8*V**2/R
    print(f"El peralte de equilibrio para un tren con velocidad {V} km/h en una curva de radio {R} m es: {he} mm")

peralte(100, 800)
```

```output
El peralte de equilibrio para un tren con velocidad 100 km/h en una curva de radio 800 m es: 147.5 mm
```
