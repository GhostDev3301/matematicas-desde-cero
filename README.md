# Matemáticas desde cero

Curso interactivo en español, de aritmética a ecuaciones diferenciales. Tiene 164 temas en 9 módulos.

Cada tema trae una explicación corta, un ejemplo resuelto, el error más común y 3 ejercicios con respuesta. Cada módulo tiene un diagnóstico para antes de estudiar y un examen para el final. La página también arma un plan por días y recuerda qué repasar.

| Módulo | Temas |
|---|---|
| 1. Aritmética | 11 |
| 2. Álgebra | 21 |
| 3. Geometría | 13 |
| 4. Trigonometría | 15 |
| 5. Precálculo | 13 |
| 6. Cálculo diferencial | 24 |
| 7. Cálculo integral | 22 |
| 8. Álgebra lineal y cálculo multivariable | 19 |
| 9. Ecuaciones diferenciales | 26 |

La ★ marca los temas que más se usan en ecuaciones diferenciales.

## Usarlo

Descarga el proyecto y abre `docs/index.html` en el navegador. No hay que instalar nada, pero se necesita internet para cargar las fórmulas (KaTeX) y las letras.

El avance se guarda en el navegador. Si borras sus datos, se pierde.

## Publicarlo con GitHub Pages

En el repositorio: **Settings → Pages → Deploy from a branch**, rama `main`, carpeta `/docs`. Con una cuenta gratuita de GitHub, el repositorio tiene que ser público.

## Cambiar el contenido

El texto está en `contenido/m1.txt` a `m9.txt`. No edites `docs/curso.js` ni `docs/graficas.js`, porque se generan solos:

```
pip install -r requirements.txt
python herramientas/construir.py
python herramientas/comprobar_ejemplos.py
```

Formato de un tema:

```
## ★ Título (la ★ es opcional)
Explicación con **negrita**, listas con "- " y fórmulas entre $...$ o $$...$$
G: sin(x); cos(x) | -6,6,-2,2 | Gráfica: funciones | xmin,xmax,ymin,ymax | descripción
EJ: Enunciado del ejemplo
> Un paso por línea
OJO: El error más común
E: Pregunta || Respuesta || comprobación opcional en SymPy
```

Cada tema lleva exactamente 3 ejercicios. El segundo sale en el diagnóstico y el tercero en el examen. Agrega los temas nuevos al final de su módulo: el avance guardado depende de la posición.

## Qué está comprobado

`construir.py` comprueba con SymPy 345 de los 492 ejercicios. Los demás son sobre todo preguntas de concepto o de planteamiento, sin revisión automática. Si encuentras un error, abre un issue.

## Créditos

Contenido y código hechos con ayuda de Claude, de Anthropic.

## Licencia

- Código: [MIT](LICENSE).
- Textos del curso: [CC BY 4.0](LICENSE-CONTENIDO.md). Puedes usarlos y adaptarlos si das crédito.
