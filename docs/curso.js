window.CURSO=[
{
"n": "Aritmética",
"intro": "Los números y sus reglas. Parece básico, pero casi todos los errores de cálculo nacen aquí: un signo, una fracción o un exponente mal manejado.",
"t": [
{
"n": "Jerarquía de operaciones y signos",
"s": 1,
"b": "Una expresión se resuelve siempre en el mismo orden: **paréntesis**, luego **potencias y raíces**, luego **multiplicaciones y divisiones** de izquierda a derecha, y al final **sumas y restas** de izquierda a derecha.\n- Multiplicar o dividir signos iguales da positivo; signos distintos da negativo.\n- Un menos delante de un paréntesis cambia el signo de **todo** lo que hay adentro: $-(a-b)=-a+b$.",
"ej": "Calcula $8-2\\,(3-5)^2+6\\div(-3)$.",
"st": [
"Paréntesis: $3-5=-2$.",
"Potencia: $(-2)^2=4$.",
"Productos y cocientes: $2\\cdot 4=8$ y $6\\div(-3)=-2$.",
"Sumas y restas: $8-8-2=-2$."
],
"ojo": "$-3^2=-9$, porque el exponente solo afecta al 3. En cambio $(-3)^2=9$.",
"g": [],
"e": [
[
"$5-3\\,(2-4)$",
"$5-3(-2)=5+6=11$"
],
[
"$-2^4+(-2)^4$",
"$-16+16=0$"
],
[
"$\\big[4-(1-6)\\big]\\div 3-2\\cdot(-1)^3$",
"$9\\div3-2(-1)=3+2=5$"
]
]
},
{
"n": "Divisibilidad, números primos, MCD y MCM",
"s": 0,
"b": "Un número es **primo** si solo se divide entre 1 y él mismo. Todo entero mayor que 1 se escribe de forma única como producto de primos, y de ahí salen dos herramientas:\n- **MCD** (máximo común divisor): primos **comunes** con el **menor** exponente. Sirve para simplificar fracciones.\n- **MCM** (mínimo común múltiplo): **todos** los primos con el **mayor** exponente. Sirve para el denominador común.\n\nCriterios rápidos: entre 2 si termina en par; entre 3 si sus cifras suman un múltiplo de 3; entre 5 si termina en 0 o 5; entre 9 si sus cifras suman un múltiplo de 9.",
"ej": "Halla el MCD y el MCM de 60 y 72.",
"st": [
"$60=2^2\\cdot3\\cdot5$ y $72=2^3\\cdot3^2$.",
"MCD: $2^2\\cdot3=12$.",
"MCM: $2^3\\cdot3^2\\cdot5=360$.",
"Comprobación: $12\\cdot360=60\\cdot72=4320$."
],
"ojo": "el 1 no es primo, y el 2 es el único primo par.",
"g": [],
"e": [
[
"Descompón 84 en primos",
"$2^2\\cdot3\\cdot7$"
],
[
"MCD y MCM de 18 y 24",
"MCD $=6$, MCM $=72$"
],
[
"Dos buses salen juntos a las 6:00. Uno pasa cada 12 minutos y otro cada 18. ¿Cuándo vuelven a coincidir?",
"MCM$(12,18)=36$: a las 6:36"
]
]
},
{
"n": "Fracciones: suma, resta, multiplicación y división",
"s": 1,
"b": "- Multiplicar: numerador por numerador, denominador por denominador.\n- Dividir: multiplica por el **inverso** de la segunda.\n- Sumar o restar: primero denominador común, después se operan los numeradores.\n$$\\frac ab+\\frac cd=\\frac{ad+bc}{bd}\\qquad \\frac ab\\cdot\\frac cd=\\frac{ac}{bd}\\qquad \\frac ab\\div\\frac cd=\\frac{ad}{bc}$$",
"ej": "Calcula $\\dfrac56-\\dfrac34\\cdot\\dfrac29$.",
"st": [
"Primero el producto: $\\frac34\\cdot\\frac29=\\frac{6}{36}=\\frac16$.",
"Después la resta: $\\frac56-\\frac16=\\frac46=\\frac23$."
],
"ojo": "$\\frac{1}{a+b}$ **no** es $\\frac1a+\\frac1b$. Prueba con $a=b=1$: sale $\\frac12$ contra $2$.",
"g": [],
"e": [
[
"$\\dfrac23+\\dfrac58$",
"$\\frac{16+15}{24}=\\frac{31}{24}$"
],
[
"$\\dfrac{7}{10}\\div\\dfrac{14}{15}$",
"$\\frac{7}{10}\\cdot\\frac{15}{14}=\\frac34$"
],
[
"$\\left(\\dfrac12-\\dfrac23\\right)\\div\\dfrac{5}{6}+1$",
"$-\\frac16\\cdot\\frac65+1=\\frac45$"
]
]
},
{
"n": "Decimales y conversión a fracción",
"s": 0,
"b": "- **Decimal finito:** escribe el número sobre 10, 100, 1000… y simplifica. $0{,}35=\\frac{35}{100}=\\frac{7}{20}$.\n- **Decimal periódico:** llama $x$ al número, multiplica por la potencia de 10 que corre un período completo y resta.\n\nLos decimales que ni terminan ni se repiten, como $\\pi$ o $\\sqrt2$, no se pueden escribir como fracción: son irracionales.",
"ej": "Convierte $0{,}\\overline{27}$ en fracción.",
"st": [
"$x=0{,}2727\\ldots$ y $100x=27{,}2727\\ldots$",
"Resta: $99x=27$.",
"$x=\\frac{27}{99}=\\frac{3}{11}$."
],
"ojo": "en cálculo deja las fracciones como fracciones. $\\frac13$ es exacto; $0{,}33$ no.",
"g": [],
"e": [
[
"Convierte $0{,}125$ en fracción",
"$\\frac{125}{1000}=\\frac18$"
],
[
"Convierte $0{,}\\overline{6}$ en fracción",
"$9x=6$, entonces $x=\\frac23$"
],
[
"Convierte $1{,}2\\overline{3}$ en fracción",
"$100x-10x=123-12$, así $x=\\frac{111}{90}=\\frac{37}{30}$"
]
]
},
{
"n": "Razones, proporciones y regla de tres",
"s": 0,
"b": "Una **proporción** es una igualdad de dos razones: $\\frac ab=\\frac cd$, y equivale a $ad=bc$.\n- **Directa:** si una magnitud se duplica, la otra también. El cociente es constante: $y=kx$.\n- **Inversa:** si una se duplica, la otra se reduce a la mitad. El producto es constante: $xy=k$.",
"ej": "Seis obreros terminan una obra en 10 días. ¿Cuánto tardan 4 obreros al mismo ritmo?",
"st": [
"Menos obreros, más días: es inversa.",
"$6\\cdot10=4\\cdot d$.",
"$d=15$ días."
],
"ojo": "antes de multiplicar en cruz, pregúntate si es directa o inversa. Ahí está casi todo el problema.",
"g": [],
"e": [
[
"Si 3 kg de arroz cuestan 13 500 pesos, ¿cuánto cuestan 5 kg?",
"$4500\\cdot5=22\\,500$ pesos"
],
[
"Un carro a 80 km/h tarda 3 h. ¿Cuánto tarda a 60 km/h?",
"Inversa: $\\frac{80\\cdot3}{60}=4$ h"
],
[
"Reparte 180 en partes proporcionales a 2, 3 y 4",
"Cada parte vale $\\frac{180}{9}=20$: 40, 60 y 80"
]
]
},
{
"n": "Porcentajes",
"s": 0,
"b": "$p\\%$ significa $\\frac{p}{100}$. Lo más útil es pensar en **factores**:\n- Aumentar $p\\%$: multiplica por $1+\\frac{p}{100}$.\n- Disminuir $p\\%$: multiplica por $1-\\frac{p}{100}$.\n- Cambio porcentual: $\\dfrac{\\text{final}-\\text{inicial}}{\\text{inicial}}\\cdot100$.",
"ej": "Un precio de 80 000 sube 25 % y luego baja 20 %. ¿En cuánto queda?",
"st": [
"Factores: $1{,}25\\cdot0{,}80=1$.",
"Queda igual: 80 000."
],
"ojo": "los porcentajes sucesivos no se suman. Subir 10 % y bajar 10 % deja el $99\\%$, no el $100\\%$.",
"g": [],
"e": [
[
"¿Cuánto es el 15 % de 240?",
"$0{,}15\\cdot240=36$"
],
[
"Un artículo cuesta 119 000 con IVA del 19 % incluido. ¿Cuál es el precio sin IVA?",
"$\\frac{119\\,000}{1{,}19}=100\\,000$"
],
[
"Una población pasa de 400 a 460. ¿Cuál fue el aumento porcentual?",
"$\\frac{60}{400}=15\\,\\%$"
]
]
},
{
"n": "Potencias y leyes de los exponentes",
"s": 1,
"b": "$$a^m a^n=a^{m+n}\\qquad \\frac{a^m}{a^n}=a^{m-n}\\qquad (a^m)^n=a^{mn}$$\n$$(ab)^n=a^nb^n\\qquad a^0=1\\ (a\\neq0)\\qquad a^{-n}=\\frac1{a^n}$$\nUn exponente negativo **no** vuelve negativo al número: lo manda al denominador. Esto lo usarás cada vez que derives $\\frac{1}{x^3}=x^{-3}$.",
"ej": "Simplifica $\\dfrac{(2x^3)^2\\,x^{-1}}{4x^2}$.",
"st": [
"$(2x^3)^2=4x^6$.",
"Numerador: $4x^6\\cdot x^{-1}=4x^5$.",
"$\\frac{4x^5}{4x^2}=x^3$."
],
"ojo": "$(a+b)^2\\neq a^2+b^2$. Los exponentes se reparten en productos, nunca en sumas.",
"g": [],
"e": [
[
"$\\dfrac{3^5\\cdot3^{-2}}{3^2}$",
"$3^{5-2-2}=3$"
],
[
"Escribe sin exponentes negativos: $\\dfrac{x^{-2}y^3}{x^4y^{-1}}$",
"$\\frac{y^4}{x^6}$"
],
[
"$\\left(\\dfrac{2a^2}{b}\\right)^{-3}$",
"$\\frac{b^3}{8a^6}$"
]
]
},
{
"n": "Raíces y exponentes fraccionarios",
"s": 1,
"b": "Toda raíz es una potencia, y así es como se deriva y se integra:\n$$\\sqrt[n]{a^m}=a^{m/n}$$\n- $\\sqrt{ab}=\\sqrt a\\sqrt b$ para $a,b\\ge0$.\n- $\\sqrt{x^2}=|x|$, no simplemente $x$.\n- Para simplificar, saca los factores que sean cuadrados perfectos: $\\sqrt{72}=\\sqrt{36\\cdot2}=6\\sqrt2$.",
"ej": "Calcula $8^{2/3}$ y escribe $\\dfrac{1}{\\sqrt[3]{x^2}}$ como potencia.",
"st": [
"$8^{2/3}=(\\sqrt[3]8)^2=2^2=4$.",
"$\\frac{1}{x^{2/3}}=x^{-2/3}$."
],
"ojo": "$\\sqrt{a^2+b^2}\\neq a+b$. Con 3 y 4: $\\sqrt{25}=5$, no 7.",
"g": [],
"e": [
[
"Simplifica $\\sqrt{50}+\\sqrt{18}$",
"$5\\sqrt2+3\\sqrt2=8\\sqrt2$"
],
[
"$27^{-2/3}$",
"$\\frac{1}{(\\sqrt[3]{27})^2}=\\frac19$"
],
[
"Escribe $\\dfrac{x^2\\sqrt x}{\\sqrt[3]{x}}$ como una sola potencia ($x>0$)",
"$x^{2+1/2-1/3}=x^{13/6}$"
]
]
},
{
"n": "Notación científica",
"s": 0,
"b": "Se escribe $a\\times10^n$ con $1\\le |a|<10$ y $n$ entero. Correr la coma a la izquierda suma al exponente; correrla a la derecha resta.\nPara multiplicar, multiplica los coeficientes y suma los exponentes. Para sumar, primero iguala los exponentes.",
"ej": "Calcula $(3\\times10^5)(4\\times10^{-2})$.",
"st": [
"$3\\cdot4=12$ y $10^{5-2}=10^3$.",
"$12\\times10^3=1{,}2\\times10^4$."
],
"ojo": "$12\\times10^3$ vale lo mismo, pero no está en notación científica porque 12 no es menor que 10.",
"g": [],
"e": [
[
"Escribe $0{,}00052$ en notación científica",
"$5{,}2\\times10^{-4}$"
],
[
"$\\dfrac{6\\times10^8}{1{,}5\\times10^3}$",
"$4\\times10^5$"
],
[
"$2{,}5\\times10^4+3\\times10^3$",
"$2{,}5\\times10^4+0{,}3\\times10^4=2{,}8\\times10^4$"
]
]
},
{
"n": "Conjuntos numéricos y recta real",
"s": 0,
"b": "$$\\mathbb N\\subset\\mathbb Z\\subset\\mathbb Q\\subset\\mathbb R\\subset\\mathbb C$$\n- $\\mathbb N$ naturales, $\\mathbb Z$ enteros, $\\mathbb Q$ fracciones de enteros, $\\mathbb R$ reales (racionales e irracionales), $\\mathbb C$ complejos.\n- **Intervalos:** $[a,b]$ incluye los extremos; $(a,b)$ no. Con $\\infty$ siempre va paréntesis.\n- **Unión** $\\cup$: está en uno o en el otro. **Intersección** $\\cap$: está en ambos.",
"ej": "Halla $(-2,5]\\cap[1,8)$ y $(-2,5]\\cup[1,8)$.",
"st": [
"Lo común empieza en 1 y termina en 5: $[1,5]$.",
"Lo que cubren entre los dos: $(-2,8)$."
],
"ojo": "$\\sqrt9=3$ es racional. No toda raíz es irracional.",
"g": [],
"e": [
[
"Clasifica $-4$, $\\frac73$, $\\sqrt5$ y $0{,}\\overline3$",
"$-4$ entero; $\\frac73$ y $0{,}\\overline3$ racionales; $\\sqrt5$ irracional"
],
[
"Escribe como intervalo: $x\\ge-3$ y $x<2$",
"$[-3,2)$"
],
[
"$(-\\infty,4)\\cap(0,\\infty)$",
"$(0,4)$"
]
]
},
{
"n": "Valor absoluto",
"s": 0,
"b": "El valor absoluto es la **distancia al cero**, por eso nunca es negativo:\n$$|x|=\\begin{cases}x & x\\ge0\\\\-x & x<0\\end{cases}$$\nY $|a-b|$ es la distancia entre $a$ y $b$. Esa idea reaparece en la definición de límite.\n- $|ab|=|a||b|$\n- $|a+b|\\le|a|+|b|$ (desigualdad triangular)",
"ej": "Calcula $|3-8|-|-2|\\cdot|4|$.",
"st": [
"$|{-5}|=5$.",
"$2\\cdot4=8$.",
"$5-8=-3$. El resultado final sí puede ser negativo."
],
"ojo": "si $x$ es negativo, $-x$ es positivo. Por eso $|x|=-x$ no es una contradicción.",
"g": [
{
"f": [
0
],
"w": [
-4.0,
4.0,
-1.0,
4.0
],
"c": "La gráfica de $|x|$: una V con vértice en el origen"
}
],
"e": [
[
"$|-7|+|2-9|$",
"$7+7=14$"
],
[
"¿A qué distancia están $-4$ y $9$ en la recta?",
"$|-4-9|=13$"
],
[
"Escribe $|x-3|$ sin valor absoluto si $x<3$",
"$x-3$ es negativo, entonces $|x-3|=3-x$"
]
]
}
]
},
{
"n": "Álgebra",
"intro": "El idioma del cálculo. En ecuaciones diferenciales, una línea es cálculo y las cinco siguientes son álgebra.",
"t": [
{
"n": "Operaciones con polinomios",
"s": 1,
"b": "Solo se suman términos **semejantes**: misma letra con el mismo exponente. Para multiplicar, cada término del primero multiplica a **cada** término del segundo.\n$$(a+b)(c+d)=ac+ad+bc+bd$$",
"ej": "Multiplica $(2x-3)(x^2+4x-1)$.",
"st": [
"$2x$ por todo: $2x^3+8x^2-2x$.",
"$-3$ por todo: $-3x^2-12x+3$.",
"Suma: $2x^3+5x^2-14x+3$."
],
"ojo": "al restar un polinomio cambia el signo de todos sus términos, no solo del primero.",
"g": [],
"e": [
[
"$(3x^2-x+4)-(x^2-5x+7)$",
"$2x^2+4x-3$"
],
[
"$(x-2)(x+5)$",
"$x^2+3x-10$"
],
[
"$(x^2-x+1)(x+1)$",
"$x^3+1$"
]
]
},
{
"n": "Productos notables",
"s": 0,
"b": "Son multiplicaciones tan frecuentes que conviene saberlas de memoria:\n$$(a\\pm b)^2=a^2\\pm2ab+b^2\\qquad (a+b)(a-b)=a^2-b^2$$\n$$(a\\pm b)^3=a^3\\pm3a^2b+3ab^2\\pm b^3$$",
"ej": "Desarrolla $(3x-2y)^2$.",
"st": [
"Cuadrado del primero: $9x^2$.",
"Doble producto: $2\\cdot3x\\cdot2y=12xy$, con signo menos.",
"Cuadrado del segundo: $4y^2$.",
"$9x^2-12xy+4y^2$."
],
"ojo": "el doble producto es lo que más se olvida. $(x+3)^2$ no es $x^2+9$.",
"g": [],
"e": [
[
"$(x+5)^2$",
"$x^2+10x+25$"
],
[
"$(2x+7)(2x-7)$",
"$4x^2-49$"
],
[
"$(x-2)^3$",
"$x^3-6x^2+12x-8$"
]
]
},
{
"n": "Factorización: factor común y agrupación",
"s": 1,
"b": "Factorizar es deshacer una multiplicación. **Siempre** se empieza por el factor común: el mayor número y la menor potencia de cada letra que estén en todos los términos.\nCon cuatro términos, prueba **agrupar** de a dos y busca un paréntesis repetido.",
"ej": "Factoriza $2x^3-6x^2+5x-15$.",
"st": [
"Agrupa: $(2x^3-6x^2)+(5x-15)$.",
"Factor común en cada grupo: $2x^2(x-3)+5(x-3)$.",
"Factor común $(x-3)$: $(x-3)(2x^2+5)$."
],
"ojo": "cuando el factor común es un término completo queda un 1: $x^2+x=x(x+1)$.",
"g": [],
"e": [
[
"$12x^3y-8x^2y^2$",
"$4x^2y(3x-2y)$"
],
[
"$x^3+2x^2+3x+6$",
"$(x+2)(x^2+3)$"
],
[
"$x^2e^{x}-4xe^{x}$",
"$xe^{x}(x-4)$. Este aparece todo el tiempo al derivar"
]
]
},
{
"n": "Factorización: trinomios y diferencia de cuadrados",
"s": 1,
"b": "- $x^2+bx+c$: busca dos números que **sumen** $b$ y **multipliquen** $c$.\n- $ax^2+bx+c$: busca dos números que sumen $b$ y multipliquen $ac$; parte el término del medio y agrupa.\n- $a^2-b^2=(a+b)(a-b)$.",
"ej": "Factoriza $6x^2+x-2$.",
"st": [
"$ac=-12$. Suman 1 y multiplican $-12$: $4$ y $-3$.",
"$6x^2+4x-3x-2$.",
"$2x(3x+2)-1(3x+2)=(3x+2)(2x-1)$."
],
"ojo": "$x^2+9$ no se factoriza en los reales. La suma de cuadrados no tiene fórmula real.",
"g": [],
"e": [
[
"$x^2-7x+12$",
"$(x-3)(x-4)$"
],
[
"$x^4-16$",
"$(x^2+4)(x+2)(x-2)$"
],
[
"$2x^2+7x+3$",
"$(2x+1)(x+3)$"
]
]
},
{
"n": "Suma y diferencia de cubos",
"s": 0,
"b": "$$a^3+b^3=(a+b)(a^2-ab+b^2)\\qquad a^3-b^3=(a-b)(a^2+ab+b^2)$$\nTruco para los signos: **igual, opuesto, positivo**. El primero copia el signo del problema, el segundo es el contrario y el último siempre es más.",
"ej": "Factoriza $8x^3-27$.",
"st": [
"$a=2x$ y $b=3$.",
"$(2x-3)(4x^2+6x+9)$."
],
"ojo": "el trinomio lleva $ab$, no $2ab$. No es un cuadrado perfecto y no se factoriza más en los reales.",
"g": [],
"e": [
[
"$x^3+64$",
"$(x+4)(x^2-4x+16)$"
],
[
"$1-y^3$",
"$(1-y)(1+y+y^2)$"
],
[
"$2x^4-16x$",
"$2x(x-2)(x^2+2x+4)$"
]
]
},
{
"n": "División de polinomios y división sintética",
"s": 0,
"b": "Se divide como con números: divide los términos principales, multiplica, resta y repite. El resultado es\n$$\\frac{P(x)}{D(x)}=Q(x)+\\frac{R(x)}{D(x)}$$\nSi el divisor es $x-r$, la **división sintética** lo hace solo con coeficientes: baja el primero, multiplica por $r$, suma, y repite. El último número es el residuo.",
"ej": "Divide $2x^3-3x^2+4$ entre $x-2$.",
"st": [
"Coeficientes: $2,\\,-3,\\,0,\\,4$ (el 0 es por la $x$ que falta), con $r=2$.",
"Baja 2; $-3+4=1$; $0+2=2$; $4+4=8$.",
"Cociente $2x^2+x+2$, residuo $8$."
],
"ojo": "si falta una potencia, pon un 0 en su lugar. Y con $x+3$ se usa $r=-3$.",
"g": [],
"e": [
[
"$(x^3-1)\\div(x-1)$",
"$x^2+x+1$, residuo 0"
],
[
"$(x^3+2x^2-5x+1)\\div(x+3)$",
"Cociente $x^2-x-2$, residuo $7$"
],
[
"Escribe $\\dfrac{x^2+1}{x+1}$ como polinomio más fracción",
"$x-1+\\frac{2}{x+1}$"
]
]
},
{
"n": "Teorema del residuo y raíces racionales",
"s": 1,
"b": "- **Teorema del residuo:** el residuo de dividir $P(x)$ entre $x-r$ es $P(r)$.\n- **Teorema del factor:** si $P(r)=0$, entonces $x-r$ es factor.\n- **Raíces racionales:** con coeficientes enteros, las candidatas son $\\pm\\frac{\\text{divisor del término independiente}}{\\text{divisor del coeficiente principal}}$.\n\nEn ecuaciones diferenciales lo usarás para resolver polinomios característicos de grado 3 o 4.",
"ej": "Resuelve $x^3-4x^2+x+6=0$.",
"st": [
"Candidatas: $\\pm1,\\pm2,\\pm3,\\pm6$.",
"$P(-1)=-1-4-1+6=0$: sirve.",
"División sintética con $-1$: $x^2-5x+6=(x-2)(x-3)$.",
"Raíces: $-1,\\,2,\\,3$."
],
"ojo": "las candidatas son solo eso. Un polinomio puede no tener ninguna raíz racional, como $x^3-2$.",
"g": [],
"e": [
[
"Residuo de $x^{5}-2x+3$ entre $x-1$",
"$P(1)=1-2+3=2$"
],
[
"Resuelve $x^3-3x+2=0$",
"$(x-1)^2(x+2)=0$: $x=1$ (doble) y $x=-2$"
],
[
"Resuelve $x^3-6x^2+11x-6=0$",
"$x=1,2,3$"
]
]
},
{
"n": "Fracciones algebraicas y fracciones complejas",
"s": 1,
"b": "Funcionan igual que las numéricas. **Factoriza primero** y cancela solo factores, nunca sumandos.\nUna **fracción compleja** tiene fracciones dentro de fracciones. Lo más rápido es multiplicar arriba y abajo por el MCM de todos los denominadores pequeños.",
"ej": "Simplifica $\\dfrac{\\frac1x-\\frac12}{x-2}$.",
"st": [
"Multiplica arriba y abajo por $2x$: $\\frac{2-x}{2x(x-2)}$.",
"$2-x=-(x-2)$.",
"Resultado: $-\\frac{1}{2x}$. Este cálculo es justo el de una derivada por definición."
],
"ojo": "en $\\frac{x+3}{3}$ no se cancelan los 3. El 3 de arriba está sumando.",
"g": [],
"e": [
[
"Simplifica $\\dfrac{x^2-9}{x^2+5x+6}$",
"$\\frac{(x-3)(x+3)}{(x+2)(x+3)}=\\frac{x-3}{x+2}$"
],
[
"$\\dfrac{2}{x-1}+\\dfrac{3}{x+2}$",
"$\\frac{5x+1}{(x-1)(x+2)}$"
],
[
"$\\dfrac{1+\\frac1x}{1-\\frac1{x^2}}$",
"$\\frac{x^2+x}{x^2-1}=\\frac{x}{x-1}$"
]
]
},
{
"n": "Racionalización",
"s": 0,
"b": "Racionalizar es quitar la raíz del denominador (o del numerador, como harás en límites).\n- Un solo término: multiplica por la misma raíz.\n- Dos términos: multiplica por el **conjugado**, para que aparezca $(a+b)(a-b)=a^2-b^2$.",
"ej": "Racionaliza $\\dfrac{4}{\\sqrt5-1}$.",
"st": [
"Conjugado: $\\sqrt5+1$.",
"$\\frac{4(\\sqrt5+1)}{5-1}=\\sqrt5+1$."
],
"ojo": "multiplicar por la misma expresión no elimina la raíz si hay dos términos: $(\\sqrt5-1)^2=6-2\\sqrt5$.",
"g": [],
"e": [
[
"$\\dfrac{6}{\\sqrt3}$",
"$2\\sqrt3$"
],
[
"$\\dfrac{1}{3+\\sqrt2}$",
"$\\frac{3-\\sqrt2}{7}$"
],
[
"Racionaliza el numerador de $\\dfrac{\\sqrt{x+4}-2}{x}$",
"$\\frac{x}{x(\\sqrt{x+4}+2)}=\\frac{1}{\\sqrt{x+4}+2}$"
]
]
},
{
"n": "Ecuaciones lineales",
"s": 0,
"b": "La meta es dejar la incógnita sola haciendo **lo mismo a ambos lados**. Orden práctico: quita denominadores, abre paréntesis, junta las $x$ de un lado y despeja.",
"ej": "Resuelve $\\dfrac{x-1}{2}-\\dfrac{x+2}{3}=1$.",
"st": [
"Por 6: $3(x-1)-2(x+2)=6$.",
"$3x-3-2x-4=6$.",
"$x=13$."
],
"ojo": "al quitar denominadores multiplica **todos** los términos, también el 1 de la derecha.",
"g": [],
"e": [
[
"$5x-3=2x+9$",
"$x=4$"
],
[
"$4(x-2)=3x+2(5-x)$",
"$4x-8=x+10$, $x=6$"
],
[
"$\\dfrac{2x}{3}-\\dfrac{x}{4}=5$",
"$8x-3x=60$, $x=12$"
]
]
},
{
"n": "Despeje de variables en fórmulas",
"s": 1,
"b": "Es la misma técnica, con letras. Si la variable aparece en varios términos: pásalos a un lado, **saca factor común** y divide.\nAl final de casi toda ecuación diferencial hay que despejar $y$.",
"ej": "Despeja $y$ en $\\dfrac{y}{1-y}=k$.",
"st": [
"$y=k(1-y)=k-ky$.",
"$y+ky=k$.",
"$y(1+k)=k$, así $y=\\dfrac{k}{1+k}$. Este despeje sale en el modelo logístico."
],
"ojo": "al sacar raíz par aparecen dos signos: $y^2=a$ da $y=\\pm\\sqrt a$.",
"g": [],
"e": [
[
"Despeja $h$ en $V=\\frac13\\pi r^2h$",
"$h=\\frac{3V}{\\pi r^2}$"
],
[
"Despeja $x$ en $ax+b=cx+d$",
"$x=\\frac{d-b}{a-c}$, con $a\\ne c$"
],
[
"Despeja $y$ en $\\dfrac{y-1}{y+1}=m$",
"$y-1=my+m$, $y=\\frac{1+m}{1-m}$"
]
]
},
{
"n": "Ecuaciones cuadráticas y fórmula general",
"s": 1,
"b": "$$ax^2+bx+c=0\\ \\Rightarrow\\ x=\\frac{-b\\pm\\sqrt{b^2-4ac}}{2a}$$\nEl **discriminante** $\\Delta=b^2-4ac$ decide el tipo de raíces:\n- $\\Delta>0$: dos reales distintas.\n- $\\Delta=0$: una real doble.\n- $\\Delta<0$: dos complejas conjugadas.\n\nEsos tres casos son los mismos tres casos de las ecuaciones diferenciales de segundo orden.",
"ej": "Resuelve $2x^2-4x-3=0$.",
"st": [
"$\\Delta=16+24=40$.",
"$x=\\frac{4\\pm\\sqrt{40}}{4}=\\frac{4\\pm2\\sqrt{10}}{4}=1\\pm\\frac{\\sqrt{10}}{2}$."
],
"ojo": "no dividas entre $x$ para simplificar $x^2=5x$: pierdes la solución $x=0$.",
"g": [],
"e": [
[
"$x^2-5x=0$",
"$x(x-5)=0$: $x=0$ o $x=5$"
],
[
"$x^2-6x+7=0$",
"$x=3\\pm\\sqrt2$"
],
[
"¿Para qué $k$ tiene $x^2+kx+9=0$ una raíz doble?",
"$k^2-36=0$: $k=\\pm6$"
]
]
},
{
"n": "Completar el cuadrado",
"s": 1,
"b": "Convierte cualquier trinomio en un cuadrado más una constante:\n$$x^2+bx+c=\\left(x+\\frac b2\\right)^2+c-\\frac{b^2}{4}$$\nReceta: toma la **mitad** del coeficiente de $x$, elévala al cuadrado, súmala y réstala. Es imprescindible para transformadas inversas de Laplace e integrales con arcotangente.",
"ej": "Completa el cuadrado en $2x^2+12x+5$.",
"st": [
"Saca el 2 de los términos con $x$: $2(x^2+6x)+5$.",
"Mitad de 6 al cuadrado: 9. $2(x^2+6x+9-9)+5$.",
"$2(x+3)^2-18+5=2(x+3)^2-13$."
],
"ojo": "el $-9$ sale del paréntesis multiplicado por el 2.",
"g": [],
"e": [
[
"$x^2-8x+20$",
"$(x-4)^2+4$"
],
[
"$x^2+3x$",
"$\\left(x+\\frac32\\right)^2-\\frac94$"
],
[
"$s^2+4s+13$",
"$(s+2)^2+9$. Es la forma que pide Laplace"
]
]
},
{
"n": "Ecuaciones con radicales y racionales",
"s": 0,
"b": "- **Radicales:** aísla la raíz y eleva al cuadrado. Elevar puede crear soluciones falsas: **verifica siempre** en la original.\n- **Racionales:** multiplica por el MCM de los denominadores y descarta lo que haga cero algún denominador.",
"ej": "Resuelve $\\sqrt{x+7}=x+1$.",
"st": [
"$x+7=x^2+2x+1$.",
"$x^2+x-6=0$: $x=2$ o $x=-3$.",
"Verifica: $\\sqrt9=3$ sí. Con $-3$: $\\sqrt4=2\\neq-2$, se descarta.",
"Solución: $x=2$."
],
"ojo": "sin la verificación habrías entregado una respuesta falsa.",
"g": [],
"e": [
[
"$\\sqrt{2x-1}=5$",
"$x=13$"
],
[
"$\\dfrac{3}{x}+\\dfrac{1}{2}=2$",
"$\\frac3x=\\frac32$, $x=2$"
],
[
"$\\dfrac{x}{x-2}=\\dfrac{2}{x-2}$",
"Daría $x=2$, que anula el denominador: no tiene solución"
]
]
},
{
"n": "Desigualdades lineales, cuadráticas y racionales",
"s": 0,
"b": "- Lineales: como una ecuación, pero al multiplicar o dividir por un **negativo** se invierte el signo.\n- Cuadráticas y racionales: deja cero a un lado, factoriza, ubica los puntos donde cada factor vale cero y haz un **análisis de signos** por intervalos.\n\nEsta tabla de signos es la misma que usarás para saber dónde crece una función.",
"ej": "Resuelve $\\dfrac{x-1}{x+2}\\ge0$.",
"st": [
"Puntos críticos: $1$ y $-2$.",
"Signos: positivo en $(-\\infty,-2)$, negativo en $(-2,1)$, positivo en $(1,\\infty)$.",
"El 1 se incluye; el $-2$ no, porque anula el denominador.",
"$(-\\infty,-2)\\cup[1,\\infty)$."
],
"ojo": "no multipliques en cruz por $x+2$: no sabes su signo.",
"g": [],
"e": [
[
"$3-2x<7$",
"$-2x<4$, $x>-2$"
],
[
"$x^2-x-6<0$",
"$(x-3)(x+2)<0$: $(-2,3)$"
],
[
"$\\dfrac{x}{x-3}\\le0$",
"$[0,3)$"
]
]
},
{
"n": "Ecuaciones y desigualdades con valor absoluto",
"s": 0,
"b": "Para $a>0$:\n- $|u|=a \\iff u=a$ o $u=-a$\n- $|u|<a \\iff -a<u<a$ (cerca: un solo tramo)\n- $|u|>a \\iff u<-a$ o $u>a$ (lejos: dos tramos)",
"ej": "Resuelve $|2x-3|\\le5$.",
"st": [
"$-5\\le2x-3\\le5$.",
"$-2\\le2x\\le8$.",
"$-1\\le x\\le4$: $[-1,4]$."
],
"ojo": "$|u|=-3$ no tiene solución. Una distancia no puede ser negativa.",
"g": [],
"e": [
[
"$|x-4|=7$",
"$x=11$ o $x=-3$"
],
[
"$|3x+1|<2$",
"$\\left(-1,\\frac13\\right)$"
],
[
"$|5-x|>1$",
"$x<4$ o $x>6$"
]
]
},
{
"n": "Sistemas de ecuaciones 2x2 y 3x3",
"s": 1,
"b": "- **Sustitución:** despeja una variable y reemplaza.\n- **Eliminación:** suma múltiplos de las ecuaciones para que una variable desaparezca. En 3x3, elimina la misma variable dos veces y queda un 2x2.\n\nPuede haber una solución, ninguna (contradicción, como $0=5$) o infinitas (identidad, como $0=0$).",
"ej": "Resuelve $\\begin{cases}x+y+z=6\\\\2x-y+z=3\\\\x+2y-z=2\\end{cases}$",
"st": [
"Ec. 1 + ec. 3: $2x+3y=8$.",
"Ec. 2 + ec. 3: $3x+y=5$, así $y=5-3x$.",
"$2x+15-9x=8$, $x=1$, $y=2$.",
"$z=6-1-2=3$."
],
"ojo": "comprueba en las **tres** ecuaciones, no solo en la primera.",
"g": [],
"e": [
[
"$\\begin{cases}2x+y=7\\\\x-y=2\\end{cases}$",
"Suma: $3x=9$; $x=3$, $y=1$"
],
[
"$\\begin{cases}3x-2y=4\\\\6x-4y=8\\end{cases}$",
"La segunda es el doble de la primera: infinitas soluciones, $y=\\frac{3x-4}{2}$"
],
[
"$\\begin{cases}x+y=3\\\\y+z=5\\\\x+z=4\\end{cases}$",
"Suma todo: $x+y+z=6$; $x=1$, $y=2$, $z=3$"
]
]
},
{
"n": "Fracciones parciales",
"s": 1,
"b": "Es descomponer una fracción en suma de fracciones simples. Requisito: grado del numerador **menor** que el del denominador (si no, divide primero).\n- Factor $(x-r)$: aporta $\\frac{A}{x-r}$.\n- Factor $(x-r)^2$: aporta $\\frac{A}{x-r}+\\frac{B}{(x-r)^2}$.\n- Factor cuadrático irreducible: aporta $\\frac{Ax+B}{x^2+px+q}$.\n\nLo usarás en integrales y en **todas** las transformadas inversas de Laplace.",
"ej": "Descompón $\\dfrac{5x-1}{(x-2)(x+1)}$.",
"st": [
"$5x-1=A(x+1)+B(x-2)$.",
"Con $x=2$: $9=3A$, $A=3$.",
"Con $x=-1$: $-6=-3B$, $B=2$.",
"$\\frac{3}{x-2}+\\frac{2}{x+1}$."
],
"ojo": "con un cuadrático irreducible el numerador es $Ax+B$, no solo $A$.",
"g": [],
"e": [
[
"$\\dfrac{1}{x(x+1)}$",
"$\\frac1x-\\frac1{x+1}$"
],
[
"$\\dfrac{2x+3}{(x+1)^2}$",
"$\\frac{2}{x+1}+\\frac{1}{(x+1)^2}$"
],
[
"$\\dfrac{x+4}{x(x^2+4)}$",
"$\\frac1x+\\frac{-x+1}{x^2+4}$"
]
]
},
{
"n": "Números complejos: operaciones y forma a+bi",
"s": 1,
"b": "Se define $i^2=-1$. Un complejo $z=a+bi$ tiene parte real $a$ e imaginaria $b$.\n- Suma: por partes. Producto: como polinomios, cambiando $i^2$ por $-1$.\n- **Conjugado:** $\\bar z=a-bi$, y $z\\bar z=a^2+b^2$.\n- División: multiplica arriba y abajo por el conjugado del denominador.",
"ej": "Escribe $\\dfrac{3+2i}{1-i}$ en la forma $a+bi$.",
"st": [
"Por $\\frac{1+i}{1+i}$: $\\frac{(3+2i)(1+i)}{2}$.",
"$3+3i+2i+2i^2=1+5i$.",
"$\\frac12+\\frac52i$."
],
"ojo": "$\\sqrt{-4}\\,\\sqrt{-9}=2i\\cdot3i=-6$, no $\\sqrt{36}=6$.",
"g": [],
"e": [
[
"$(2-3i)(4+i)$",
"$8+2i-12i+3=11-10i$"
],
[
"$i^{27}$",
"$27=4\\cdot6+3$, $i^3=-i$"
],
[
"Resuelve $x^2+2x+5=0$",
"$x=\\frac{-2\\pm\\sqrt{-16}}{2}=-1\\pm2i$"
]
]
},
{
"n": "Sumatorias y factorial",
"s": 1,
"b": "$$\\sum_{k=1}^{n}a_k=a_1+a_2+\\cdots+a_n\\qquad n!=n(n-1)\\cdots2\\cdot1,\\quad 0!=1$$\n- Las constantes salen: $\\sum c\\,a_k=c\\sum a_k$. Y la suma se reparte.\n- $\\sum_{k=1}^n k=\\frac{n(n+1)}{2}$ y $\\sum_{k=1}^n k^2=\\frac{n(n+1)(2n+1)}{6}$.\n\nPractica **correr el índice**: $\\sum_{n=2}^\\infty a_n x^{n-2}=\\sum_{n=0}^\\infty a_{n+2}x^{n}$. Es la clave de las soluciones por series.",
"ej": "Simplifica $\\dfrac{(n+2)!}{n!}$ y calcula $\\sum_{k=1}^{20}(2k+1)$.",
"st": [
"$(n+2)!=(n+2)(n+1)\\,n!$, el cociente es $(n+2)(n+1)$.",
"$2\\cdot\\frac{20\\cdot21}{2}+20=440$."
],
"ojo": "$(2n)!\\neq2\\,n!$. Con $n=2$: $24$ contra $4$.",
"g": [],
"e": [
[
"$\\sum_{k=1}^{4}k^2$",
"$1+4+9+16=30$"
],
[
"Simplifica $\\dfrac{(n+1)!}{(n-1)!}$",
"$n(n+1)$"
],
[
"Reescribe $\\sum_{n=1}^{\\infty}n\\,a_nx^{n-1}$ para que diga $x^n$",
"Cambia $n$ por $n+1$: $\\sum_{n=0}^{\\infty}(n+1)a_{n+1}x^{n}$"
]
]
},
{
"n": "Binomio de Newton",
"s": 0,
"b": "$$(a+b)^n=\\sum_{k=0}^{n}\\binom nk a^{n-k}b^k\\qquad \\binom nk=\\frac{n!}{k!\\,(n-k)!}$$\nLos coeficientes son las filas del **triángulo de Pascal**: 1; 1 1; 1 2 1; 1 3 3 1; 1 4 6 4 1…",
"ej": "Desarrolla $(x+2)^4$.",
"st": [
"Coeficientes: $1,4,6,4,1$.",
"$x^4+4x^3(2)+6x^2(4)+4x(8)+16$.",
"$x^4+8x^3+24x^2+32x+16$."
],
"ojo": "el 2 también se eleva en cada término.",
"g": [],
"e": [
[
"$\\binom{6}{2}$",
"$\\frac{6\\cdot5}{2}=15$"
],
[
"$(x-1)^5$",
"$x^5-5x^4+10x^3-10x^2+5x-1$"
],
[
"Coeficiente de $x^3$ en $(x+3)^5$",
"$\\binom52\\cdot3^2=90$"
]
]
}
]
},
{
"n": "Geometría",
"intro": "Figuras, medidas y rectas. Aquí nacen los planteamientos de optimización, razones de cambio, áreas y volúmenes.",
"t": [
{
"n": "Ángulos y rectas paralelas",
"s": 0,
"b": "- **Complementarios** suman $90°$; **suplementarios** suman $180°$.\n- **Opuestos por el vértice** son iguales.\n- Si una recta corta a dos **paralelas**: los correspondientes son iguales, los alternos internos son iguales y los conjugados internos suman $180°$.",
"ej": "Dos ángulos suplementarios miden $3x+10$ y $2x+20$ grados. Hállalos.",
"st": [
"$5x+30=180$, $x=30$.",
"Miden $100°$ y $80°$."
],
"ojo": "las igualdades de la transversal solo valen si las rectas **son paralelas**.",
"g": [],
"e": [
[
"Complemento de $37°$",
"$53°$"
],
[
"Dos ángulos opuestos por el vértice miden $4x-5$ y $2x+25$. Halla $x$",
"$2x=30$, $x=15$ (miden $55°$)"
],
[
"Entre paralelas, dos conjugados internos miden $x$ y $2x$. Hállalos",
"$3x=180$: $60°$ y $120°$"
]
]
},
{
"n": "Triángulos: clasificación y propiedades",
"s": 0,
"b": "Por lados: equilátero, isósceles, escaleno. Por ángulos: acutángulo, rectángulo, obtusángulo.\n- Los ángulos internos suman $180°$.\n- Un ángulo externo es la suma de los dos internos no adyacentes.\n- **Desigualdad triangular:** cada lado es menor que la suma de los otros dos.\n- A mayor lado se opone mayor ángulo. En un isósceles, los ángulos de la base son iguales.",
"ej": "En un isósceles el ángulo desigual mide $40°$. Halla los otros.",
"st": [
"$180-40=140$.",
"Cada uno mide $70°$."
],
"ojo": "lados 3, 4 y 8 no forman triángulo, porque $3+4<8$.",
"g": [],
"e": [
[
"Los ángulos son $x$, $2x$ y $3x$. ¿Qué triángulo es?",
"$x=30$: $30°,60°,90°$, rectángulo"
],
[
"¿Existe un triángulo de lados 5, 7 y 11?",
"Sí: $5+7=12>11$"
],
[
"Un ángulo externo mide $110°$ y un interno no adyacente mide $45°$. Halla el otro no adyacente",
"$110-45=65°$"
]
]
},
{
"n": "Congruencia de triángulos",
"s": 0,
"b": "Dos triángulos son **congruentes** si tienen misma forma y mismo tamaño. No hay que comprobar los seis elementos; basta con:\n- **LLL:** los tres lados.\n- **LAL:** dos lados y el ángulo **entre** ellos.\n- **ALA:** dos ángulos y el lado entre ellos (también AAL).\n- **Hipotenusa-cateto** en rectángulos.",
"ej": "En un isósceles $AB=AC$, $M$ es el punto medio de $BC$. ¿Por qué $AM\\perp BC$?",
"st": [
"$AB=AC$, $BM=MC$ y $AM$ es común: congruentes por LLL.",
"Entonces los ángulos en $M$ son iguales y suman $180°$: miden $90°$."
],
"ojo": "AAA no prueba congruencia, solo semejanza. LLA tampoco sirve en general.",
"g": [],
"e": [
[
"Dos triángulos tienen lados 5 y 8 y el ángulo entre ellos de $60°$. ¿Son congruentes?",
"Sí, por LAL"
],
[
"Dos triángulos tienen ángulos iguales de $50°,60°,70°$. ¿Son congruentes?",
"No necesariamente: solo son semejantes"
],
[
"$\\triangle ABC\\cong\\triangle DEF$ con $AB=2x+1$, $DE=11$. Halla $x$",
"$x=5$"
]
]
},
{
"n": "Semejanza de triángulos y teorema de Tales",
"s": 1,
"b": "Dos triángulos son **semejantes** si tienen ángulos iguales y lados proporcionales. Basta con **dos ángulos iguales** (AA).\n$$\\frac{a}{a'}=\\frac{b}{b'}=\\frac{c}{c'}=k$$\nSi las longitudes escalan por $k$, las **áreas** escalan por $k^2$ y los **volúmenes** por $k^3$.\n**Tales:** rectas paralelas cortan segmentos proporcionales en dos transversales.",
"ej": "Un tanque cónico tiene radio 3 m y altura 6 m. Si el agua llega a altura $h$, ¿cuál es el radio $r$ de la superficie?",
"st": [
"El cono de agua es semejante al tanque: $\\frac rh=\\frac36$.",
"$r=\\frac h2$. Este paso resuelve los problemas de tanques en cálculo."
],
"ojo": "empareja lados **correspondientes**, los opuestos a ángulos iguales.",
"g": [],
"e": [
[
"Una persona de 1,8 m proyecta 2,4 m de sombra; un edificio, 20 m. ¿Qué altura tiene?",
"$\\frac{1{,}8}{2{,}4}\\cdot20=15$ m"
],
[
"Dos triángulos semejantes tienen razón $1:3$. Si el pequeño tiene área 4, ¿y el grande?",
"$4\\cdot9=36$"
],
[
"En un triángulo, una paralela a la base corta un lado en partes 4 y 6. Si el otro lado mide 15, ¿en qué partes queda?",
"Razón $4:6$: 6 y 9"
]
]
},
{
"n": "Teorema de Pitágoras",
"s": 0,
"b": "En todo triángulo **rectángulo**, con hipotenusa $c$:\n$$a^2+b^2=c^2$$\nTernas útiles: 3-4-5, 5-12-13, 8-15-17, y sus múltiplos. También funciona al revés: si se cumple, el triángulo es rectángulo.",
"ej": "Una escalera de 13 m se apoya con el pie a 5 m de la pared. ¿A qué altura llega?",
"st": [
"$h^2=169-25=144$.",
"$h=12$ m."
],
"ojo": "la hipotenusa es el lado opuesto al ángulo recto. Si buscas un cateto, se **resta**.",
"g": [],
"e": [
[
"Diagonal de un cuadrado de lado 6",
"$6\\sqrt2$"
],
[
"Altura de un triángulo equilátero de lado 4",
"$\\sqrt{16-4}=2\\sqrt3$"
],
[
"¿Es rectángulo el triángulo de lados 7, 24, 25?",
"Sí: $49+576=625$"
]
]
},
{
"n": "Perímetros y áreas de figuras planas",
"s": 0,
"b": "- Triángulo $\\frac{bh}{2}$; rectángulo $bh$; paralelogramo $bh$.\n- Trapecio $\\frac{(B+b)h}{2}$; rombo $\\frac{D\\,d}{2}$.\n- Círculo: área $\\pi r^2$, circunferencia $2\\pi r$.\n- **Herón:** $A=\\sqrt{s(s-a)(s-b)(s-c)}$, con $s$ la mitad del perímetro.",
"ej": "Un rectángulo tiene perímetro 20. Expresa el área en función de la base $x$.",
"st": [
"$2x+2h=20$, así $h=10-x$.",
"$A(x)=x(10-x)$. Así empieza todo problema de optimización."
],
"ojo": "la altura es siempre **perpendicular** a la base, no el lado inclinado.",
"g": [],
"e": [
[
"Área de un trapecio con bases 10 y 6 y altura 5",
"$\\frac{16\\cdot5}{2}=40$"
],
[
"Área del triángulo de lados 5, 6, 7",
"$s=9$: $\\sqrt{9\\cdot4\\cdot3\\cdot2}=6\\sqrt6$"
],
[
"Área entre dos círculos concéntricos de radios 5 y 3",
"$\\pi(25-9)=16\\pi$"
]
]
},
{
"n": "Circunferencia: arcos, sectores y ángulos",
"s": 0,
"b": "Con el ángulo $\\theta$ en **radianes**:\n$$\\text{arco }s=r\\theta\\qquad \\text{sector }A=\\tfrac12r^2\\theta$$\n- Ángulo central = su arco. Ángulo **inscrito** = la mitad de su arco.\n- Un ángulo inscrito en un semicírculo mide $90°$.\n- El radio es perpendicular a la tangente en el punto de contacto.",
"ej": "Halla el arco y el área del sector de radio 6 y ángulo $60°$.",
"st": [
"$60°=\\frac\\pi3$.",
"$s=6\\cdot\\frac\\pi3=2\\pi$.",
"$A=\\frac12\\cdot36\\cdot\\frac\\pi3=6\\pi$."
],
"ojo": "esas fórmulas fallan si metes el ángulo en grados.",
"g": [],
"e": [
[
"Arco de un ángulo de 2 radianes en radio 5",
"$s=10$"
],
[
"Un ángulo inscrito abarca un arco de $80°$. ¿Cuánto mide?",
"$40°$"
],
[
"Un sector de radio 4 tiene área $4\\pi$. Halla su ángulo",
"$\\frac12\\cdot16\\,\\theta=4\\pi$, $\\theta=\\frac\\pi2$"
]
]
},
{
"n": "Áreas y volúmenes: prisma, cilindro, cono y esfera",
"s": 1,
"b": "| Sólido | Volumen | Área superficial |\n| Prisma recto | $A_b\\,h$ | $2A_b+P_b h$ |\n| Cilindro | $\\pi r^2h$ | $2\\pi r^2+2\\pi rh$ |\n| Cono | $\\frac13\\pi r^2h$ | $\\pi r^2+\\pi r\\ell$ |\n| Esfera | $\\frac43\\pi r^3$ | $4\\pi r^2$ |\n\nEn el cono, $\\ell=\\sqrt{r^2+h^2}$ es la generatriz.",
"ej": "Una lata cilíndrica tiene volumen 500 cm³. Expresa su área en función de $r$.",
"st": [
"$h=\\frac{500}{\\pi r^2}$.",
"$A=2\\pi r^2+2\\pi r\\cdot\\frac{500}{\\pi r^2}=2\\pi r^2+\\frac{1000}{r}$."
],
"ojo": "si duplicas el radio de una esfera, el volumen se multiplica por 8, no por 2.",
"g": [],
"e": [
[
"Volumen de una esfera de radio 3",
"$36\\pi$"
],
[
"Volumen y área lateral del cono con $r=3$, $h=4$",
"$V=12\\pi$; $\\ell=5$, lateral $15\\pi$"
],
[
"Una caja sin tapa tiene base cuadrada de lado $x$ y altura $h$. Escribe su área",
"$x^2+4xh$"
]
]
},
{
"n": "Plano cartesiano, distancia y punto medio",
"s": 0,
"b": "$$d=\\sqrt{(x_2-x_1)^2+(y_2-y_1)^2}\\qquad M=\\left(\\frac{x_1+x_2}{2},\\frac{y_1+y_2}{2}\\right)$$\nLa distancia es Pitágoras: los catetos son las diferencias en $x$ y en $y$.",
"ej": "Distancia y punto medio entre $(-1,2)$ y $(3,5)$.",
"st": [
"$d=\\sqrt{4^2+3^2}=5$.",
"$M=\\left(1,\\frac72\\right)$."
],
"ojo": "en la distancia se **restan** coordenadas; en el punto medio se **suman**.",
"g": [],
"e": [
[
"Distancia de $(2,-3)$ al origen",
"$\\sqrt{13}$"
],
[
"$M(1,4)$ es el punto medio de $A(3,1)$ y $B$. Halla $B$",
"$(-1,7)$"
],
[
"¿Qué puntos del eje $x$ están a distancia 5 de $(1,4)$?",
"$(x-1)^2=9$: $(4,0)$ y $(-2,0)$"
]
]
},
{
"n": "Recta: pendiente y ecuaciones",
"s": 1,
"b": "$$m=\\frac{y_2-y_1}{x_2-x_1}\\qquad y-y_1=m(x-x_1)\\qquad y=mx+b$$\nLa pendiente dice cuánto cambia $y$ por cada unidad de $x$. La derivada es exactamente eso, en un instante. La forma **punto-pendiente** es la que usarás para rectas tangentes.",
"ej": "Recta que pasa por $(1,2)$ y $(3,8)$.",
"st": [
"$m=\\frac{6}{2}=3$.",
"$y-2=3(x-1)$.",
"$y=3x-1$."
],
"ojo": "recta horizontal, $m=0$. Recta vertical, la pendiente **no existe** y la ecuación es $x=c$.",
"g": [
{
"f": [
1
],
"w": [
-2.0,
4.0,
-4.0,
9.0
],
"c": "$y=3x-1$: sube 3 por cada unidad que avanza"
}
],
"e": [
[
"Pendiente entre $(-2,5)$ y $(4,2)$",
"$-\\frac12$"
],
[
"Recta con pendiente $-2$ por $(3,1)$",
"$y=-2x+7$"
],
[
"Pendiente e intersecciones de $3x+4y=12$",
"$m=-\\frac34$; corta en $(4,0)$ y $(0,3)$"
]
]
},
{
"n": "Rectas paralelas y perpendiculares",
"s": 1,
"b": "- Paralelas: $m_1=m_2$.\n- Perpendiculares: $m_1m_2=-1$, es decir $m_2=-\\frac{1}{m_1}$.\n\nLa recta **normal** a una curva es la perpendicular a la tangente, y las trayectorias ortogonales usan esta misma relación.",
"ej": "Recta perpendicular a $y=2x+1$ que pasa por $(4,3)$.",
"st": [
"$m=-\\frac12$.",
"$y-3=-\\frac12(x-4)$.",
"$y=-\\frac12x+5$."
],
"ojo": "hay que **invertir y cambiar el signo**, las dos cosas.",
"g": [],
"e": [
[
"Recta paralela a $y=3x-2$ por $(1,4)$",
"$y=3x+1$"
],
[
"¿Son perpendiculares $2x-3y=6$ y $3x+2y=1$?",
"Sí: $\\frac23\\cdot\\left(-\\frac32\\right)=-1$"
],
[
"Mediatriz del segmento de $(0,0)$ a $(4,2)$",
"Punto medio $(2,1)$, pendiente $-2$: $y=-2x+5$"
]
]
},
{
"n": "Circunferencia y parábola (ecuaciones)",
"s": 0,
"b": "$$(x-h)^2+(y-k)^2=r^2\\qquad y=a(x-h)^2+k$$\n- Circunferencia: centro $(h,k)$ y radio $r$.\n- Parábola: vértice $(h,k)$; abre hacia arriba si $a>0$. En $y=ax^2+bx+c$ el vértice está en $x=-\\frac{b}{2a}$.\n\nSi viene desarrollada, **completa el cuadrado**.",
"ej": "Centro y radio de $x^2+y^2-6x+4y-3=0$.",
"st": [
"$(x^2-6x+9)+(y^2+4y+4)=3+9+4$.",
"$(x-3)^2+(y+2)^2=16$.",
"Centro $(3,-2)$, radio 4."
],
"ojo": "en $(x+2)^2$ el centro está en $-2$, con el signo contrario.",
"g": [
{
"f": [
2
],
"w": [
-1.0,
5.0,
-4.0,
6.0
],
"c": "$y=x^2-4x+1$: vértice en $(2,-3)$"
}
],
"e": [
[
"Ecuación de la circunferencia con centro $(-1,2)$ y radio 5",
"$(x+1)^2+(y-2)^2=25$"
],
[
"Vértice de $y=x^2-4x+1$",
"$x=2$, $y=-3$: $(2,-3)$"
],
[
"Vértice y cortes con el eje $x$ de $y=-x^2+2x+3$",
"Vértice $(1,4)$; cortes $x=-1$ y $x=3$"
]
]
},
{
"n": "Elipse e hipérbola (ecuaciones)",
"s": 0,
"b": "$$\\frac{(x-h)^2}{a^2}+\\frac{(y-k)^2}{b^2}=1\\qquad \\frac{(x-h)^2}{a^2}-\\frac{(y-k)^2}{b^2}=1$$\n- **Elipse:** semiejes $a$ y $b$. Focos a distancia $c=\\sqrt{a^2-b^2}$ del centro, sobre el eje mayor (si $a>b$).\n- **Hipérbola:** focos a $c=\\sqrt{a^2+b^2}$ y asíntotas $y-k=\\pm\\frac ba(x-h)$. Abre hacia el eje de la variable **positiva**.",
"ej": "Analiza $4x^2+9y^2=36$.",
"st": [
"Divide entre 36: $\\frac{x^2}{9}+\\frac{y^2}{4}=1$.",
"Elipse con $a=3$, $b=2$.",
"$c=\\sqrt5$: focos $(\\pm\\sqrt5,0)$."
],
"ojo": "primero deja un 1 a la derecha; antes de eso no puedes leer $a$ ni $b$.",
"g": [],
"e": [
[
"Focos de $\\frac{x^2}{25}+\\frac{y^2}{16}=1$",
"$c=3$: $(\\pm3,0)$"
],
[
"Asíntotas de $\\frac{x^2}{4}-\\frac{y^2}{9}=1$",
"$y=\\pm\\frac32x$"
],
[
"Identifica $x^2-4y^2=4$",
"$\\frac{x^2}{4}-y^2=1$: hipérbola horizontal, $a=2$, $b=1$"
]
]
}
]
},
{
"n": "Trigonometría",
"intro": "De los triángulos a las ondas. Todo lo que oscila (resortes, circuitos, péndulos) se describe con senos y cosenos.",
"t": [
{
"n": "Grados y radianes",
"s": 0,
"b": "Un **radián** es el ángulo que abarca un arco igual al radio. Una vuelta completa son $2\\pi$ radianes, así que\n$$180°=\\pi\\ \\text{rad}$$\nDe grados a radianes multiplica por $\\frac{\\pi}{180}$; al revés, por $\\frac{180}{\\pi}$. En cálculo **siempre** se trabaja en radianes: solo así la derivada de $\\operatorname{sen}x$ es $\\cos x$.",
"ej": "Convierte $150°$ a radianes y $\\frac{5\\pi}{4}$ a grados.",
"st": [
"$150\\cdot\\frac{\\pi}{180}=\\frac{5\\pi}{6}$.",
"$\\frac{5\\cdot180}{4}=225°$."
],
"ojo": "revisa el modo de la calculadora (DEG o RAD) antes de cada examen.",
"g": [],
"e": [
[
"$75°$ en radianes",
"$\\frac{5\\pi}{12}$"
],
[
"$\\frac{7\\pi}{6}$ en grados",
"$210°$"
],
[
"¿En qué cuadrante está 2 radianes?",
"$2\\approx114{,}6°$: segundo cuadrante"
]
]
},
{
"n": "Razones trigonométricas en el triángulo rectángulo",
"s": 0,
"b": "$$\\operatorname{sen}\\theta=\\frac{\\text{opuesto}}{\\text{hipotenusa}}\\qquad \\cos\\theta=\\frac{\\text{adyacente}}{\\text{hipotenusa}}\\qquad \\tan\\theta=\\frac{\\text{opuesto}}{\\text{adyacente}}$$\nY sus recíprocas: $\\csc=\\frac{1}{\\operatorname{sen}}$, $\\sec=\\frac1{\\cos}$, $\\cot=\\frac1{\\tan}$.",
"ej": "Si $\\operatorname{sen}\\theta=\\frac35$ con $\\theta$ agudo, halla $\\cos\\theta$ y $\\tan\\theta$.",
"st": [
"Opuesto 3, hipotenusa 5; adyacente $\\sqrt{25-9}=4$.",
"$\\cos\\theta=\\frac45$ y $\\tan\\theta=\\frac34$."
],
"ojo": "opuesto y adyacente dependen del ángulo que mires. Dibuja el triángulo. Este dibujo es la base de la sustitución trigonométrica.",
"g": [],
"e": [
[
"Catetos 5 y 12. Halla $\\operatorname{sen}$ del ángulo opuesto al 5",
"$\\frac{5}{13}$"
],
[
"Desde 30 m de una torre se ve la punta a $60°$. ¿Altura?",
"$30\\tan60°=30\\sqrt3\\approx52$ m"
],
[
"Si $\\tan\\theta=x$ con $\\theta$ agudo, halla $\\cos\\theta$",
"Opuesto $x$, adyacente 1: $\\frac{1}{\\sqrt{1+x^2}}$"
]
]
},
{
"n": "Ángulos notables (30, 45, 60)",
"s": 0,
"b": "| $\\theta$ | $0$ | $\\frac\\pi6$ | $\\frac\\pi4$ | $\\frac\\pi3$ | $\\frac\\pi2$ |\n| $\\operatorname{sen}$ | $0$ | $\\frac12$ | $\\frac{\\sqrt2}2$ | $\\frac{\\sqrt3}2$ | $1$ |\n| $\\cos$ | $1$ | $\\frac{\\sqrt3}2$ | $\\frac{\\sqrt2}2$ | $\\frac12$ | $0$ |\n| $\\tan$ | $0$ | $\\frac{\\sqrt3}3$ | $1$ | $\\sqrt3$ | no existe |\n\nTruco: el seno es $\\frac{\\sqrt0}{2},\\frac{\\sqrt1}{2},\\frac{\\sqrt2}{2},\\frac{\\sqrt3}{2},\\frac{\\sqrt4}{2}$, y el coseno es lo mismo al revés.",
"ej": "Calcula $2\\operatorname{sen}\\frac\\pi6+\\tan^2\\frac\\pi3$.",
"st": [
"$2\\cdot\\frac12=1$.",
"$(\\sqrt3)^2=3$.",
"Total: 4."
],
"ojo": "$\\operatorname{sen}^2x$ significa $(\\operatorname{sen}x)^2$, no $\\operatorname{sen}(x^2)$.",
"g": [],
"e": [
[
"$\\cos^2 45°+\\operatorname{sen}^2 30°$",
"$\\frac12+\\frac14=\\frac34$"
],
[
"$\\tan\\frac\\pi6\\cdot\\tan\\frac\\pi3$",
"$1$"
],
[
"$\\sec\\frac\\pi3-\\csc\\frac\\pi6$",
"$2-2=0$"
]
]
},
{
"n": "Círculo unitario y signos por cuadrante",
"s": 1,
"b": "En el círculo de radio 1, el punto en el ángulo $\\theta$ es $(\\cos\\theta,\\operatorname{sen}\\theta)$. Así el seno y el coseno quedan definidos para **cualquier** ángulo.\n- I: todas positivas. II: solo seno. III: solo tangente. IV: solo coseno.\n- **Ángulo de referencia:** el agudo con el eje $x$. Da el valor; el cuadrante da el signo.\n- $\\operatorname{sen}(-\\theta)=-\\operatorname{sen}\\theta$ y $\\cos(-\\theta)=\\cos\\theta$.",
"ej": "Halla $\\operatorname{sen}\\frac{4\\pi}{3}$ y $\\cos\\frac{4\\pi}{3}$.",
"st": [
"Está en el III cuadrante; referencia $\\frac{4\\pi}{3}-\\pi=\\frac\\pi3$.",
"$\\operatorname{sen}=-\\frac{\\sqrt3}{2}$, $\\cos=-\\frac12$."
],
"ojo": "apréndete $\\cos(n\\pi)=(-1)^n$ y $\\operatorname{sen}(n\\pi)=0$. Se usan mucho en series.",
"g": [],
"e": [
[
"$\\cos\\frac{5\\pi}{6}$",
"$-\\frac{\\sqrt3}{2}$"
],
[
"$\\tan\\frac{7\\pi}{4}$",
"$-1$"
],
[
"Si $\\cos\\theta=-\\frac{5}{13}$ y $\\theta$ está en III, halla $\\operatorname{sen}\\theta$",
"$-\\frac{12}{13}$"
]
],
"fig": "circulo"
},
{
"n": "Gráficas de seno, coseno y tangente",
"s": 0,
"b": "- $\\operatorname{sen}x$ y $\\cos x$: período $2\\pi$, rango $[-1,1]$. El coseno es el seno corrido $\\frac\\pi2$ a la izquierda.\n- $\\tan x$: período $\\pi$, rango todos los reales, asíntotas verticales en $x=\\frac\\pi2+n\\pi$.\n\nSeno pasa por el origen; coseno arranca en 1.",
"ej": "¿Dónde vale cero $\\operatorname{sen}x$ y dónde $\\cos x$?",
"st": [
"$\\operatorname{sen}x=0$ en $x=n\\pi$.",
"$\\cos x=0$ en $x=\\frac\\pi2+n\\pi$."
],
"ojo": "$\\operatorname{sen}x=2$ no tiene solución real: se sale del rango.",
"g": [
{
"f": [
3,
4
],
"w": [
-6.5,
6.5,
-1.6,
1.6
],
"c": "Azul: seno. Rojo: coseno"
}
],
"e": [
[
"Máximo de $\\operatorname{sen}x$ en $[0,2\\pi]$ y dónde ocurre",
"Vale 1 en $x=\\frac\\pi2$"
],
[
"Dominio de $\\tan x$",
"Todos los reales menos $x=\\frac\\pi2+n\\pi$"
],
[
"¿Cuántas veces vale cero $\\cos x$ en $[0,4\\pi]$?",
"Cuatro: $\\frac\\pi2,\\frac{3\\pi}2,\\frac{5\\pi}2,\\frac{7\\pi}2$"
]
]
},
{
"n": "Amplitud, periodo y fase",
"s": 1,
"b": "$$y=A\\operatorname{sen}(\\omega x+\\varphi)+D$$\n- **Amplitud** $|A|$; **período** $T=\\frac{2\\pi}{\\omega}$; **desplazamiento** horizontal $-\\frac{\\varphi}{\\omega}$; línea media $y=D$.\n\nToda combinación con la misma $\\omega$ es una sola onda:\n$$a\\cos\\omega t+b\\operatorname{sen}\\omega t=R\\cos(\\omega t-\\delta),\\quad R=\\sqrt{a^2+b^2},\\ \\tan\\delta=\\frac ba$$\n(con $\\delta$ en el cuadrante del punto $(a,b)$). Así se lee la amplitud de un resorte.",
"ej": "Amplitud, período y desplazamiento de $y=3\\operatorname{sen}\\left(2x-\\frac\\pi2\\right)+1$.",
"st": [
"Amplitud 3, línea media $y=1$.",
"$T=\\frac{2\\pi}2=\\pi$.",
"$2\\left(x-\\frac\\pi4\\right)$: se corre $\\frac\\pi4$ a la derecha."
],
"ojo": "factoriza $\\omega$ antes de leer el desplazamiento.",
"g": [
{
"f": [
5,
6
],
"w": [
-3.5,
3.5,
-3.0,
5.0
],
"c": "$y=3\\operatorname{sen}(2x)+1$: amplitud 3, período $\\pi$"
}
],
"e": [
[
"Período de $\\cos\\frac x3$",
"$6\\pi$"
],
[
"Amplitud de $3\\cos2t+4\\operatorname{sen}2t$",
"$\\sqrt{9+16}=5$"
],
[
"Escribe una onda seno de amplitud 2 y período 4",
"$y=2\\operatorname{sen}\\left(\\frac\\pi2x\\right)$"
]
]
},
{
"n": "Identidades recíprocas, de cociente y pitagóricas",
"s": 1,
"b": "$$\\operatorname{sen}^2x+\\cos^2x=1\\qquad 1+\\tan^2x=\\sec^2x\\qquad 1+\\cot^2x=\\csc^2x$$\n$$\\tan x=\\frac{\\operatorname{sen}x}{\\cos x}\\qquad \\cot x=\\frac{\\cos x}{\\operatorname{sen}x}$$\nLa segunda y la tercera salen de dividir la primera entre $\\cos^2x$ y $\\operatorname{sen}^2x$. No tienes que memorizar las tres.",
"ej": "Simplifica $\\dfrac{1-\\cos^2x}{\\operatorname{sen}x\\cos x}$.",
"st": [
"$\\frac{\\operatorname{sen}^2x}{\\operatorname{sen}x\\cos x}=\\frac{\\operatorname{sen}x}{\\cos x}=\\tan x$."
],
"ojo": "$\\operatorname{sen}x+\\cos x$ no es 1. La identidad es con los cuadrados.",
"g": [],
"e": [
[
"Simplifica $\\sec x\\cos x-\\cos^2x$",
"$1-\\cos^2x=\\operatorname{sen}^2x$"
],
[
"Simplifica $(1+\\tan^2x)\\cos^2x$",
"$1$"
],
[
"Simplifica $\\sqrt{9-9\\operatorname{sen}^2\\theta}$ con $\\theta$ agudo",
"$3\\cos\\theta$"
]
]
},
{
"n": "Suma y diferencia de ángulos",
"s": 1,
"b": "$$\\operatorname{sen}(a\\pm b)=\\operatorname{sen}a\\cos b\\pm\\cos a\\operatorname{sen}b$$\n$$\\cos(a\\pm b)=\\cos a\\cos b\\mp\\operatorname{sen}a\\operatorname{sen}b$$\n$$\\tan(a\\pm b)=\\frac{\\tan a\\pm\\tan b}{1\\mp\\tan a\\tan b}$$\nEn el coseno el signo se **invierte**.",
"ej": "Calcula $\\cos75°$ exacto.",
"st": [
"$\\cos(45°+30°)=\\frac{\\sqrt2}2\\cdot\\frac{\\sqrt3}2-\\frac{\\sqrt2}2\\cdot\\frac12$.",
"$\\frac{\\sqrt6-\\sqrt2}{4}$."
],
"ojo": "$\\operatorname{sen}(a+b)\\neq\\operatorname{sen}a+\\operatorname{sen}b$. El seno no es un factor que se reparte.",
"g": [],
"e": [
[
"$\\operatorname{sen}15°$",
"$\\frac{\\sqrt6-\\sqrt2}{4}$"
],
[
"Simplifica $\\operatorname{sen}\\left(x+\\frac\\pi2\\right)$",
"$\\cos x$"
],
[
"Simplifica $\\cos(\\pi-x)$",
"$-\\cos x$"
]
]
},
{
"n": "Ángulo doble y ángulo medio",
"s": 1,
"b": "$$\\operatorname{sen}2x=2\\operatorname{sen}x\\cos x\\qquad \\cos2x=\\cos^2x-\\operatorname{sen}^2x=2\\cos^2x-1=1-2\\operatorname{sen}^2x$$\nAl despejar salen las de **reducción de potencia**, que resuelven integrales:\n$$\\operatorname{sen}^2x=\\frac{1-\\cos2x}{2}\\qquad \\cos^2x=\\frac{1+\\cos2x}{2}$$",
"ej": "Si $\\operatorname{sen}x=\\frac35$ y $x$ es agudo, halla $\\operatorname{sen}2x$ y $\\cos2x$.",
"st": [
"$\\cos x=\\frac45$.",
"$\\operatorname{sen}2x=2\\cdot\\frac35\\cdot\\frac45=\\frac{24}{25}$.",
"$\\cos2x=1-2\\cdot\\frac9{25}=\\frac7{25}$."
],
"ojo": "$\\operatorname{sen}2x\\neq2\\operatorname{sen}x$.",
"g": [],
"e": [
[
"Simplifica $\\dfrac{\\operatorname{sen}2x}{\\operatorname{sen}x}$",
"$2\\cos x$"
],
[
"Escribe $\\cos^23x$ sin cuadrados",
"$\\frac{1+\\cos6x}{2}$"
],
[
"$\\cos\\frac\\pi8$ exacto",
"$\\sqrt{\\frac{1+\\frac{\\sqrt2}2}{2}}=\\frac{\\sqrt{2+\\sqrt2}}{2}$"
]
]
},
{
"n": "Identidades de producto a suma",
"s": 0,
"b": "$$\\operatorname{sen}a\\cos b=\\tfrac12[\\operatorname{sen}(a+b)+\\operatorname{sen}(a-b)]$$\n$$\\cos a\\cos b=\\tfrac12[\\cos(a-b)+\\cos(a+b)]$$\n$$\\operatorname{sen}a\\operatorname{sen}b=\\tfrac12[\\cos(a-b)-\\cos(a+b)]$$\nSe obtienen sumando o restando las fórmulas de $a\\pm b$. Convierten productos difíciles de integrar en sumas fáciles.",
"ej": "Escribe $\\operatorname{sen}5x\\cos3x$ como suma.",
"st": [
"$\\frac12[\\operatorname{sen}8x+\\operatorname{sen}2x]$."
],
"ojo": "si queda $\\operatorname{sen}(-2x)$, conviértelo en $-\\operatorname{sen}2x$.",
"g": [],
"e": [
[
"$\\cos4x\\cos2x$",
"$\\frac12[\\cos2x+\\cos6x]$"
],
[
"$\\operatorname{sen}3x\\operatorname{sen}x$",
"$\\frac12[\\cos2x-\\cos4x]$"
],
[
"$\\operatorname{sen}x\\cos4x$",
"$\\frac12[\\operatorname{sen}5x-\\operatorname{sen}3x]$"
]
]
},
{
"n": "Demostración de identidades",
"s": 0,
"b": "Trabaja **un solo lado** (el más complicado) hasta llegar al otro. Estrategias:\n- Pasa todo a senos y cosenos.\n- Suma fracciones con denominador común.\n- Factoriza o multiplica por el conjugado, por ejemplo $1-\\operatorname{sen}x$.\n- Busca cuadrados para usar las pitagóricas.",
"ej": "Demuestra $\\dfrac{\\cos x}{1-\\operatorname{sen}x}=\\sec x+\\tan x$.",
"st": [
"Multiplica arriba y abajo por $1+\\operatorname{sen}x$: $\\frac{\\cos x(1+\\operatorname{sen}x)}{1-\\operatorname{sen}^2x}$.",
"$=\\frac{\\cos x(1+\\operatorname{sen}x)}{\\cos^2x}=\\frac{1+\\operatorname{sen}x}{\\cos x}$.",
"$=\\sec x+\\tan x$."
],
"ojo": "no pases términos de un lado al otro. Eso supone cierto lo que quieres demostrar.",
"g": [],
"e": [
[
"Demuestra $\\tan x+\\cot x=\\sec x\\csc x$",
"$\\frac{\\operatorname{sen}^2x+\\cos^2x}{\\operatorname{sen}x\\cos x}=\\frac1{\\operatorname{sen}x\\cos x}=\\sec x\\csc x$"
],
[
"Demuestra $\\cos^4x-\\operatorname{sen}^4x=\\cos2x$",
"Diferencia de cuadrados: $(\\cos^2x-\\operatorname{sen}^2x)(1)=\\cos2x$"
],
[
"Demuestra $\\dfrac{1-\\cos2x}{\\operatorname{sen}2x}=\\tan x$",
"$\\frac{2\\operatorname{sen}^2x}{2\\operatorname{sen}x\\cos x}=\\tan x$"
]
]
},
{
"n": "Ecuaciones trigonométricas",
"s": 0,
"b": "1. Deja una sola función trigonométrica (usa identidades o factoriza).\n2. Halla las soluciones en una vuelta con el círculo unitario.\n3. Suma $2n\\pi$ (seno y coseno) o $n\\pi$ (tangente) para la solución general.",
"ej": "Resuelve $2\\operatorname{sen}^2x-\\operatorname{sen}x-1=0$ en $[0,2\\pi)$.",
"st": [
"Con $u=\\operatorname{sen}x$: $(2u+1)(u-1)=0$.",
"$\\operatorname{sen}x=1$: $x=\\frac\\pi2$.",
"$\\operatorname{sen}x=-\\frac12$: $x=\\frac{7\\pi}6,\\frac{11\\pi}6$."
],
"ojo": "no dividas entre $\\operatorname{sen}x$ ni $\\cos x$: perderías soluciones. Factoriza.",
"g": [],
"e": [
[
"$2\\cos x=1$ en $[0,2\\pi)$",
"$\\frac\\pi3,\\frac{5\\pi}3$"
],
[
"$\\operatorname{sen}2x=\\cos x$ en $[0,2\\pi)$",
"$\\cos x(2\\operatorname{sen}x-1)=0$: $\\frac\\pi6,\\frac\\pi2,\\frac{5\\pi}6,\\frac{3\\pi}2$"
],
[
"$\\tan x=-1$, solución general",
"$x=\\frac{3\\pi}4+n\\pi$"
]
]
},
{
"n": "Funciones trigonométricas inversas",
"s": 1,
"b": "Contestan \"¿qué ángulo tiene este seno?\". Para que sean funciones se restringe el rango:\n- $\\arcsin x$ en $\\left[-\\frac\\pi2,\\frac\\pi2\\right]$; $\\arccos x$ en $[0,\\pi]$; $\\arctan x$ en $\\left(-\\frac\\pi2,\\frac\\pi2\\right)$.\n\nPara simplificar $\\cos(\\arctan x)$ y parecidas, **dibuja el triángulo**.",
"ej": "Calcula $\\arccos\\left(-\\frac12\\right)$ y simplifica $\\operatorname{sen}(\\arctan x)$.",
"st": [
"Ángulo en $[0,\\pi]$ con coseno $-\\frac12$: $\\frac{2\\pi}3$.",
"Opuesto $x$, adyacente 1, hipotenusa $\\sqrt{1+x^2}$: $\\frac{x}{\\sqrt{1+x^2}}$."
],
"ojo": "$\\operatorname{sen}^{-1}x$ es el arcoseno, no $\\frac{1}{\\operatorname{sen}x}$.",
"g": [
{
"f": [
7,
8,
9
],
"w": [
-8.0,
8.0,
-2.2,
2.2
],
"c": "$\\arctan x$ se acerca a $\\pm\\frac\\pi2$ sin llegar"
}
],
"e": [
[
"$\\arctan(-\\sqrt3)$",
"$-\\frac\\pi3$"
],
[
"$\\cos\\left(\\arcsin\\frac{4}{5}\\right)$",
"$\\frac35$"
],
[
"$\\arcsin\\left(\\operatorname{sen}\\frac{5\\pi}6\\right)$",
"$\\frac\\pi6$, porque debe caer en $\\left[-\\frac\\pi2,\\frac\\pi2\\right]$"
]
]
},
{
"n": "Ley de senos y ley de cosenos",
"s": 0,
"b": "Sirven para triángulos **que no son rectángulos**:\n$$\\frac{a}{\\operatorname{sen}A}=\\frac{b}{\\operatorname{sen}B}=\\frac{c}{\\operatorname{sen}C}\\qquad c^2=a^2+b^2-2ab\\cos C$$\n- Senos: cuando conoces un lado y su ángulo opuesto.\n- Cosenos: cuando conoces LAL o LLL.\n- Área: $\\frac12ab\\operatorname{sen}C$.",
"ej": "Lados 5 y 8 con ángulo de $60°$ entre ellos. Halla el tercero.",
"st": [
"$c^2=25+64-2\\cdot5\\cdot8\\cdot\\frac12=49$.",
"$c=7$."
],
"ojo": "con LLA la ley de senos puede dar **dos** triángulos, porque $\\operatorname{sen}\\theta=\\operatorname{sen}(180°-\\theta)$.",
"g": [],
"e": [
[
"$A=30°$, $B=45°$, $a=10$. Halla $b$",
"$b=\\frac{10\\cdot\\frac{\\sqrt2}2}{\\frac12}=10\\sqrt2$"
],
[
"Lados 3, 5 y 7. Halla el ángulo mayor",
"$\\cos C=\\frac{9+25-49}{30}=-\\frac12$: $120°$"
],
[
"Área del triángulo con lados 6 y 10 y ángulo $30°$ entre ellos",
"$\\frac12\\cdot60\\cdot\\frac12=15$"
]
]
},
{
"n": "Forma polar de complejos y fórmula de Euler",
"s": 1,
"b": "$$e^{i\\theta}=\\cos\\theta+i\\operatorname{sen}\\theta$$\nTodo complejo se escribe $z=re^{i\\theta}$, con $r=\\sqrt{a^2+b^2}$ y $\\theta$ su ángulo. Multiplicar: multiplica módulos y suma ángulos. **De Moivre:** $z^n=r^ne^{in\\theta}$.\n\nEs la razón de que las raíces complejas $\\alpha\\pm\\beta i$ produzcan soluciones $e^{\\alpha x}\\cos\\beta x$ y $e^{\\alpha x}\\operatorname{sen}\\beta x$:\n$$e^{(\\alpha+\\beta i)x}=e^{\\alpha x}(\\cos\\beta x+i\\operatorname{sen}\\beta x)$$",
"ej": "Calcula $(1+i)^8$.",
"st": [
"$r=\\sqrt2$, $\\theta=\\frac\\pi4$.",
"$(\\sqrt2)^8e^{i\\,2\\pi}=16$."
],
"ojo": "halla $\\theta$ mirando el cuadrante. $\\arctan$ solo no distingue $1+i$ de $-1-i$.",
"g": [],
"e": [
[
"Forma polar de $-2i$",
"$2e^{-i\\pi/2}$"
],
[
"$e^{i\\pi}$",
"$-1$"
],
[
"Escribe $e^{(-1+3i)x}$ con senos y cosenos",
"$e^{-x}(\\cos3x+i\\operatorname{sen}3x)$"
]
]
}
]
},
{
"n": "Precálculo",
"intro": "Las funciones, protagonistas de todo lo que sigue. Al terminar deberías poder imaginar una gráfica con solo ver la fórmula.",
"t": [
{
"n": "Concepto de función, dominio y rango",
"s": 0,
"b": "Una función asigna a cada entrada $x$ **una sola** salida $f(x)$. Gráficamente: ninguna recta vertical la corta dos veces.\n- **Dominio:** las $x$ permitidas. Cuídate de tres cosas: denominador $\\neq0$, raíz par de número $\\ge0$, logaritmo de número $>0$.\n- **Rango:** los valores que toma $y$.",
"ej": "Dominio de $f(x)=\\dfrac{\\sqrt{x+3}}{x-1}$.",
"st": [
"Raíz: $x\\ge-3$.",
"Denominador: $x\\neq1$.",
"$[-3,1)\\cup(1,\\infty)$."
],
"ojo": "$f(x+h)$ se obtiene reemplazando **toda** $x$ por $(x+h)$, con paréntesis. No es $f(x)+h$.",
"g": [],
"e": [
[
"Dominio de $\\ln(4-x)$",
"$x<4$: $(-\\infty,4)$"
],
[
"Dominio y rango de $\\sqrt{9-x^2}$",
"Dominio $[-3,3]$, rango $[0,3]$"
],
[
"Si $f(x)=x^2-3x$, calcula $f(x+h)-f(x)$",
"$2xh+h^2-3h$"
]
]
},
{
"n": "Operaciones y composición de funciones",
"s": 1,
"b": "Componer es meter una función dentro de otra: $(f\\circ g)(x)=f(g(x))$. Primero actúa $g$, después $f$.\nSaber **descomponer** es igual de importante: reconocer en $\\operatorname{sen}(x^2)$ un seno por fuera y $x^2$ por dentro es la regla de la cadena.",
"ej": "Con $f(x)=x^2+1$ y $g(x)=3x-2$, halla $f\\circ g$ y $g\\circ f$.",
"st": [
"$f(g(x))=(3x-2)^2+1=9x^2-12x+5$.",
"$g(f(x))=3(x^2+1)-2=3x^2+1$."
],
"ojo": "el orden importa: en general $f\\circ g\\neq g\\circ f$.",
"g": [],
"e": [
[
"$f(x)=\\sqrt x$, $g(x)=x-5$. Halla $(f\\circ g)(9)$",
"$\\sqrt4=2$"
],
[
"Descompón $e^{-3x^2}$",
"Fuera $e^u$, dentro $u=-3x^2$"
],
[
"$f(x)=\\frac1x$, $g(x)=\\frac{1}{x+1}$. Halla $f\\circ g$",
"$x+1$, con $x\\neq-1$"
]
]
},
{
"n": "Función inversa",
"s": 0,
"b": "$f^{-1}$ deshace lo que hace $f$: $f^{-1}(f(x))=x$. Existe si $f$ es **uno a uno** (ninguna horizontal la corta dos veces). Su gráfica es el reflejo en $y=x$; dominio y rango se intercambian.\nPara hallarla: escribe $y=f(x)$, intercambia $x$ y $y$, despeja $y$.",
"ej": "Inversa de $f(x)=\\dfrac{2x+1}{x-3}$.",
"st": [
"$x=\\frac{2y+1}{y-3}$.",
"$xy-3x=2y+1$, $y(x-2)=3x+1$.",
"$f^{-1}(x)=\\frac{3x+1}{x-2}$."
],
"ojo": "$f^{-1}(x)$ no es $\\frac{1}{f(x)}$.",
"g": [
{
"f": [
10,
11,
12
],
"w": [
-4.0,
5.0,
-4.0,
5.0
],
"c": "$e^x$ (azul) y $\\ln x$ (roja) son reflejos en la recta $y=x$"
}
],
"e": [
[
"Inversa de $f(x)=5x-4$",
"$\\frac{x+4}5$"
],
[
"Inversa de $f(x)=x^3+2$",
"$\\sqrt[3]{x-2}$"
],
[
"¿Tiene inversa $x^2$ en todos los reales?",
"No, no es uno a uno. Sí la tiene en $[0,\\infty)$: $\\sqrt x$"
]
]
},
{
"n": "Traslaciones, reflexiones y escalamientos",
"s": 0,
"b": "Desde la gráfica de $f(x)$, con $c>0$:\n- $f(x)+c$ sube; $f(x)-c$ baja.\n- $f(x-c)$ se corre a la **derecha**; $f(x+c)$ a la izquierda.\n- $-f(x)$ refleja en el eje $x$; $f(-x)$ en el eje $y$.\n- $a\\,f(x)$ estira en vertical; $f(bx)$ con $b>1$ comprime en horizontal.",
"ej": "Describe $y=-2\\sqrt{x+3}+1$ a partir de $\\sqrt x$.",
"st": [
"3 a la izquierda.",
"Estira por 2 y refleja en el eje $x$.",
"Sube 1."
],
"ojo": "lo que está **dentro** con la $x$ actúa al revés de lo que parece.",
"g": [
{
"f": [
13,
14
],
"w": [
-3.0,
5.0,
-1.0,
8.0
],
"c": "$x^2$ (azul) y $(x-2)^2+1$ (roja): dos a la derecha y una arriba"
}
],
"e": [
[
"Corre $y=|x|$ 4 a la izquierda y 2 hacia abajo",
"$y=|x+4|-2$"
],
[
"¿Qué hace $f(2x)$ a la gráfica?",
"La comprime horizontalmente a la mitad"
],
[
"Vértice de $y=-(x-1)^2+5$",
"$(1,5)$, abre hacia abajo"
]
]
},
{
"n": "Funciones pares e impares",
"s": 0,
"b": "- **Par:** $f(-x)=f(x)$. Simétrica respecto al eje $y$. Ejemplos: $x^2$, $\\cos x$, $|x|$.\n- **Impar:** $f(-x)=-f(x)$. Simétrica respecto al origen. Ejemplos: $x^3$, $\\operatorname{sen}x$, $\\tan x$.\n\nAtajo valioso: $\\int_{-a}^{a}$ de una impar es 0, y de una par es el doble de $\\int_0^a$.",
"ej": "Clasifica $f(x)=\\dfrac{x^3}{x^2+1}$.",
"st": [
"$f(-x)=\\frac{-x^3}{x^2+1}=-f(x)$: impar."
],
"ojo": "muchas funciones no son ni pares ni impares, como $x^2+x$.",
"g": [],
"e": [
[
"Clasifica $x^4-3x^2+1$",
"Par"
],
[
"Clasifica $x\\operatorname{sen}x$",
"$(-x)(-\\operatorname{sen}x)=x\\operatorname{sen}x$: par"
],
[
"Clasifica $e^x$",
"Ninguna: $e^{-x}$ no es $e^x$ ni $-e^x$"
]
]
},
{
"n": "Funciones lineales, cuadráticas y polinómicas",
"s": 0,
"b": "- Un polinomio de grado $n$ tiene a lo sumo $n$ raíces reales y $n-1$ vueltas.\n- Los **extremos** los decide el término de mayor grado: par y positivo, ambos suben; impar y positivo, baja a la izquierda y sube a la derecha.\n- En una raíz de multiplicidad **impar** la gráfica cruza; de multiplicidad **par** toca y rebota.",
"ej": "Bosqueja $f(x)=x(x-2)^2$.",
"st": [
"Raíz 0 (simple, cruza) y 2 (doble, rebota).",
"Grado 3 positivo: viene de abajo y sube a la derecha."
],
"ojo": "el término principal manda solo lejos del origen.",
"g": [
{
"f": [
15
],
"w": [
-1.5,
3.8,
-3.0,
4.0
],
"c": "$x(x-2)^2$: cruza en 0 y rebota en 2"
}
],
"e": [
[
"Comportamiento de $-2x^4+x$ cuando $x\\to\\pm\\infty$",
"Baja en ambos lados"
],
[
"Raíces de $x^3-x$ y cómo se comporta en ellas",
"$-1,0,1$; las cruza todas"
],
[
"Polinomio de grado 3 con raíces $1,2,-1$ y $f(0)=4$",
"$2(x-1)(x-2)(x+1)$"
]
]
},
{
"n": "Funciones racionales y asíntotas",
"s": 0,
"b": "Para $\\frac{P(x)}{Q(x)}$, simplifica primero:\n- **Vertical:** donde $Q=0$ después de simplificar. Si el factor se cancela hay un **hueco**, no una asíntota.\n- **Horizontal:** grado de $P$ menor, $y=0$; iguales, cociente de coeficientes principales; mayor, no hay.\n- **Oblicua:** si el grado de $P$ supera en 1 al de $Q$, es el cociente de la división.",
"ej": "Asíntotas de $\\dfrac{x^2-1}{x^2-3x+2}$.",
"st": [
"$\\frac{(x-1)(x+1)}{(x-1)(x-2)}=\\frac{x+1}{x-2}$: hueco en $x=1$.",
"Vertical $x=2$; horizontal $y=1$."
],
"ojo": "la gráfica **sí** puede cruzar una asíntota horizontal; una vertical, nunca.",
"g": [
{
"f": [
16,
17
],
"w": [
-6.0,
8.0,
-6.0,
10.0
],
"c": "$\\frac{2x+1}{x-1}$ se acerca a $x=1$ y a $y=2$"
}
],
"e": [
[
"Asíntotas de $\\frac{3x}{x+4}$",
"$x=-4$, $y=3$"
],
[
"Asíntota oblicua de $\\frac{x^2+1}{x}$",
"$y=x$"
],
[
"¿Qué pasa en $x=3$ con $\\frac{x^2-9}{x-3}$?",
"Hueco en $(3,6)$"
]
]
},
{
"n": "Funciones a trozos",
"s": 1,
"b": "Usan una fórmula distinta en cada tramo. Para evaluar, mira primero **a qué tramo pertenece** $x$.\n$$f(x)=\\begin{cases}x^2 & x<1\\\\ 3-x & x\\ge1\\end{cases}$$\nLa más importante para lo que viene es el **escalón unitario** $u(t-a)$: vale 0 antes de $a$ y 1 después. Modela un interruptor que se enciende.",
"ej": "Con la $f$ de arriba, halla $f(-2)$, $f(1)$ y $f(4)$.",
"st": [
"$-2<1$: $(-2)^2=4$.",
"$1\\ge1$: $3-1=2$.",
"$f(4)=-1$."
],
"ojo": "en la frontera solo vale el tramo que tiene el igual.",
"g": [
{
"f": [
18,
19
],
"w": [
-2.0,
4.0,
-1.0,
4.5
],
"c": "La $f$ de arriba salta en $x=1$"
}
],
"e": [
[
"Escribe $|x-2|$ a trozos",
"$x-2$ si $x\\ge2$; $2-x$ si $x<2$"
],
[
"¿Cuánto vale $u(t-3)$ en $t=2$ y en $t=5$?",
"$0$ y $1$"
],
[
"Escribe con escalones: 5 entre $t=1$ y $t=4$, 0 en el resto",
"$5[u(t-1)-u(t-4)]$"
]
]
},
{
"n": "Función exponencial y número e",
"s": 1,
"b": "$f(x)=a^x$ con $a>0$, $a\\neq1$: siempre positiva, pasa por $(0,1)$ y tiene asíntota $y=0$. Crece si $a>1$, decrece si $0<a<1$.\n$$e=\\lim_{n\\to\\infty}\\left(1+\\frac1n\\right)^n\\approx2{,}71828$$\n$e^x$ es especial porque **es su propia derivada**. Por eso resuelve las ecuaciones diferenciales donde el cambio es proporcional a la cantidad.",
"ej": "Simplifica $\\dfrac{e^{3x}\\cdot e^{-x}}{(e^x)^2}$.",
"st": [
"Exponentes: $3x-x-2x=0$.",
"$e^0=1$."
],
"ojo": "$e^{a+b}=e^ae^b$, no $e^a+e^b$. Por eso la constante $e^{x+C}$ se vuelve $Ae^x$.",
"g": [
{
"f": [
20,
21
],
"w": [
-3.0,
3.0,
-0.5,
6.0
],
"c": "$e^x$ crece (azul); $e^{-x}$ decae (roja)"
}
],
"e": [
[
"¿A qué se acerca $e^{-2t}$ cuando $t$ crece?",
"A 0. Es un término transitorio"
],
[
"Factoriza $e^{2x}-e^x$",
"$e^x(e^x-1)$"
],
[
"Resuelve $e^{2x}-3e^x+2=0$",
"Con $u=e^x$: $u=1,2$; $x=0$ o $x=\\ln2$"
]
]
},
{
"n": "Logaritmos y sus propiedades",
"s": 1,
"b": "$\\log_ab=c$ significa $a^c=b$. El natural es $\\ln x=\\log_ex$, solo para $x>0$.\n$$\\ln(ab)=\\ln a+\\ln b\\qquad \\ln\\frac ab=\\ln a-\\ln b\\qquad \\ln a^n=n\\ln a$$\n$$\\ln e^x=x\\qquad e^{\\ln x}=x\\qquad \\log_ab=\\frac{\\ln b}{\\ln a}$$",
"ej": "Simplifica $e^{3\\ln x}$ y $e^{-\\ln x}$ ($x>0$).",
"st": [
"$3\\ln x=\\ln x^3$, así $e^{\\ln x^3}=x^3$.",
"$e^{\\ln x^{-1}}=\\frac1x$. Este paso es el del **factor integrante**."
],
"ojo": "$\\ln(a+b)$ no se separa, y $e^{3\\ln x}$ no es $3x$.",
"g": [],
"e": [
[
"$\\log_2 32$",
"$5$"
],
[
"Expande $\\ln\\dfrac{x^2\\sqrt y}{z}$",
"$2\\ln x+\\frac12\\ln y-\\ln z$"
],
[
"Simplifica $e^{-2\\ln(x+1)}$",
"$\\frac{1}{(x+1)^2}$"
]
]
},
{
"n": "Ecuaciones exponenciales y logarítmicas",
"s": 1,
"b": "- Incógnita en el exponente: aísla la exponencial y aplica $\\ln$.\n- Incógnita dentro del logaritmo: junta en un solo $\\ln$ y aplica $e$. **Verifica** que los argumentos sean positivos.",
"ej": "Resuelve $\\ln x+\\ln(x-3)=\\ln10$.",
"st": [
"$x(x-3)=10$.",
"$x^2-3x-10=0$: $x=5$ o $x=-2$.",
"$-2$ se descarta. Solución $x=5$."
],
"ojo": "aísla antes de aplicar $\\ln$. De $5e^{2x}=20$ pasa a $e^{2x}=4$.",
"g": [],
"e": [
[
"$5e^{2x}=20$",
"$x=\\frac{\\ln4}2=\\ln2$"
],
[
"$3^{x+1}=7$",
"$x=\\frac{\\ln7}{\\ln3}-1$"
],
[
"$\\ln(2x-1)=3$",
"$x=\\frac{e^3+1}2$"
]
]
},
{
"n": "Crecimiento y decaimiento exponencial",
"s": 1,
"b": "Cuando algo crece en proporción a lo que hay:\n$$y(t)=y_0e^{kt}$$\n- $k>0$: crecimiento; tiempo de duplicación $\\frac{\\ln2}{k}$.\n- $k<0$: decaimiento; vida media $\\frac{\\ln2}{|k|}$.",
"ej": "Un cultivo pasa de 200 a 800 bacterias en 3 h. ¿Cuántas habrá en 5 h?",
"st": [
"$800=200e^{3k}$, $k=\\frac{\\ln4}3$.",
"$y(5)=200\\cdot4^{5/3}\\approx2016$."
],
"ojo": "no redondees $k$ temprano. Déjalo como $\\frac{\\ln4}{3}$ hasta el final.",
"g": [],
"e": [
[
"Una sustancia tiene vida media de 8 días. ¿Qué fracción queda a los 24?",
"Tres vidas medias: $\\frac18$"
],
[
"¿Cuánto tarda en duplicarse un capital al 6 % anual continuo?",
"$\\frac{\\ln2}{0{,}06}\\approx11{,}55$ años"
],
[
"Quedan 30 g de 100 g después de 10 h. Halla $k$",
"$k=\\frac{\\ln0{,}3}{10}\\approx-0{,}1204$"
]
]
},
{
"n": "Funciones hiperbólicas",
"s": 0,
"b": "$$\\operatorname{senh}x=\\frac{e^x-e^{-x}}2\\qquad \\cosh x=\\frac{e^x+e^{-x}}2\\qquad \\tanh x=\\frac{\\operatorname{senh}x}{\\cosh x}$$\nSe parecen a las trigonométricas, pero con signos distintos: $\\cosh^2x-\\operatorname{senh}^2x=1$. El coseno hiperbólico es la forma de un cable colgante.",
"ej": "Comprueba $\\cosh^2x-\\operatorname{senh}^2x=1$.",
"st": [
"$\\frac{(e^{2x}+2+e^{-2x})-(e^{2x}-2+e^{-2x})}4$.",
"$\\frac44=1$."
],
"ojo": "en la identidad va un **menos**, no un más.",
"g": [
{
"f": [
22,
23
],
"w": [
-3.0,
3.0,
-5.0,
6.0
],
"c": "$\\operatorname{senh}x$ (azul) y $\\cosh x$ (roja)"
}
],
"e": [
[
"$\\cosh0$ y $\\operatorname{senh}0$",
"$1$ y $0$"
],
[
"Calcula $\\operatorname{senh}(\\ln2)$",
"$\\frac{2-\\frac12}2=\\frac34$"
],
[
"Escribe $e^x$ con hiperbólicas",
"$\\cosh x+\\operatorname{senh}x$"
]
]
}
]
},
{
"n": "Cálculo diferencial",
"intro": "La matemática del cambio. Una ecuación diferencial es una ecuación donde la incógnita aparece derivada: aquí aprendes a leerla.",
"t": [
{
"n": "Límites: idea intuitiva y gráfica",
"s": 0,
"b": "$\\lim_{x\\to a}f(x)=L$ quiere decir que $f(x)$ se acerca a $L$ tanto como quieras cuando $x$ se acerca a $a$, **sin importar qué pasa en $a$**. La función puede ni estar definida ahí.",
"ej": "Estima $\\lim_{x\\to1}\\dfrac{x^2-1}{x-1}$ con valores cercanos.",
"st": [
"$x=0{,}9$: $1{,}9$. $x=0{,}99$: $1{,}99$.",
"$x=1{,}1$: $2{,}1$. $x=1{,}01$: $2{,}01$.",
"El límite es 2."
],
"ojo": "el límite y el valor de la función son preguntas distintas.",
"g": [
{
"f": [
24
],
"w": [
-2.0,
4.0,
-1.0,
5.0
],
"c": "$\\frac{x^2-1}{x-1}$ se acerca a 2 en $x=1$, aunque ahí hay un hueco"
}
],
"e": [
[
"$\\lim_{x\\to3}(2x-1)$",
"$5$"
],
[
"Si $f(2)=7$ pero cerca de 2 la función se acerca a 4, ¿cuánto vale el límite en 2?",
"$4$. El valor $f(2)$ no influye"
],
[
"¿Existe $\\lim_{x\\to0}\\operatorname{sen}\\frac1x$?",
"No: oscila entre $-1$ y $1$ sin acercarse a nada"
]
]
},
{
"n": "Límites laterales",
"s": 0,
"b": "- $\\lim_{x\\to a^-}$: acercándose por la izquierda.\n- $\\lim_{x\\to a^+}$: por la derecha.\n\nEl límite existe **si y solo si** ambos existen y son iguales. Son obligatorios en funciones a trozos y con valor absoluto.",
"ej": "Halla $\\lim_{x\\to0}\\dfrac{|x|}x$.",
"st": [
"Derecha: $\\frac xx=1$.",
"Izquierda: $\\frac{-x}x=-1$.",
"Son distintos: el límite no existe."
],
"ojo": "$a^-$ no significa número negativo, sino un poco menor que $a$.",
"g": [
{
"f": [
25
],
"w": [
-3.0,
3.0,
-2.0,
2.0
],
"c": "$\\frac{|x|}{x}$ salta de $-1$ a $1$"
}
],
"e": [
[
"$f(x)=\\begin{cases}x+1&x<2\\\\x^2-1&x\\ge2\\end{cases}$. Halla $\\lim_{x\\to2}f$",
"Izquierda 3, derecha 3: vale $3$"
],
[
"$\\lim_{x\\to3^-}\\dfrac{|x-3|}{x-3}$",
"$-1$"
],
[
"¿Para qué $k$ existe el límite en 1 de $\\begin{cases}kx+2&x<1\\\\5x&x\\ge1\\end{cases}$?",
"$k+2=5$: $k=3$"
]
]
},
{
"n": "Límites algebraicos (factorizar, racionalizar)",
"s": 0,
"b": "Primero **sustituye**. Si da un número, listo. Si da $\\frac00$ es indeterminado y hay que transformar:\n- Factorizar y cancelar.\n- Racionalizar si hay raíces.\n- Juntar fracciones.",
"ej": "Halla $\\lim_{x\\to0}\\dfrac{\\sqrt{x+9}-3}{x}$.",
"st": [
"Sustituir da $\\frac00$.",
"Por el conjugado: $\\frac{x}{x(\\sqrt{x+9}+3)}=\\frac1{\\sqrt{x+9}+3}$.",
"En $x=0$: $\\frac16$."
],
"ojo": "escribe $\\lim$ en cada paso hasta que sustituyas.",
"g": [],
"e": [
[
"$\\lim_{x\\to2}\\dfrac{x^2-4}{x-2}$",
"$x+2\\to4$"
],
[
"$\\lim_{x\\to3}\\dfrac{x^2-5x+6}{x^2-9}$",
"$\\frac{x-2}{x+3}\\to\\frac16$"
],
[
"$\\lim_{h\\to0}\\dfrac{(2+h)^2-4}h$",
"$4+h\\to4$. Es la derivada de $x^2$ en 2"
]
]
},
{
"n": "Límites trigonométricos",
"s": 0,
"b": "$$\\lim_{x\\to0}\\frac{\\operatorname{sen}x}x=1\\qquad \\lim_{x\\to0}\\frac{1-\\cos x}x=0$$\nLa clave es que el argumento del seno y el denominador sean **idénticos**. Si no lo son, multiplica y divide.",
"ej": "Halla $\\lim_{x\\to0}\\dfrac{\\operatorname{sen}5x}{2x}$.",
"st": [
"$\\frac52\\cdot\\frac{\\operatorname{sen}5x}{5x}$.",
"$\\frac52\\cdot1=\\frac52$."
],
"ojo": "solo vale con $x$ en radianes y tendiendo a 0. $\\lim_{x\\to\\infty}\\frac{\\operatorname{sen}x}x=0$.",
"g": [],
"e": [
[
"$\\lim_{x\\to0}\\dfrac{\\tan x}x$",
"$\\frac{\\operatorname{sen}x}x\\cdot\\frac1{\\cos x}\\to1$"
],
[
"$\\lim_{x\\to0}\\dfrac{\\operatorname{sen}3x}{\\operatorname{sen}7x}$",
"$\\frac37$"
],
[
"$\\lim_{x\\to0}\\dfrac{1-\\cos x}{x^2}$",
"Por el conjugado: $\\frac{\\operatorname{sen}^2x}{x^2(1+\\cos x)}\\to\\frac12$"
]
]
},
{
"n": "Límites infinitos y al infinito",
"s": 1,
"b": "- **Infinito:** $\\frac{c}{0}$ con $c\\neq0$ da $\\pm\\infty$. Mira el signo por cada lado. Hay asíntota vertical.\n- **Al infinito:** en racionales divide todo entre la mayor potencia del denominador. $\\frac1{x^n}\\to0$.\n- **Jerarquía** cuando $x\\to\\infty$: $\\ln x\\ll x^n\\ll e^x$.",
"ej": "Halla $\\lim_{x\\to\\infty}\\dfrac{3x^2-x}{2x^2+5}$.",
"st": [
"Divide entre $x^2$: $\\frac{3-\\frac1x}{2+\\frac5{x^2}}$.",
"$\\frac32$."
],
"ojo": "$\\infty-\\infty$ no es 0. Es indeterminado y hay que transformarlo.",
"g": [],
"e": [
[
"$\\lim_{x\\to2^+}\\dfrac{1}{x-2}$",
"$+\\infty$"
],
[
"$\\lim_{x\\to\\infty}\\dfrac{x+1}{x^2}$",
"$0$"
],
[
"$\\lim_{x\\to\\infty}x^3e^{-x}$",
"$0$: la exponencial gana. Lo usarás en Laplace"
]
]
},
{
"n": "Continuidad y tipos de discontinuidad",
"s": 1,
"b": "$f$ es continua en $a$ si se cumplen tres cosas: $f(a)$ existe, $\\lim_{x\\to a}f(x)$ existe, y son **iguales**.\n- **Removible:** el límite existe pero no coincide con $f(a)$ (un hueco).\n- **De salto:** los laterales son finitos y distintos.\n- **Infinita:** hay asíntota vertical.\n\n**Valor intermedio:** si $f$ es continua en $[a,b]$ y $f(a)$, $f(b)$ tienen signos contrarios, hay una raíz entre ellos.",
"ej": "¿Dónde es discontinua $\\dfrac{x-1}{x^2-1}$ y de qué tipo?",
"st": [
"$\\frac{x-1}{(x-1)(x+1)}$: problemas en $1$ y $-1$.",
"En 1 el límite es $\\frac12$: removible.",
"En $-1$: infinita."
],
"ojo": "que no haya asíntota no garantiza continuidad. Mira también los saltos.",
"g": [],
"e": [
[
"Halla $c$ para que $\\begin{cases}x^2+c&x\\le1\\\\4x&x>1\\end{cases}$ sea continua",
"$1+c=4$: $c=3$"
],
[
"Prueba que $x^3+x-1=0$ tiene raíz en $(0,1)$",
"$f(0)=-1<0$ y $f(1)=1>0$; es continua, hay raíz"
],
[
"Tipo de discontinuidad del escalón $u(t-2)$ en $t=2$",
"De salto"
]
]
},
{
"n": "Derivada por definición",
"s": 0,
"b": "$$f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}h$$\nEs la pendiente de la recta que une dos puntos de la curva cuando los puntos se juntan. Receta: escribe $f(x+h)$, resta $f(x)$, saca factor $h$, cancela y haz $h\\to0$.",
"ej": "Deriva $f(x)=x^2-3x$ por definición.",
"st": [
"$f(x+h)-f(x)=2xh+h^2-3h$.",
"Entre $h$: $2x+h-3$.",
"$f'(x)=2x-3$."
],
"ojo": "si $h$ no se cancela, hay un error de álgebra atrás. Casi siempre es un signo.",
"g": [],
"e": [
[
"Deriva $5x+2$ por definición",
"$\\frac{5h}h=5$"
],
[
"Deriva $\\dfrac1x$ por definición",
"$\\frac{-h}{h\\,x(x+h)}\\to-\\frac1{x^2}$"
],
[
"Deriva $\\sqrt x$ por definición",
"$\\frac1{\\sqrt{x+h}+\\sqrt x}\\to\\frac1{2\\sqrt x}$"
]
]
},
{
"n": "Derivada como pendiente y razón de cambio",
"s": 1,
"b": "$f'(a)$ se lee de tres maneras equivalentes:\n- pendiente de la recta tangente en $x=a$;\n- velocidad instantánea de cambio de $f$;\n- en física: si $s(t)$ es posición, $s'=v$ y $v'=a$.\n\n$f'>0$: crece. $f'<0$: decrece. Se escribe $f'(x)$, $\\frac{dy}{dx}$ o $y'$, y las **unidades** son las de $y$ entre las de $x$.",
"ej": "Una pelota tiene altura $s(t)=20t-5t^2$ m. ¿Cuándo llega arriba?",
"st": [
"$v(t)=20-10t$.",
"$v=0$ en $t=2$ s.",
"$s(2)=20$ m."
],
"ojo": "hay continuas que no son derivables: $|x|$ en 0 tiene un pico.",
"g": [],
"e": [
[
"Traduce a una ecuación: \"la población crece a una razón proporcional a su tamaño\"",
"$\\frac{dP}{dt}=kP$. Acabas de escribir una ecuación diferencial"
],
[
"Con $s(t)=t^3-3t$, halla velocidad y aceleración en $t=2$",
"$v=3t^2-3=9$, $a=6t=12$"
],
[
"Si $C(q)$ es costo en pesos y $q$ kilos, ¿qué unidades tiene $C'(q)$?",
"Pesos por kilo (costo marginal)"
]
],
"fig": "tangente"
},
{
"n": "Reglas: potencia, producto y cociente",
"s": 1,
"b": "$$(x^n)'=nx^{n-1}\\qquad (cf)'=cf'\\qquad (f+g)'=f'+g'$$\n$$(fg)'=f'g+fg'\\qquad \\left(\\frac fg\\right)'=\\frac{f'g-fg'}{g^2}$$\nReescribe raíces y fracciones como potencias antes de derivar: $\\frac{3}{x^2}=3x^{-2}$.",
"ej": "Deriva $y=\\dfrac{x^2+1}{x-3}$.",
"st": [
"$f'g=2x(x-3)$ y $fg'=x^2+1$.",
"$y'=\\frac{2x^2-6x-x^2-1}{(x-3)^2}=\\frac{x^2-6x-1}{(x-3)^2}$."
],
"ojo": "$(fg)'\\neq f'g'$. Y en el cociente el orden de la resta importa.",
"g": [],
"e": [
[
"$y=4x^3-\\sqrt x+\\dfrac2x$",
"$12x^2-\\frac1{2\\sqrt x}-\\frac2{x^2}$"
],
[
"$y=(x^2+1)(x^3-2)$",
"$5x^4+3x^2-4x$"
],
[
"$y=\\dfrac{x}{x^2+1}$",
"$\\frac{1-x^2}{(x^2+1)^2}$"
]
]
},
{
"n": "Regla de la cadena",
"s": 1,
"b": "Para derivar una función dentro de otra: deriva la de **afuera** dejando el interior intacto, y multiplica por la derivada de lo de **adentro**.\n$$\\big[f(g(x))\\big]'=f'(g(x))\\cdot g'(x)\\qquad \\frac{dy}{dx}=\\frac{dy}{du}\\cdot\\frac{du}{dx}$$\nEs la regla más usada de todo el curso.",
"ej": "Deriva $y=(3x^2-1)^5$.",
"st": [
"Afuera: $5(3x^2-1)^4$.",
"Adentro: $6x$.",
"$y'=30x(3x^2-1)^4$."
],
"ojo": "el error clásico es olvidar la derivada interna. Pregúntate siempre: ¿y lo de adentro?",
"g": [],
"e": [
[
"$y=\\sqrt{x^2+4}$",
"$\\frac{x}{\\sqrt{x^2+4}}$"
],
[
"$y=\\dfrac1{(2x+1)^3}$",
"$-\\frac6{(2x+1)^4}$"
],
[
"$y=x(1-x)^4$",
"$(1-x)^4-4x(1-x)^3=(1-x)^3(1-5x)$"
]
]
},
{
"n": "Derivadas trigonométricas e inversas",
"s": 1,
"b": "| $f$ | $f'$ | $f$ | $f'$ |\n| $\\operatorname{sen}x$ | $\\cos x$ | $\\cos x$ | $-\\operatorname{sen}x$ |\n| $\\tan x$ | $\\sec^2x$ | $\\cot x$ | $-\\csc^2x$ |\n| $\\sec x$ | $\\sec x\\tan x$ | $\\csc x$ | $-\\csc x\\cot x$ |\n| $\\arcsin x$ | $\\frac1{\\sqrt{1-x^2}}$ | $\\arctan x$ | $\\frac1{1+x^2}$ |\n\nLas que empiezan por \"co\" llevan signo menos.",
"ej": "Deriva $y=\\operatorname{sen}^2(3x)$.",
"st": [
"Es $(\\operatorname{sen}3x)^2$: tres capas.",
"$2\\operatorname{sen}3x\\cdot\\cos3x\\cdot3$.",
"$6\\operatorname{sen}3x\\cos3x=3\\operatorname{sen}6x$."
],
"ojo": "$\\operatorname{sen}(x^2)$ y $\\operatorname{sen}^2x$ tienen derivadas distintas.",
"g": [],
"e": [
[
"$y=x^2\\cos x$",
"$2x\\cos x-x^2\\operatorname{sen}x$"
],
[
"$y=\\tan(5x)$",
"$5\\sec^25x$"
],
[
"$y=\\arctan(2x)$",
"$\\frac2{1+4x^2}$"
]
]
},
{
"n": "Derivadas exponenciales y logarítmicas",
"s": 1,
"b": "$$(e^u)'=e^u\\,u'\\qquad (\\ln u)'=\\frac{u'}u\\qquad (a^x)'=a^x\\ln a\\qquad (\\log_ax)'=\\frac1{x\\ln a}$$\nAntes de derivar un logaritmo, **expándelo** con sus propiedades: ahorra mucho trabajo.",
"ej": "Deriva $y=x\\,e^{-2x}$.",
"st": [
"Producto: $1\\cdot e^{-2x}+x\\cdot(-2)e^{-2x}$.",
"$y'=e^{-2x}(1-2x)$."
],
"ojo": "la regla de la potencia no aplica a $e^x$: su derivada no es $xe^{x-1}$.",
"g": [],
"e": [
[
"$y=e^{x^2}$",
"$2xe^{x^2}$"
],
[
"$y=\\ln(x^2+1)$",
"$\\frac{2x}{x^2+1}$"
],
[
"$y=e^{-x}(\\cos2x+\\operatorname{sen}2x)$",
"$e^{-x}(\\cos2x-3\\operatorname{sen}2x)$"
]
]
},
{
"n": "Derivación implícita",
"s": 1,
"b": "Cuando $y$ no está despejada, deriva ambos lados respecto a $x$ recordando que $y$ **depende de $x$**: cada vez que derives algo con $y$, multiplica por $y'$. Luego despeja $y'$.\nMuchas ecuaciones diferenciales dejan la solución en forma implícita, y así se comprueban.",
"ej": "Halla $y'$ si $x^2+xy+y^2=7$.",
"st": [
"$2x+(y+xy')+2yy'=0$.",
"$y'(x+2y)=-2x-y$.",
"$y'=-\\frac{2x+y}{x+2y}$."
],
"ojo": "$xy$ es un **producto**: su derivada es $y+xy'$.",
"g": [],
"e": [
[
"$x^2+y^2=25$, pendiente en $(3,4)$",
"$y'=-\\frac xy=-\\frac34$"
],
[
"$y^3+y=x$",
"$y'=\\frac1{3y^2+1}$"
],
[
"$e^{y}=x+y$",
"$e^yy'=1+y'$: $y'=\\frac1{e^y-1}$"
]
]
},
{
"n": "Derivación logarítmica",
"s": 0,
"b": "Sirve para $f(x)^{g(x)}$ y para productos y cocientes largos: aplica $\\ln$, expande, deriva implícitamente y multiplica por $y$.",
"ej": "Deriva $y=x^x$ con $x>0$.",
"st": [
"$\\ln y=x\\ln x$.",
"$\\frac{y'}y=\\ln x+1$.",
"$y'=x^x(\\ln x+1)$."
],
"ojo": "$x^x$ no es potencia ($n$ fijo) ni exponencial (base fija). Ninguna regla directa sirve.",
"g": [],
"e": [
[
"$y=x^{\\operatorname{sen}x}$",
"$x^{\\operatorname{sen}x}\\left(\\cos x\\ln x+\\frac{\\operatorname{sen}x}x\\right)$"
],
[
"$y=\\dfrac{(x+1)^3}{\\sqrt{x-2}}$",
"$y\\left(\\frac3{x+1}-\\frac1{2(x-2)}\\right)$"
],
[
"$y=(2x)^{x}$",
"$(2x)^x(\\ln2x+1)$"
]
]
},
{
"n": "Derivadas de orden superior",
"s": 1,
"b": "$y''$ es la derivada de $y'$, y así sucesivamente: $\\frac{d^2y}{dx^2}$, $y'''$, $y^{(4)}$. En física, $y''$ es la aceleración; en gráficas, la concavidad.\nEn ecuaciones diferenciales el **orden** es el de la derivada más alta, y verificar una solución es derivar y reemplazar.",
"ej": "Verifica que $y=e^{2x}$ cumple $y''-y'-2y=0$.",
"st": [
"$y'=2e^{2x}$, $y''=4e^{2x}$.",
"$4e^{2x}-2e^{2x}-2e^{2x}=0$. Cumple."
],
"ojo": "$\\frac{d^2y}{dx^2}$ no es $\\left(\\frac{dy}{dx}\\right)^2$.",
"g": [],
"e": [
[
"$y''$ de $y=x^4-3x^2$",
"$12x^2-6$"
],
[
"Verifica que $y=\\operatorname{sen}3x$ cumple $y''+9y=0$",
"$y''=-9\\operatorname{sen}3x$; suma 0"
],
[
"$y''$ de $y=xe^x$",
"$e^x(x+2)$"
]
]
},
{
"n": "Rectas tangente y normal",
"s": 0,
"b": "En $(a,f(a))$:\n$$\\text{tangente: }y-f(a)=f'(a)(x-a)\\qquad \\text{normal: pendiente }-\\frac1{f'(a)}$$",
"ej": "Tangente y normal a $y=x^2$ en $x=1$.",
"st": [
"Punto $(1,1)$, $y'=2x=2$.",
"Tangente: $y=2x-1$.",
"Normal: $y-1=-\\frac12(x-1)$."
],
"ojo": "evalúa la derivada en el número **antes** de escribir la recta. $y=2x\\cdot(x-1)$ no es una recta.",
"g": [
{
"f": [
26,
27
],
"w": [
-2.0,
3.0,
-2.0,
5.0
],
"c": "$y=x^2$ y su tangente en $(1,1)$"
}
],
"e": [
[
"Tangente a $y=e^x$ en $x=0$",
"$y=x+1$"
],
[
"¿Dónde es horizontal la tangente de $y=x^3-3x$?",
"$3x^2-3=0$: $(1,-2)$ y $(-1,2)$"
],
[
"Tangente a $y=\\ln x$ en $x=e$",
"$y-1=\\frac1e(x-e)$, es decir $y=\\frac xe$"
]
]
},
{
"n": "Razones de cambio relacionadas",
"s": 0,
"b": "Varias cantidades cambian con el tiempo y están ligadas por una ecuación. Pasos:\n1. Dibuja y nombra las variables.\n2. Escribe la ecuación que las relaciona (geometría).\n3. Deriva **respecto a $t$**.\n4. Solo ahora reemplaza los datos del instante.",
"ej": "Un globo esférico se infla a 100 cm³/s. ¿Qué tan rápido crece el radio cuando $r=5$ cm?",
"st": [
"$V=\\frac43\\pi r^3$.",
"$\\frac{dV}{dt}=4\\pi r^2\\frac{dr}{dt}$.",
"$100=100\\pi\\frac{dr}{dt}$, así $\\frac{dr}{dt}=\\frac1\\pi$ cm/s."
],
"ojo": "si reemplazas $r=5$ antes de derivar, la derivada da 0.",
"g": [],
"e": [
[
"Escalera de 13 m; el pie se aleja a 2 m/s. ¿Qué tan rápido baja la punta cuando el pie está a 5 m?",
"$x\\dot x+y\\dot y=0$ con $y=12$: $\\dot y=-\\frac56$ m/s"
],
[
"El lado de un cuadrado crece a 3 cm/s. ¿Cómo cambia el área cuando mide 10 cm?",
"$2\\cdot10\\cdot3=60$ cm²/s"
],
[
"Tanque cónico con $r=\\frac h2$, entra agua a 2 m³/min. Halla $\\dot h$ cuando $h=4$",
"$V=\\frac{\\pi h^3}{12}$, $2=\\frac{\\pi h^2}4\\dot h$: $\\dot h=\\frac1{2\\pi}$ m/min"
]
]
},
{
"n": "Linealización y diferenciales",
"s": 1,
"b": "Cerca de $a$, la curva y su tangente casi se confunden:\n$$f(x)\\approx f(a)+f'(a)(x-a)$$\nEl **diferencial** es $dy=f'(x)\\,dx$. Manejar $dy$ y $dx$ como piezas que se separan es la base de las variables separables, y el método de Euler es repetir esta aproximación.",
"ej": "Estima $\\sqrt{4{,}1}$.",
"st": [
"$f(x)=\\sqrt x$, $a=4$, $f'(4)=\\frac14$.",
"$2+\\frac14(0{,}1)=2{,}025$.",
"Valor real: $2{,}0248\\ldots$"
],
"ojo": "solo es buena **cerca** de $a$.",
"g": [],
"e": [
[
"Linealiza $\\operatorname{sen}x$ en 0",
"$\\operatorname{sen}x\\approx x$. Se usa en el péndulo"
],
[
"$dy$ si $y=x^3-x$",
"$dy=(3x^2-1)\\,dx$"
],
[
"Estima $e^{0{,}05}$",
"$1+0{,}05=1{,}05$"
]
]
},
{
"n": "Teorema de Rolle y del valor medio",
"s": 0,
"b": "**Valor medio:** si $f$ es continua en $[a,b]$ y derivable en $(a,b)$, existe $c$ en $(a,b)$ con\n$$f'(c)=\\frac{f(b)-f(a)}{b-a}$$\nEn algún instante tu velocidad exacta fue igual a tu velocidad promedio. **Rolle** es el caso $f(a)=f(b)$: hay un punto con $f'(c)=0$.\nConsecuencia clave: si $f'=0$ en todo un intervalo, $f$ es constante. De ahí viene la $C$.",
"ej": "Halla $c$ para $f(x)=x^2$ en $[1,4]$.",
"st": [
"Pendiente media: $\\frac{16-1}3=5$.",
"$2c=5$, $c=\\frac52$."
],
"ojo": "comprueba las hipótesis. $|x|$ en $[-1,1]$ no cumple, porque no es derivable en 0.",
"g": [],
"e": [
[
"$c$ de Rolle para $x^2-4x$ en $[0,4]$",
"$2c-4=0$: $c=2$"
],
[
"$c$ para $x^3$ en $[0,3]$",
"$3c^2=9$: $c=\\sqrt3$"
],
[
"Un carro recorre 210 km en 2 h con límite 100 km/h. ¿Se pasó del límite?",
"Sí: en algún instante fue exactamente a 105 km/h"
]
]
},
{
"n": "Máximos, mínimos y puntos críticos",
"s": 0,
"b": "**Punto crítico:** donde $f'=0$ o $f'$ no existe (y $f$ sí).\n- **Primera derivada:** de $+$ a $-$ es máximo; de $-$ a $+$, mínimo; sin cambio, ninguno.\n- **Segunda derivada:** $f''(c)>0$ mínimo; $f''(c)<0$ máximo; $f''(c)=0$ no decide.\n- **Absolutos en $[a,b]$:** compara $f$ en los críticos **y en los extremos**.",
"ej": "Extremos absolutos de $x^3-3x$ en $[0,3]$.",
"st": [
"$3x^2-3=0$: $x=1$ (el $-1$ queda fuera).",
"$f(0)=0$, $f(1)=-2$, $f(3)=18$.",
"Mínimo $-2$, máximo $18$."
],
"ojo": "$f'(c)=0$ no garantiza extremo: $x^3$ en 0.",
"g": [
{
"f": [
28
],
"w": [
-2.6,
2.6,
-4.0,
4.0
],
"c": "$x^3-3x$: máximo en $(-1,2)$, mínimo en $(1,-2)$"
}
],
"e": [
[
"Críticos de $x^4-8x^2$ y su tipo",
"$x=0$ máximo local; $x=\\pm2$ mínimos"
],
[
"Extremos absolutos de $x^2-4x+5$ en $[0,5]$",
"Mínimo 1 en $x=2$; máximo 10 en $x=5$"
],
[
"Extremo de $xe^{-x}$",
"$e^{-x}(1-x)=0$: máximo $\\frac1e$ en $x=1$"
]
]
},
{
"n": "Concavidad y puntos de inflexión",
"s": 0,
"b": "- $f''>0$: cóncava hacia **arriba** (como taza).\n- $f''<0$: cóncava hacia **abajo**.\n- **Inflexión:** punto donde la concavidad **cambia**.",
"ej": "Analiza $f(x)=x^3-6x^2$.",
"st": [
"$f''=6x-12$, cero en $x=2$.",
"Negativa antes, positiva después.",
"Inflexión en $(2,-16)$."
],
"ojo": "$f''=0$ no basta. En $x^4$, $f''(0)=0$ y no hay inflexión.",
"g": [],
"e": [
[
"Inflexión de $x^3-3x$",
"$(0,0)$"
],
[
"¿Dónde es cóncava hacia arriba $x^4-6x^2$?",
"$12x^2-12>0$: $|x|>1$"
],
[
"Inflexión de $xe^{-x}$",
"$e^{-x}(x-2)=0$: $x=2$"
]
]
},
{
"n": "Trazado de curvas",
"s": 0,
"b": "Lista completa para dibujar cualquier función:\n1. Dominio y cortes con los ejes.\n2. Simetría (par, impar).\n3. Asíntotas.\n4. $f'$: crece, decrece, extremos.\n5. $f''$: concavidad, inflexiones.\n6. Ubica los puntos y une.",
"ej": "Traza $f(x)=\\dfrac{x^2}{x^2-1}$.",
"st": [
"Dominio $x\\neq\\pm1$, pasa por $(0,0)$, es par.",
"Asíntotas $x=\\pm1$, $y=1$.",
"$f'=\\frac{-2x}{(x^2-1)^2}$: crece si $x<0$, decrece si $x>0$. Máximo local en $(0,0)$."
],
"ojo": "haz una tabla de signos para $f'$ y otra para $f''$. Mezclarlas confunde.",
"g": [
{
"f": [
29,
30
],
"w": [
-5.0,
5.0,
-5.0,
6.0
],
"c": "$\\frac{x^2}{x^2-1}$ con su asíntota $y=1$"
}
],
"e": [
[
"Intervalos donde crece $x^3-12x$",
"$|x|>2$"
],
[
"Describe la forma de $e^{-x^2}$",
"Campana par, máximo $(0,1)$, asíntota $y=0$, inflexión en $\\pm\\frac{\\sqrt2}2$"
],
[
"Asíntotas y extremos de $x+\\frac1x$",
"$x=0$, oblicua $y=x$; mínimo $(1,2)$, máximo $(-1,-2)$"
]
]
},
{
"n": "Optimización",
"s": 0,
"b": "1. Escribe lo que quieres maximizar o minimizar.\n2. Usa la condición del problema para dejarlo en **una sola variable**.\n3. Halla su dominio real.\n4. Deriva, iguala a cero y confirma que es máximo o mínimo.\n5. Responde lo que preguntan, con unidades.",
"ej": "Con 40 m de malla se cerca un rectángulo pegado a un muro (tres lados). Área máxima.",
"st": [
"$A=xy$ con $2x+y=40$.",
"$A(x)=40x-2x^2$, $A'=40-4x=0$, $x=10$.",
"$y=20$: $A=200$ m². $A''=-4<0$, es máximo."
],
"ojo": "el error suele estar en el planteamiento, no en la derivada. Dibuja siempre.",
"g": [],
"e": [
[
"Dos números positivos suman 20. ¿Cuál es el mayor producto?",
"$10\\cdot10=100$"
],
[
"Caja sin tapa con base cuadrada y volumen 32. Dimensiones de área mínima",
"$A=x^2+\\frac{128}x$: $x=4$, $h=2$"
],
[
"Punto de $y=\\sqrt x$ más cercano a $(3,0)$",
"Minimiza $(x-3)^2+x$: $x=\\frac52$"
]
]
},
{
"n": "Regla de L'Hôpital",
"s": 1,
"b": "Si el límite da $\\frac00$ o $\\frac\\infty\\infty$:\n$$\\lim\\frac{f}{g}=\\lim\\frac{f'}{g'}$$\nsiempre que el segundo límite exista. Otras formas hay que convertirlas:\n- $0\\cdot\\infty$: escribe como fracción.\n- $1^\\infty$, $0^0$, $\\infty^0$: aplica $\\ln$ primero.",
"ej": "Halla $\\lim_{x\\to0^+}x\\ln x$.",
"st": [
"$\\frac{\\ln x}{1/x}$, forma $\\frac{\\infty}{\\infty}$.",
"$\\frac{1/x}{-1/x^2}=-x\\to0$."
],
"ojo": "se derivan arriba y abajo **por separado**. No es la regla del cociente. Y comprueba antes que sea indeterminado.",
"g": [],
"e": [
[
"$\\lim_{x\\to0}\\dfrac{e^x-1-x}{x^2}$",
"Dos veces: $\\frac12$"
],
[
"$\\lim_{x\\to\\infty}\\dfrac{\\ln x}{x}$",
"$0$"
],
[
"$\\lim_{x\\to\\infty}\\left(1+\\frac3x\\right)^x$",
"$e^3$"
]
]
}
]
},
{
"n": "Cálculo integral",
"intro": "Integrar es recuperar una función a partir de su cambio. Resolver una ecuación diferencial es, en el fondo, eso mismo.",
"t": [
{
"n": "Antiderivadas y constante de integración",
"s": 1,
"b": "$F$ es antiderivada de $f$ si $F'=f$. Como la derivada de una constante es 0, hay infinitas:\n$$\\int f(x)\\,dx=F(x)+C$$\nLa $C$ no es un adorno: es toda una **familia de curvas**. Una condición inicial, como $y(0)=3$, elige una sola.",
"ej": "Halla $y$ si $y'=2x$ y $y(1)=4$.",
"st": [
"$y=x^2+C$.",
"$4=1+C$, $C=3$.",
"$y=x^2+3$. Ya resolviste una ecuación diferencial con valor inicial."
],
"ojo": "comprueba siempre derivando tu respuesta. Es gratis y no falla.",
"g": [
{
"f": [
31,
32,
33
],
"w": [
-3.0,
3.0,
-3.0,
7.0
],
"c": "Todas estas curvas tienen la misma derivada, $2x$"
}
],
"e": [
[
"¿Es $x\\ln x-x$ antiderivada de $\\ln x$?",
"Sí: $\\ln x+1-1=\\ln x$"
],
[
"$y'=3x^2-1$, $y(0)=2$",
"$y=x^3-x+2$"
],
[
"$y''=6x$, $y(0)=1$, $y'(0)=2$",
"$y=x^3+2x+1$"
]
]
},
{
"n": "Integrales inmediatas",
"s": 1,
"b": "$$\\int x^n\\,dx=\\frac{x^{n+1}}{n+1}+C\\ (n\\neq-1)\\qquad \\int\\frac{dx}x=\\ln|x|+C$$\n| $\\int e^{ax}dx=\\frac{e^{ax}}a$ | $\\int\\operatorname{sen}ax\\,dx=-\\frac{\\cos ax}a$ |\n| $\\int\\cos ax\\,dx=\\frac{\\operatorname{sen}ax}a$ | $\\int\\sec^2x\\,dx=\\tan x$ |\n| $\\int\\frac{dx}{x^2+a^2}=\\frac1a\\arctan\\frac xa$ | $\\int\\frac{dx}{\\sqrt{a^2-x^2}}=\\arcsin\\frac xa$ |\n\nLas constantes salen y las sumas se reparten. Los productos **no**.",
"ej": "Calcula $\\displaystyle\\int\\frac{x^3-2\\sqrt x+4}{x}\\,dx$.",
"st": [
"Divide término a término: $x^2-2x^{-1/2}+\\frac4x$.",
"$\\frac{x^3}3-4\\sqrt x+4\\ln|x|+C$."
],
"ojo": "$\\int\\operatorname{sen}x\\,dx=-\\cos x$. El signo va aquí, no en la integral del coseno.",
"g": [],
"e": [
[
"$\\int(6x^2-4x+5)\\,dx$",
"$2x^3-2x^2+5x+C$"
],
[
"$\\int(e^{3x}+\\cos2x)\\,dx$",
"$\\frac{e^{3x}}3+\\frac{\\operatorname{sen}2x}2+C$"
],
[
"$\\int\\dfrac{dx}{x^2+9}$",
"$\\frac13\\arctan\\frac x3+C$"
]
]
},
{
"n": "Sumas de Riemann e integral definida",
"s": 0,
"b": "El área bajo la curva se aproxima con rectángulos y se afina con más y más:\n$$\\int_a^bf(x)\\,dx=\\lim_{n\\to\\infty}\\sum_{i=1}^nf(x_i)\\,\\Delta x,\\qquad \\Delta x=\\frac{b-a}n$$\nEs un área **con signo**: lo que queda bajo el eje $x$ resta.",
"ej": "Aproxima $\\int_0^2x^2\\,dx$ con 4 rectángulos por la derecha.",
"st": [
"$\\Delta x=0{,}5$; puntos $0{,}5,\\,1,\\,1{,}5,\\,2$.",
"$0{,}5(0{,}25+1+2{,}25+4)=3{,}75$.",
"El valor exacto es $\\frac83\\approx2{,}67$: con más rectángulos se acerca."
],
"ojo": "si te piden área total (sin signo), parte la integral donde la función cruza el eje.",
"g": [],
"e": [
[
"Con geometría: $\\int_0^3(2x)\\,dx$",
"Triángulo de base 3 y altura 6: 9"
],
[
"Con geometría: $\\int_{-2}^2\\sqrt{4-x^2}\\,dx$",
"Semicírculo de radio 2: $2\\pi$"
],
[
"Si $\\int_0^5f=10$ y $\\int_0^2f=3$, halla $\\int_2^5f$",
"$7$"
]
],
"fig": "riemann"
},
{
"n": "Teorema fundamental del cálculo",
"s": 1,
"b": "Une las dos mitades del cálculo:\n$$\\int_a^bf(x)\\,dx=F(b)-F(a)\\qquad\\qquad \\frac{d}{dx}\\int_a^xf(t)\\,dt=f(x)$$\nLa primera parte calcula áreas con antiderivadas. La segunda dice que derivar e integrar se deshacen. La solución de $y'=f(x)$, $y(a)=y_0$ es $y=y_0+\\int_a^xf(t)\\,dt$.",
"ej": "Calcula $\\int_1^e\\frac{dx}x$ y deriva $\\int_0^{x^2}\\cos t\\,dt$.",
"st": [
"$\\ln e-\\ln1=1$.",
"Regla de la cadena: $\\cos(x^2)\\cdot2x$."
],
"ojo": "no olvides multiplicar por la derivada del límite superior cuando no es solo $x$.",
"g": [],
"e": [
[
"$\\int_0^2(3x^2-2x)\\,dx$",
"$8-4=4$"
],
[
"$\\int_0^{\\pi}\\operatorname{sen}x\\,dx$",
"$2$"
],
[
"$\\dfrac{d}{dx}\\displaystyle\\int_1^{x}e^{-t^2}\\,dt$",
"$e^{-x^2}$"
]
]
},
{
"n": "Integración por sustitución",
"s": 1,
"b": "Es la regla de la cadena al revés. Elige $u$ = lo de adentro, cuya derivada aparezca (salvo una constante) multiplicando.\n$$\\int f(g(x))\\,g'(x)\\,dx=\\int f(u)\\,du$$\nEn integrales definidas, cambia también los **límites**. Caso muy frecuente: $\\int\\frac{u'}u\\,dx=\\ln|u|+C$.",
"ej": "Calcula $\\int x\\,e^{x^2}\\,dx$.",
"st": [
"$u=x^2$, $du=2x\\,dx$.",
"$\\frac12\\int e^u\\,du=\\frac12e^{x^2}+C$."
],
"ojo": "al final no puede quedar ninguna $x$ mezclada con $u$.",
"g": [],
"e": [
[
"$\\int\\cos x\\operatorname{sen}^3x\\,dx$",
"$\\frac{\\operatorname{sen}^4x}4+C$"
],
[
"$\\int\\dfrac{x}{x^2+1}\\,dx$",
"$\\frac12\\ln(x^2+1)+C$"
],
[
"$\\int_0^1(2x+1)^3\\,dx$",
"$u$ de 1 a 3: $\\frac12\\cdot\\frac{81-1}4=10$"
]
]
},
{
"n": "Integración por partes",
"s": 1,
"b": "Es la regla del producto al revés:\n$$\\int u\\,dv=uv-\\int v\\,du$$\nPara elegir $u$ usa **ILATE**: Inversas, Logarítmicas, Algebraicas, Trigonométricas, Exponenciales. La primera que aparezca es $u$.\nSi $u$ es un polinomio, repite hasta que desaparezca. Con $e^{ax}\\cos bx$, hazlo dos veces y **despeja** la integral.",
"ej": "Calcula $\\int x\\,e^{2x}\\,dx$.",
"st": [
"$u=x$, $dv=e^{2x}dx$; $du=dx$, $v=\\frac{e^{2x}}2$.",
"$\\frac{xe^{2x}}2-\\int\\frac{e^{2x}}2\\,dx$.",
"$\\frac{xe^{2x}}2-\\frac{e^{2x}}4+C$."
],
"ojo": "cuida el menos al repetir partes. Usa paréntesis.",
"g": [],
"e": [
[
"$\\int x\\cos x\\,dx$",
"$x\\operatorname{sen}x+\\cos x+C$"
],
[
"$\\int\\ln x\\,dx$",
"$x\\ln x-x+C$"
],
[
"$\\int e^x\\operatorname{sen}x\\,dx$",
"$\\frac{e^x}2(\\operatorname{sen}x-\\cos x)+C$"
]
]
},
{
"n": "Integrales trigonométricas",
"s": 0,
"b": "Para $\\int\\operatorname{sen}^mx\\cos^nx\\,dx$:\n- **Un exponente impar:** aparta uno, convierte el resto con $\\operatorname{sen}^2+\\cos^2=1$ y sustituye.\n- **Ambos pares:** reducción de potencia, $\\operatorname{sen}^2x=\\frac{1-\\cos2x}2$, $\\cos^2x=\\frac{1+\\cos2x}2$.\n- Además: $\\int\\tan x\\,dx=-\\ln|\\cos x|$ y $\\int\\sec x\\,dx=\\ln|\\sec x+\\tan x|$.",
"ej": "Calcula $\\int\\operatorname{sen}^3x\\,dx$.",
"st": [
"$\\int(1-\\cos^2x)\\operatorname{sen}x\\,dx$, $u=\\cos x$.",
"$-\\int(1-u^2)\\,du=-\\cos x+\\frac{\\cos^3x}3+C$."
],
"ojo": "$\\int\\operatorname{sen}^2x\\,dx$ no es $\\frac{\\operatorname{sen}^3x}3$: falta el $\\cos x$.",
"g": [],
"e": [
[
"$\\int\\cos^2x\\,dx$",
"$\\frac x2+\\frac{\\operatorname{sen}2x}4+C$"
],
[
"$\\int\\operatorname{sen}^2x\\cos^3x\\,dx$",
"$\\frac{\\operatorname{sen}^3x}3-\\frac{\\operatorname{sen}^5x}5+C$"
],
[
"$\\int\\tan^2x\\,dx$",
"$\\int(\\sec^2x-1)\\,dx=\\tan x-x+C$"
]
]
},
{
"n": "Sustitución trigonométrica",
"s": 0,
"b": "Elimina raíces convirtiéndolas en una identidad:\n| Aparece | Usa | Queda |\n| $\\sqrt{a^2-x^2}$ | $x=a\\operatorname{sen}\\theta$ | $a\\cos\\theta$ |\n| $\\sqrt{a^2+x^2}$ | $x=a\\tan\\theta$ | $a\\sec\\theta$ |\n| $\\sqrt{x^2-a^2}$ | $x=a\\sec\\theta$ | $a\\tan\\theta$ |\n\nAl final vuelve a $x$ con el dibujo del triángulo.",
"ej": "Calcula $\\int\\dfrac{dx}{x^2\\sqrt{4-x^2}}$.",
"st": [
"$x=2\\operatorname{sen}\\theta$, $dx=2\\cos\\theta\\,d\\theta$.",
"$\\int\\frac{2\\cos\\theta}{4\\operatorname{sen}^2\\theta\\cdot2\\cos\\theta}d\\theta=\\frac14\\int\\csc^2\\theta\\,d\\theta=-\\frac14\\cot\\theta$.",
"Triángulo: $\\cot\\theta=\\frac{\\sqrt{4-x^2}}x$. Resultado $-\\frac{\\sqrt{4-x^2}}{4x}+C$."
],
"ojo": "antes de lanzarte, mira si sirve una sustitución simple. $\\int x\\sqrt{4-x^2}\\,dx$ sale con $u=4-x^2$.",
"g": [],
"e": [
[
"¿Qué sustitución usas en $\\int\\frac{dx}{(x^2+9)^{3/2}}$?",
"$x=3\\tan\\theta$"
],
[
"$\\int\\dfrac{dx}{(x^2+9)^{3/2}}$",
"$\\frac19\\int\\cos\\theta\\,d\\theta=\\frac{x}{9\\sqrt{x^2+9}}+C$"
],
[
"$\\int\\sqrt{1-x^2}\\,dx$",
"$\\frac12\\left(\\arcsin x+x\\sqrt{1-x^2}\\right)+C$"
]
]
},
{
"n": "Integración por fracciones parciales",
"s": 1,
"b": "Descompón y luego integra cada pieza:\n$$\\int\\frac{A}{x-r}dx=A\\ln|x-r|\\qquad \\int\\frac{B}{(x-r)^2}dx=-\\frac{B}{x-r}$$\n$$\\int\\frac{x}{x^2+a^2}dx=\\tfrac12\\ln(x^2+a^2)\\qquad \\int\\frac{dx}{x^2+a^2}=\\tfrac1a\\arctan\\tfrac xa$$\nEs el paso central de la ecuación logística $\\frac{dP}{dt}=kP(M-P)$.",
"ej": "Calcula $\\int\\dfrac{dx}{x^2-1}$.",
"st": [
"$\\frac1{(x-1)(x+1)}=\\frac{1/2}{x-1}-\\frac{1/2}{x+1}$.",
"$\\frac12\\ln\\left|\\frac{x-1}{x+1}\\right|+C$."
],
"ojo": "si el grado de arriba es mayor o igual, divide primero.",
"g": [],
"e": [
[
"$\\int\\dfrac{5x-1}{(x-2)(x+1)}dx$",
"$3\\ln|x-2|+2\\ln|x+1|+C$"
],
[
"$\\int\\dfrac{x^2}{x+1}dx$",
"$x-1+\\frac1{x+1}$: $\\frac{x^2}2-x+\\ln|x+1|+C$"
],
[
"$\\int\\dfrac{dP}{P(10-P)}$",
"$\\frac1{10}\\ln\\left|\\frac P{10-P}\\right|+C$"
]
]
},
{
"n": "Integrales completando el cuadrado",
"s": 1,
"b": "Cuando el cuadrático del denominador no se factoriza, complétalo y usa arcotangente:\n$$\\int\\frac{dx}{(x-h)^2+a^2}=\\frac1a\\arctan\\frac{x-h}a+C$$\nSi arriba hay una $x$, reparte el numerador: una parte que sea la derivada del denominador (logaritmo) y el resto (arcotangente).",
"ej": "Calcula $\\int\\dfrac{dx}{x^2+4x+13}$.",
"st": [
"$x^2+4x+13=(x+2)^2+9$.",
"$\\frac13\\arctan\\frac{x+2}3+C$."
],
"ojo": "revisa antes el discriminante. Si es positivo, van fracciones parciales.",
"g": [],
"e": [
[
"$\\int\\dfrac{dx}{x^2-6x+10}$",
"$\\arctan(x-3)+C$"
],
[
"$\\int\\dfrac{2x+4}{x^2+4x+13}dx$",
"$\\ln(x^2+4x+13)+C$"
],
[
"$\\int\\dfrac{x}{x^2+2x+5}dx$",
"$\\frac12\\ln(x^2+2x+5)-\\frac12\\arctan\\frac{x+1}2+C$"
]
]
},
{
"n": "Integrales impropias",
"s": 1,
"b": "Cuando un límite es infinito o la función explota dentro del intervalo, se reemplaza por un límite:\n$$\\int_a^\\infty f(x)\\,dx=\\lim_{b\\to\\infty}\\int_a^bf(x)\\,dx$$\nSi el límite es finito, **converge**; si no, diverge. $\\int_1^\\infty\\frac{dx}{x^p}$ converge solo si $p>1$.\nLa transformada de Laplace **es** una integral impropia: $\\int_0^\\infty e^{-st}f(t)\\,dt$.",
"ej": "Calcula $\\int_0^\\infty e^{-st}\\,dt$ con $s>0$.",
"st": [
"$\\lim_{b\\to\\infty}\\left[-\\frac{e^{-st}}s\\right]_0^b$.",
"$0+\\frac1s=\\frac1s$. Es la transformada de Laplace de 1."
],
"ojo": "$\\int_{-1}^1\\frac{dx}{x^2}$ no es $-2$: explota en 0 y diverge.",
"g": [],
"e": [
[
"$\\int_1^\\infty\\dfrac{dx}{x^3}$",
"$\\frac12$"
],
[
"$\\int_0^\\infty te^{-t}\\,dt$",
"Por partes: $1$"
],
[
"¿Converge $\\int_0^1\\dfrac{dx}{\\sqrt x}$?",
"Sí, vale $2$"
]
]
},
{
"n": "Integración numérica (trapecio y Simpson)",
"s": 0,
"b": "Para integrales sin antiderivada elemental, como $\\int e^{-x^2}dx$. Con $h=\\frac{b-a}n$:\n$$T=\\frac h2[f_0+2f_1+\\cdots+2f_{n-1}+f_n]$$\n$$S=\\frac h3[f_0+4f_1+2f_2+4f_3+\\cdots+4f_{n-1}+f_n]$$\nSimpson necesita $n$ **par** y suele ser mucho más preciso.",
"ej": "Aproxima $\\int_0^2x^3dx$ con $n=2$ por ambos métodos.",
"st": [
"$h=1$; $f=0,1,8$.",
"Trapecio: $\\frac12(0+2+8)=5$.",
"Simpson: $\\frac13(0+4+8)=4$, el valor exacto."
],
"ojo": "los coeficientes de Simpson son 1, 4, 2, 4, …, 4, 1.",
"g": [],
"e": [
[
"Trapecio con $n=2$ para $\\int_1^3\\frac{dx}x$",
"$\\frac12\\left(1+1+\\frac13\\right)=\\frac76$"
],
[
"Simpson con $n=2$ para $\\int_1^3\\frac{dx}x$",
"$\\frac13\\left(1+2+\\frac13\\right)=\\frac{10}9$ (exacto: $\\ln3\\approx1{,}0986$)"
],
[
"¿Trapecio sobra o falta si $f''>0$?",
"Sobra: las cuerdas quedan por encima"
]
]
},
{
"n": "Área entre curvas",
"s": 0,
"b": "$$A=\\int_a^b[\\text{arriba}-\\text{abajo}]\\,dx$$\nIguala las funciones para hallar $a$ y $b$, y evalúa un punto intermedio para saber cuál va arriba. Si es más cómodo, integra en $y$: derecha menos izquierda.",
"ej": "Área entre $y=x^2$ y $y=2x$.",
"st": [
"$x^2=2x$: $x=0,2$. Arriba va $2x$.",
"$\\int_0^2(2x-x^2)dx=4-\\frac83=\\frac43$."
],
"ojo": "si las curvas se cruzan en medio, parte la integral.",
"g": [
{
"f": [
34,
35
],
"w": [
-1.5,
3.0,
-1.5,
5.0
],
"c": "Región entre $y=2x$ (arriba) y $y=x^2$, de 0 a 2"
}
],
"e": [
[
"Área entre $y=4-x^2$ y el eje $x$",
"$\\frac{32}3$"
],
[
"Área entre $y=\\sqrt x$ y $y=x$",
"$\\frac23-\\frac12=\\frac16$"
],
[
"Área total entre $y=x^3$ y $y=x$",
"$2\\int_0^1(x-x^3)dx=\\frac12$"
]
]
},
{
"n": "Volúmenes: discos, arandelas y capas",
"s": 0,
"b": "Al girar una región:\n- **Discos:** $V=\\pi\\int R^2\\,dx$.\n- **Arandelas:** $V=\\pi\\int(R^2-r^2)\\,dx$.\n- **Capas:** $V=2\\pi\\int(\\text{radio})(\\text{altura})\\,dx$.\n\nDiscos y arandelas: rebanada **perpendicular** al eje. Capas: **paralela** al eje.",
"ej": "Gira la región bajo $y=x^2$, $0\\le x\\le2$, alrededor del eje $y$.",
"st": [
"Capas: radio $x$, altura $x^2$.",
"$2\\pi\\int_0^2x^3dx=2\\pi\\cdot4=8\\pi$."
],
"ojo": "$R^2-r^2$ no es $(R-r)^2$.",
"g": [],
"e": [
[
"$y=\\sqrt x$, de 0 a 4, alrededor del eje $x$",
"$\\pi\\int_0^4x\\,dx=8\\pi$"
],
[
"Región entre $y=x$ y $y=x^2$ alrededor del eje $x$",
"$\\pi\\left(\\frac13-\\frac15\\right)=\\frac{2\\pi}{15}$"
],
[
"Deduce el volumen de la esfera girando $y=\\sqrt{r^2-x^2}$",
"$\\pi\\int_{-r}^r(r^2-x^2)dx=\\frac43\\pi r^3$"
]
]
},
{
"n": "Longitud de arco",
"s": 0,
"b": "$$L=\\int_a^b\\sqrt{1+[f'(x)]^2}\\,dx$$\nEs Pitágoras sobre pedacitos: $ds=\\sqrt{dx^2+dy^2}$. Muchas de estas integrales no tienen fórmula y se hacen numéricamente.",
"ej": "Longitud de $y=\\frac23x^{3/2}$ entre 0 y 3.",
"st": [
"$y'=\\sqrt x$, $1+(y')^2=1+x$.",
"$\\int_0^3\\sqrt{1+x}\\,dx=\\frac23(8-1)=\\frac{14}3$."
],
"ojo": "primero deriva, luego eleva al cuadrado, luego suma 1. En ese orden.",
"g": [],
"e": [
[
"Longitud de $y=3x+1$ de 0 a 2",
"$2\\sqrt{10}$"
],
[
"Longitud de $y=\\cosh x$ de 0 a 1",
"$\\int_0^1\\cosh x\\,dx=\\operatorname{senh}1$"
],
[
"Plantea la longitud de $y=x^2$ de 0 a 1",
"$\\int_0^1\\sqrt{1+4x^2}\\,dx\\approx1{,}479$"
]
]
},
{
"n": "Trabajo y otras aplicaciones físicas",
"s": 0,
"b": "- **Fuerza variable:** $W=\\int_a^bF(x)\\,dx$.\n- **Resorte (Hooke):** $F=kx$, con $x$ el estiramiento.\n- **Valor promedio:** $\\bar f=\\frac1{b-a}\\int_a^bf(x)\\,dx$.\n- **Bombeo:** suma (peso de la rebanada) × (distancia que sube).",
"ej": "Un resorte se estira 0,2 m con 10 N. ¿Qué trabajo cuesta estirarlo 0,5 m desde el reposo?",
"st": [
"$k=\\frac{10}{0{,}2}=50$ N/m.",
"$W=\\int_0^{0{,}5}50x\\,dx=25(0{,}25)=6{,}25$ J."
],
"ojo": "$x$ es el estiramiento, no la longitud total del resorte. En metros.",
"g": [],
"e": [
[
"Valor promedio de $x^2$ en $[0,3]$",
"$\\frac13\\cdot9=3$"
],
[
"$F(x)=3x^2+2$ N, de $x=1$ a $x=3$ m. Trabajo",
"$26+4=30$ J"
],
[
"$v(t)=t^2-4t+3$. Desplazamiento de $t=0$ a $t=3$",
"$9-18+9=0$: vuelve al punto de partida"
]
]
},
{
"n": "Ecuaciones paramétricas y coordenadas polares",
"s": 0,
"b": "**Paramétricas** $x(t),y(t)$:\n$$\\frac{dy}{dx}=\\frac{y'(t)}{x'(t)}\\qquad L=\\int\\sqrt{x'(t)^2+y'(t)^2}\\,dt$$\n**Polares:** $x=r\\cos\\theta$, $y=r\\operatorname{sen}\\theta$, $r^2=x^2+y^2$. Área: $\\frac12\\int r^2\\,d\\theta$.",
"ej": "Área encerrada por el cardioide $r=1+\\cos\\theta$.",
"st": [
"$\\frac12\\int_0^{2\\pi}(1+2\\cos\\theta+\\cos^2\\theta)d\\theta$.",
"$\\frac12(2\\pi+0+\\pi)=\\frac{3\\pi}2$."
],
"ojo": "en polares el área lleva $\\frac12r^2$, no solo $r$.",
"g": [],
"e": [
[
"Pendiente de $x=t^2$, $y=t^3$ en $t=2$",
"$\\frac{3t^2}{2t}=3$"
],
[
"Pasa a cartesianas $r=4\\cos\\theta$",
"$r^2=4r\\cos\\theta$: $(x-2)^2+y^2=4$"
],
[
"Área de un pétalo de $r=\\operatorname{sen}2\\theta$",
"$\\frac12\\int_0^{\\pi/2}\\operatorname{sen}^22\\theta\\,d\\theta=\\frac\\pi8$"
]
]
},
{
"n": "Sucesiones y límites de sucesiones",
"s": 0,
"b": "Una sucesión es una lista $a_1,a_2,a_3,\\ldots$ Converge si $a_n$ se acerca a un número. Los límites se calculan como los de funciones cuando $x\\to\\infty$.\n- $r^n\\to0$ si $|r|<1$.\n- $\\left(1+\\frac kn\\right)^n\\to e^k$.\n- Rapidez: $\\ln n\\ll n^p\\ll a^n\\ll n!$ (con $a>1$).",
"ej": "Halla $\\lim_{n\\to\\infty}\\dfrac{3n^2+1}{n^2-n}$.",
"st": [
"Divide entre $n^2$: $\\frac{3+1/n^2}{1-1/n}\\to3$."
],
"ojo": "$(-1)^n$ está acotada pero **no** converge.",
"g": [],
"e": [
[
"$\\lim\\dfrac{2^n}{n!}$",
"$0$, porque el factorial crece más rápido"
],
[
"$\\lim\\left(1-\\frac2n\\right)^n$",
"$e^{-2}$"
],
[
"Término general de $\\frac12,-\\frac14,\\frac18,-\\frac1{16},\\ldots$",
"$\\frac{(-1)^{n+1}}{2^n}$ con $n\\ge1$"
]
]
},
{
"n": "Series geométricas y telescópicas",
"s": 0,
"b": "Una **serie** es la suma infinita de una sucesión; vale el límite de sus sumas parciales.\n- **Geométrica:** $\\sum_{n=0}^\\infty ar^n=\\frac a{1-r}$ si $|r|<1$; diverge si $|r|\\ge1$.\n- **Telescópica:** los términos se cancelan entre sí; se descubre con fracciones parciales.",
"ej": "Suma $\\sum_{n=1}^\\infty\\frac1{n(n+1)}$.",
"st": [
"$\\frac1n-\\frac1{n+1}$.",
"Suma parcial: $1-\\frac1{N+1}\\to1$."
],
"ojo": "la $a$ de la fórmula es el **primer término**, esté donde esté el índice inicial.",
"g": [],
"e": [
[
"$\\sum_{n=0}^\\infty\\left(\\frac23\\right)^n$",
"$3$"
],
[
"$\\sum_{n=1}^\\infty\\frac{5}{4^n}$",
"$\\frac{5/4}{1-1/4}=\\frac53$"
],
[
"Escribe $\\dfrac1{1+x}$ como serie",
"$\\sum(-1)^nx^n$, $|x|<1$"
]
]
},
{
"n": "Criterios de convergencia",
"s": 1,
"b": "1. **Término n-ésimo:** si $a_n\\not\\to0$, diverge. (Si $\\to0$, no se sabe.)\n2. **Serie p:** $\\sum\\frac1{n^p}$ converge si y solo si $p>1$.\n3. **Comparación** (directa o por límite) con una p o geométrica.\n4. **Alternantes:** si $|a_n|$ decrece a 0, converge.\n5. **Razón:** $L=\\lim\\left|\\frac{a_{n+1}}{a_n}\\right|$. $L<1$ converge, $L>1$ diverge, $L=1$ no decide. Es el de los factoriales y potencias.\n6. **Integral:** si $f$ es positiva, continua y decreciente.",
"ej": "¿Converge $\\sum\\frac{2^n}{n!}$?",
"st": [
"$\\frac{a_{n+1}}{a_n}=\\frac{2}{n+1}\\to0<1$.",
"Converge."
],
"ojo": "la armónica $\\sum\\frac1n$ **diverge** aunque sus términos van a 0.",
"g": [],
"e": [
[
"$\\sum\\dfrac{n}{2n+1}$",
"Término $\\to\\frac12\\neq0$: diverge"
],
[
"$\\sum\\dfrac1{n^2+3}$",
"Comparación con $\\frac1{n^2}$: converge"
],
[
"$\\sum\\dfrac{(-1)^n}{\\sqrt n}$",
"Alternante: converge, pero no absolutamente ($p=\\frac12$)"
]
]
},
{
"n": "Series de potencias y radio de convergencia",
"s": 1,
"b": "$$\\sum_{n=0}^\\infty c_n(x-a)^n$$\nConverge en un intervalo centrado en $a$ de **radio** $R$. Se halla con el criterio de la razón exigiendo $L<1$, y los **extremos se revisan aparte**.\nDentro del intervalo se deriva e integra término a término. Eso permite resolver ecuaciones diferenciales con series.",
"ej": "Intervalo de convergencia de $\\sum_{n=1}^\\infty\\dfrac{x^n}{n}$.",
"st": [
"Razón: $|x|\\frac n{n+1}\\to|x|<1$, $R=1$.",
"$x=1$: armónica, diverge. $x=-1$: alternante, converge.",
"$[-1,1)$."
],
"ojo": "con $L=1$ la razón no decide. Por eso hay que probar los extremos a mano.",
"g": [],
"e": [
[
"Radio de $\\sum\\dfrac{x^n}{n!}$",
"$\\frac{|x|}{n+1}\\to0$: $R=\\infty$"
],
[
"Radio de $\\sum\\dfrac{(x-2)^n}{3^n}$",
"$R=3$, intervalo $(-1,5)$"
],
[
"Deriva $\\sum_{n=0}^\\infty x^n=\\frac1{1-x}$",
"$\\sum_{n=1}^\\infty nx^{n-1}=\\frac1{(1-x)^2}$"
]
]
},
{
"n": "Series de Taylor y Maclaurin",
"s": 1,
"b": "$$f(x)=\\sum_{n=0}^\\infty\\frac{f^{(n)}(a)}{n!}(x-a)^n$$\nMaclaurin es el caso $a=0$. Estas hay que saberlas:\n$$e^x=\\sum\\frac{x^n}{n!}\\qquad \\operatorname{sen}x=\\sum\\frac{(-1)^nx^{2n+1}}{(2n+1)!}\\qquad \\cos x=\\sum\\frac{(-1)^nx^{2n}}{(2n)!}$$",
"ej": "Serie de $e^{-x^2}$ y aproxima $\\int_0^1e^{-x^2}dx$ con tres términos.",
"st": [
"$1-x^2+\\frac{x^4}2-\\cdots$",
"$1-\\frac13+\\frac1{10}=\\frac{23}{30}\\approx0{,}767$ (real: $0{,}747$)."
],
"ojo": "aprovecha las series conocidas y reemplaza. Derivar $n$ veces es el último recurso.",
"g": [
{
"f": [
36,
37
],
"w": [
-5.0,
5.0,
-3.0,
3.0
],
"c": "El seno (azul) y sus tres primeros términos (roja)"
}
],
"e": [
[
"Tres primeros términos de $\\cos2x$",
"$1-2x^2+\\frac23x^4$"
],
[
"Taylor de $\\ln x$ en $a=1$, tres términos",
"$(x-1)-\\frac{(x-1)^2}2+\\frac{(x-1)^3}3$"
],
[
"Con series: $\\lim_{x\\to0}\\dfrac{\\operatorname{sen}x-x}{x^3}$",
"$-\\frac16$"
]
]
}
]
},
{
"n": "Álgebra lineal y cálculo multivariable",
"intro": "Lo necesario para sistemas de ecuaciones diferenciales y ecuaciones exactas, más una base sólida de varias variables.",
"t": [
{
"n": "Vectores, producto punto y producto cruz",
"s": 0,
"b": "Con $\\vec u=\\langle u_1,u_2,u_3\\rangle$ y $|\\vec u|=\\sqrt{u_1^2+u_2^2+u_3^2}$:\n- **Punto** (da un número): $\\vec u\\cdot\\vec v=u_1v_1+u_2v_2+u_3v_3=|\\vec u||\\vec v|\\cos\\theta$. Si es 0, son perpendiculares.\n- **Cruz** (da un vector perpendicular a ambos):\n$$\\vec u\\times\\vec v=\\langle u_2v_3-u_3v_2,\\ u_3v_1-u_1v_3,\\ u_1v_2-u_2v_1\\rangle$$\nSu magnitud es el área del paralelogramo que forman.",
"ej": "Con $\\vec u=\\langle1,2,2\\rangle$ y $\\vec v=\\langle2,0,1\\rangle$, halla $\\vec u\\cdot\\vec v$, el ángulo y $\\vec u\\times\\vec v$.",
"st": [
"$2+0+2=4$.",
"$\\cos\\theta=\\frac4{3\\sqrt5}$, $\\theta\\approx53{,}4°$.",
"$\\langle2\\cdot1-2\\cdot0,\\ 2\\cdot2-1\\cdot1,\\ 1\\cdot0-2\\cdot2\\rangle=\\langle2,3,-4\\rangle$."
],
"ojo": "$\\vec u\\times\\vec v=-\\vec v\\times\\vec u$. El orden importa.",
"g": [],
"e": [
[
"Vector unitario en la dirección de $\\langle3,-4\\rangle$",
"$\\left\\langle\\frac35,-\\frac45\\right\\rangle$"
],
[
"¿Para qué $k$ son perpendiculares $\\langle k,2,1\\rangle$ y $\\langle3,-1,5\\rangle$?",
"$3k-2+5=0$: $k=-1$"
],
[
"$\\langle1,0,0\\rangle\\times\\langle0,1,0\\rangle$",
"$\\langle0,0,1\\rangle$"
]
]
},
{
"n": "Matrices y operaciones",
"s": 1,
"b": "- Suma y producto por escalar: entrada a entrada.\n- Producto $AB$: **fila por columna**. Las columnas de $A$ deben ser tantas como las filas de $B$.\n- En general $AB\\neq BA$.\n- Identidad $I$: unos en la diagonal, $AI=A$. Transpuesta $A^T$: cambia filas por columnas.\n\nTodo sistema lineal se escribe $A\\vec x=\\vec b$.",
"ej": "Multiplica $\\begin{pmatrix}1&2\\\\3&4\\end{pmatrix}\\begin{pmatrix}0&1\\\\5&-1\\end{pmatrix}$.",
"st": [
"Fila 1: $0+10=10$; $1-2=-1$.",
"Fila 2: $0+20=20$; $3-4=-1$.",
"$\\begin{pmatrix}10&-1\\\\20&-1\\end{pmatrix}$."
],
"ojo": "el producto no es entrada por entrada.",
"g": [],
"e": [
[
"$\\begin{pmatrix}2&1\\\\0&3\\end{pmatrix}\\begin{pmatrix}4\\\\-1\\end{pmatrix}$",
"$\\begin{pmatrix}7\\\\-3\\end{pmatrix}$"
],
[
"¿De qué tamaño es el producto de una $2\\times3$ por una $3\\times4$?",
"$2\\times4$"
],
[
"Escribe $\\begin{cases}x'=3x-y\\\\y'=x+2y\\end{cases}$ en matrices",
"$\\vec X'=\\begin{pmatrix}3&-1\\\\1&2\\end{pmatrix}\\vec X$"
]
]
},
{
"n": "Eliminación de Gauss",
"s": 1,
"b": "Escribe la matriz aumentada $[A|b]$ y deja ceros debajo de la diagonal con tres operaciones: intercambiar filas, multiplicar una fila por un número distinto de 0, y sumar a una fila un múltiplo de otra. Luego resuelve de abajo hacia arriba.\n- Fila $[0\\ 0\\ 0\\,|\\,c]$ con $c\\neq0$: **sin solución**.\n- Fila de ceros completa: variable libre, **infinitas** soluciones (si no hay contradicción y hay tantas ecuaciones como incógnitas).",
"ej": "Resuelve $\\begin{cases}x+2y+z=4\\\\2x+5y+z=7\\\\x+y+3z=6\\end{cases}$",
"st": [
"$F_2-2F_1$: $[0,1,-1\\,|\\,-1]$. $F_3-F_1$: $[0,-1,2\\,|\\,2]$.",
"$F_3+F_2$: $[0,0,1\\,|\\,1]$.",
"$z=1$, $y=0$, $x=3$."
],
"ojo": "anota cada operación. Los errores de Gauss son de aritmética, y así los encuentras.",
"g": [],
"e": [
[
"$\\begin{cases}x+y=5\\\\2x-y=1\\end{cases}$",
"$x=2$, $y=3$"
],
[
"$\\begin{cases}x-y=1\\\\2x-2y=5\\end{cases}$",
"Queda $0=3$: sin solución"
],
[
"$\\begin{cases}x+y+z=2\\\\y-z=1\\end{cases}$",
"Con $z=t$: $y=1+t$, $x=1-2t$"
]
]
},
{
"n": "Determinantes y regla de Cramer",
"s": 1,
"b": "$$\\begin{vmatrix}a&b\\\\c&d\\end{vmatrix}=ad-bc$$\nEn $3\\times3$, expande por una fila o columna (mejor la que tenga ceros) con signos $\\begin{smallmatrix}+&-&+\\\\-&+&-\\\\+&-&+\\end{smallmatrix}$.\n- $\\det A\\neq0$: solución única, $A$ invertible.\n- **Cramer:** $x_i=\\frac{\\det A_i}{\\det A}$, donde $A_i$ es $A$ con la columna $i$ reemplazada por $\\vec b$.\n\nEl **wronskiano** y la variación de parámetros son esto mismo, con funciones.",
"ej": "Calcula $\\begin{vmatrix}2&0&1\\\\1&3&2\\\\0&1&4\\end{vmatrix}$.",
"st": [
"Primera fila: $2(12-2)-0+1(1-0)$.",
"$20+1=21$."
],
"ojo": "no olvides los signos alternados al expandir.",
"g": [],
"e": [
[
"$\\begin{vmatrix}3&-2\\\\4&5\\end{vmatrix}$",
"$15+8=23$"
],
[
"Resuelve por Cramer $\\begin{cases}2x+y=5\\\\x-3y=-1\\end{cases}$",
"$\\det=-7$; $x=\\frac{-14}{-7}=2$, $y=\\frac{-7}{-7}=1$"
],
[
"$\\begin{vmatrix}e^x&e^{2x}\\\\e^x&2e^{2x}\\end{vmatrix}$",
"$2e^{3x}-e^{3x}=e^{3x}$"
]
]
},
{
"n": "Matriz inversa",
"s": 0,
"b": "$A^{-1}$ cumple $AA^{-1}=I$. Existe solo si $\\det A\\neq0$.\n$$\\begin{pmatrix}a&b\\\\c&d\\end{pmatrix}^{-1}=\\frac1{ad-bc}\\begin{pmatrix}d&-b\\\\-c&a\\end{pmatrix}$$\nPara tamaños mayores: lleva $[A|I]$ a $[I|A^{-1}]$ con Gauss. Y $A\\vec x=\\vec b$ se resuelve con $\\vec x=A^{-1}\\vec b$.",
"ej": "Inversa de $\\begin{pmatrix}2&1\\\\5&3\\end{pmatrix}$.",
"st": [
"$\\det=6-5=1$.",
"$\\begin{pmatrix}3&-1\\\\-5&2\\end{pmatrix}$."
],
"ojo": "$(AB)^{-1}=B^{-1}A^{-1}$, con el orden invertido.",
"g": [],
"e": [
[
"Inversa de $\\begin{pmatrix}4&2\\\\3&2\\end{pmatrix}$",
"$\\frac12\\begin{pmatrix}2&-2\\\\-3&4\\end{pmatrix}$"
],
[
"¿Tiene inversa $\\begin{pmatrix}1&2\\\\3&6\\end{pmatrix}$?",
"No: $\\det=0$"
],
[
"Usa la inversa del ejemplo para resolver $2x+y=3$, $5x+3y=8$",
"$x=9-8=1$, $y=-15+16=1$"
]
]
},
{
"n": "Independencia lineal",
"s": 1,
"b": "Unos vectores son **linealmente independientes** si la única manera de lograr\n$$c_1\\vec v_1+c_2\\vec v_2+\\cdots+c_k\\vec v_k=\\vec0$$\nes con todos los $c_i=0$. Dicho simple: ninguno es combinación de los otros, ninguno sobra.\n- Dos vectores: dependientes si uno es múltiplo del otro.\n- $n$ vectores en $\\mathbb R^n$: independientes si y solo si el determinante no es 0.\n\nLo mismo aplica a **funciones**: $e^x$ y $e^{2x}$ son independientes; $\\operatorname{sen}2x$ y $\\operatorname{sen}x\\cos x$ no.",
"ej": "¿Son independientes $(1,2,3)$, $(0,1,1)$, $(1,0,1)$?",
"st": [
"$\\begin{vmatrix}1&2&3\\\\0&1&1\\\\1&0&1\\end{vmatrix}=1(1)-2(-1)+3(-1)=0$.",
"Dependientes."
],
"ojo": "cualquier conjunto que contenga el vector cero es dependiente.",
"g": [],
"e": [
[
"¿Son independientes $(1,3)$ y $(2,5)$?",
"$5-6=-1\\neq0$: sí"
],
[
"¿Pueden ser independientes 4 vectores en $\\mathbb R^3$?",
"No, a lo sumo 3"
],
[
"¿Son independientes $\\operatorname{sen}^2x$, $\\cos^2x$ y $1$?",
"No: $\\operatorname{sen}^2x+\\cos^2x-1=0$"
]
]
},
{
"n": "Bases y dimensión",
"s": 0,
"b": "Una **base** es un conjunto independiente que **genera** todo el espacio: cada vector se escribe de una sola forma con ella. La **dimensión** es cuántos vectores tiene.\nEl **rango** de una matriz es el número de filas no nulas tras Gauss.\nConexión clave: las soluciones de una ecuación diferencial lineal homogénea de orden $n$ forman un espacio de **dimensión $n$**. Por eso una de segundo orden necesita dos soluciones independientes.",
"ej": "Halla una base de las soluciones de $x+y-2z=0$.",
"st": [
"Libres $y=s$, $z=t$: $x=-s+2t$.",
"$s(-1,1,0)+t(2,0,1)$.",
"Base $\\{(-1,1,0),(2,0,1)\\}$, dimensión 2."
],
"ojo": "un espacio tiene muchas bases, pero todas del mismo tamaño.",
"g": [],
"e": [
[
"Dimensión de los polinomios de grado $\\le3$",
"4: base $\\{1,x,x^2,x^3\\}$"
],
[
"Rango de $\\begin{pmatrix}1&2\\\\2&4\\end{pmatrix}$",
"1"
],
[
"Escribe $(5,1)$ en la base $\\{(1,1),(1,-1)\\}$",
"$a+b=5$, $a-b=1$: $3(1,1)+2(1,-1)$"
]
]
},
{
"n": "Valores y vectores propios",
"s": 1,
"b": "Un vector propio no cambia de dirección al aplicar $A$, solo se estira: $A\\vec v=\\lambda\\vec v$, con $\\vec v\\neq\\vec0$.\n1. Resuelve $\\det(A-\\lambda I)=0$. En $2\\times2$: $\\lambda^2-(\\text{traza})\\lambda+\\det=0$.\n2. Para cada $\\lambda$, resuelve $(A-\\lambda I)\\vec v=\\vec0$.\n\nEn sistemas, cada par $(\\lambda,\\vec v)$ da una solución $\\vec v\\,e^{\\lambda t}$.",
"ej": "Valores y vectores propios de $\\begin{pmatrix}4&1\\\\2&3\\end{pmatrix}$.",
"st": [
"$\\lambda^2-7\\lambda+10=0$: $\\lambda=5,2$.",
"$\\lambda=5$: $-x+y=0$, $\\vec v=(1,1)$.",
"$\\lambda=2$: $2x+y=0$, $\\vec v=(1,-2)$."
],
"ojo": "si solo obtienes $\\vec v=\\vec0$, tu $\\lambda$ está mal.",
"g": [],
"e": [
[
"Valores propios de $\\begin{pmatrix}3&0\\\\7&-1\\end{pmatrix}$",
"Triangular: están en la diagonal, $3$ y $-1$"
],
[
"Valores y vectores de $\\begin{pmatrix}1&2\\\\2&1\\end{pmatrix}$",
"$3$ con $(1,1)$; $-1$ con $(1,-1)$"
],
[
"Valores propios de $\\begin{pmatrix}0&-1\\\\1&0\\end{pmatrix}$",
"$\\lambda^2+1=0$: $\\pm i$. Es una rotación"
]
]
},
{
"n": "Rectas y planos en el espacio",
"s": 0,
"b": "- **Recta** por $P$ con dirección $\\vec v$: $\\vec r(t)=P+t\\,\\vec v$.\n- **Plano** por $P(x_0,y_0,z_0)$ con normal $\\vec n=\\langle a,b,c\\rangle$:\n$$a(x-x_0)+b(y-y_0)+c(z-z_0)=0$$\nCon tres puntos: haz dos vectores y su producto cruz es la normal.",
"ej": "Plano por $(1,0,0)$, $(0,2,0)$, $(0,0,3)$.",
"st": [
"Vectores: $\\langle-1,2,0\\rangle$ y $\\langle-1,0,3\\rangle$.",
"Cruz: $\\langle6,3,2\\rangle$.",
"$6x+3y+2z=6$."
],
"ojo": "una recta en el espacio no tiene \"pendiente\": se describe con un vector.",
"g": [],
"e": [
[
"Recta por $(1,2,3)$ y $(4,0,3)$",
"$x=1+3t$, $y=2-2t$, $z=3$"
],
[
"Normal al plano $2x-y+4z=7$",
"$\\langle2,-1,4\\rangle$"
],
[
"Distancia de $(1,1,1)$ al plano $x+2y+2z=11$",
"$\\frac{|5-11|}3=2$"
]
]
},
{
"n": "Funciones de varias variables",
"s": 0,
"b": "$z=f(x,y)$ asigna un número a cada punto del plano; su gráfica es una **superficie**. Las **curvas de nivel** $f(x,y)=c$ son como las líneas de altura de un mapa.\nSuperficies básicas: plano $z=ax+by+c$; paraboloide $z=x^2+y^2$; cono $z=\\sqrt{x^2+y^2}$; esfera $x^2+y^2+z^2=r^2$; silla $z=x^2-y^2$.",
"ej": "Dominio y curvas de nivel de $f(x,y)=\\sqrt{9-x^2-y^2}$.",
"st": [
"Dominio: $x^2+y^2\\le9$, un disco de radio 3.",
"$f=c$: $x^2+y^2=9-c^2$, círculos."
],
"ojo": "un límite en dos variables debe dar lo mismo por **todos** los caminos. Si dos caminos dan distinto, no existe.",
"g": [],
"e": [
[
"Curvas de nivel de $f(x,y)=y-x^2$",
"Parábolas $y=x^2+c$"
],
[
"Dominio de $\\ln(x+y)$",
"$x+y>0$: el semiplano sobre $y=-x$"
],
[
"¿Existe $\\lim_{(x,y)\\to(0,0)}\\dfrac{xy}{x^2+y^2}$?",
"No: por $y=0$ da 0 y por $y=x$ da $\\frac12$"
]
]
},
{
"n": "Derivadas parciales",
"s": 1,
"b": "$\\frac{\\partial f}{\\partial x}$ se calcula derivando respecto a $x$ y tratando $y$ **como si fuera una constante**. Las reglas son las de siempre.\n**Clairaut:** si son continuas, las mixtas coinciden: $f_{xy}=f_{yx}$. La prueba de exactitud $\\frac{\\partial M}{\\partial y}=\\frac{\\partial N}{\\partial x}$ sale de aquí.",
"ej": "Parciales de $f(x,y)=x^2y^3+e^{xy}$.",
"st": [
"$f_x=2xy^3+ye^{xy}$.",
"$f_y=3x^2y^2+xe^{xy}$."
],
"ojo": "al derivar respecto a $x$, un término como $y^3$ solo da 0, pero en $x^2y^3$ se queda como factor.",
"g": [],
"e": [
[
"$f_x$ y $f_y$ de $x^2+3xy-y^2$",
"$2x+3y$ y $3x-2y$"
],
[
"$f_{xy}$ de $x\\operatorname{sen}y+x^3y$",
"$\\cos y+3x^2$"
],
[
"¿Se cumple $M_y=N_x$ con $M=2xy+1$, $N=x^2+2y$?",
"$2x=2x$: sí"
]
]
},
{
"n": "Regla de la cadena multivariable",
"s": 1,
"b": "Si $z=f(x,y)$ con $x=x(t)$, $y=y(t)$:\n$$\\frac{dz}{dt}=\\frac{\\partial f}{\\partial x}\\frac{dx}{dt}+\\frac{\\partial f}{\\partial y}\\frac{dy}{dt}$$\nUn término por cada camino que lleva hasta $t$. De aquí sale un atajo para derivadas implícitas: si $F(x,y)=0$, entonces $\\frac{dy}{dx}=-\\frac{F_x}{F_y}$.",
"ej": "$z=x^2y$, $x=\\cos t$, $y=\\operatorname{sen}t$. Halla $\\frac{dz}{dt}$.",
"st": [
"$2xy(-\\operatorname{sen}t)+x^2\\cos t$.",
"$-2\\cos t\\operatorname{sen}^2t+\\cos^3t$."
],
"ojo": "usa $\\partial$ si hay varias variables y $d$ si la función depende de una sola.",
"g": [],
"e": [
[
"$z=xy$, $x=t^2$, $y=e^t$",
"$2te^t+t^2e^t$"
],
[
"$\\frac{dy}{dx}$ si $x^3+y^3-6xy=0$",
"$-\\frac{3x^2-6y}{3y^2-6x}=\\frac{2y-x^2}{y^2-2x}$"
],
[
"$z=f(x,y)$, $x=r\\cos\\theta$, $y=r\\operatorname{sen}\\theta$. Escribe $\\frac{\\partial z}{\\partial r}$",
"$f_x\\cos\\theta+f_y\\operatorname{sen}\\theta$"
]
]
},
{
"n": "Diferencial total",
"s": 1,
"b": "$$df=\\frac{\\partial f}{\\partial x}dx+\\frac{\\partial f}{\\partial y}dy$$\nMide cuánto cambia $f$ ante cambios pequeños en ambas variables. En las curvas de nivel $f=C$ se cumple $df=0$, y eso es **exactamente** una ecuación diferencial exacta.",
"ej": "Halla $f$ si $df=(2xy+3)\\,dx+(x^2-1)\\,dy$.",
"st": [
"$f=\\int(2xy+3)\\,dx=x^2y+3x+g(y)$.",
"$f_y=x^2+g'(y)=x^2-1$, $g=-y$.",
"$f=x^2y+3x-y+C$."
],
"ojo": "la \"constante\" al integrar en $x$ es una función de $y$.",
"g": [],
"e": [
[
"$df$ de $f=x^2y$",
"$2xy\\,dx+x^2\\,dy$"
],
[
"Error aproximado del área de un rectángulo de 10×5 cm con errores de 0,1 en cada lado",
"$dA=5(0{,}1)+10(0{,}1)=1{,}5$ cm²"
],
[
"Halla $f$ si $f_x=y$ y $f_y=x+2y$",
"$xy+y^2+C$"
]
]
},
{
"n": "Gradiente y derivada direccional",
"s": 0,
"b": "$$\\nabla f=\\left\\langle\\frac{\\partial f}{\\partial x},\\frac{\\partial f}{\\partial y}\\right\\rangle\\qquad D_{\\vec u}f=\\nabla f\\cdot\\vec u\\quad(|\\vec u|=1)$$\nEl gradiente apunta hacia donde $f$ **crece más rápido**, su magnitud es esa rapidez máxima, y es perpendicular a las curvas de nivel.\nPlano tangente a $z=f(x,y)$: $z=f(a,b)+f_x(a,b)(x-a)+f_y(a,b)(y-b)$.",
"ej": "Derivada de $f=x^2+y^2$ en $(1,2)$ hacia $\\langle3,4\\rangle$.",
"st": [
"$\\nabla f=\\langle2,4\\rangle$.",
"$\\vec u=\\left\\langle\\frac35,\\frac45\\right\\rangle$.",
"$\\frac{6+16}5=\\frac{22}5$."
],
"ojo": "normaliza el vector dirección antes de usarlo.",
"g": [],
"e": [
[
"$\\nabla f$ de $xe^y$ en $(2,0)$",
"$\\langle1,2\\rangle$"
],
[
"Rapidez máxima de crecimiento de $f=xy$ en $(3,4)$",
"$|\\langle4,3\\rangle|=5$"
],
[
"Plano tangente a $z=x^2+y^2$ en $(1,1,2)$",
"$z=2x+2y-2$"
]
]
},
{
"n": "Máximos, mínimos y multiplicadores de Lagrange",
"s": 0,
"b": "Críticos: $\\nabla f=\\vec0$. Clasifica con $D=f_{xx}f_{yy}-f_{xy}^2$:\n- $D>0$ y $f_{xx}>0$: mínimo. $D>0$ y $f_{xx}<0$: máximo.\n- $D<0$: punto silla. $D=0$: no decide.\n\n**Lagrange**, con restricción $g(x,y)=c$: resuelve $\\nabla f=\\lambda\\nabla g$ junto con la restricción.",
"ej": "Máximo de $f=xy$ con $x+y=10$.",
"st": [
"$y=\\lambda$, $x=\\lambda$: $x=y$.",
"$x=y=5$, $f=25$."
],
"ojo": "no olvides la restricción como ecuación extra. Sin ella sobra una incógnita.",
"g": [],
"e": [
[
"Clasifica el crítico de $x^2+y^2-4x+2y$",
"$(2,-1)$: $D=4>0$, mínimo"
],
[
"Clasifica el crítico de $x^2-y^2$",
"$(0,0)$: $D=-4<0$, silla"
],
[
"Extremos de $x+2y$ sobre $x^2+y^2=5$",
"$(1,2)$: máximo 5; $(-1,-2)$: mínimo $-5$"
]
]
},
{
"n": "Integrales dobles y triples",
"s": 0,
"b": "Se calculan como integrales sucesivas, de adentro hacia afuera, tratando las otras variables como constantes. Si $f\\ge0$, la doble es el volumen bajo la superficie; con $f=1$ da el área de la región.\nLos límites **internos** pueden depender de la variable externa; los externos son números. A veces conviene **cambiar el orden**.",
"ej": "Calcula $\\iint_Rxy\\,dA$ con $R$: $0\\le x\\le1$, $0\\le y\\le x$.",
"st": [
"$\\int_0^1\\int_0^xxy\\,dy\\,dx=\\int_0^1\\frac{x^3}2dx$.",
"$\\frac18$."
],
"ojo": "dibuja la región antes de poner límites. Casi todos los errores están ahí.",
"g": [],
"e": [
[
"$\\int_0^2\\int_0^3(x+y)\\,dy\\,dx$",
"$\\int_0^2\\left(3x+\\frac92\\right)dx=15$"
],
[
"Cambia el orden de $\\int_0^1\\int_x^1f\\,dy\\,dx$",
"$\\int_0^1\\int_0^yf\\,dx\\,dy$"
],
[
"$\\int_0^1\\int_x^1e^{y^2}dy\\,dx$",
"Cambia el orden: $\\int_0^1ye^{y^2}dy=\\frac{e-1}2$"
]
]
},
{
"n": "Coordenadas polares, cilíndricas y esféricas",
"s": 0,
"b": "Cuando hay círculos, cilindros o esferas:\n- Polares: $dA=r\\,dr\\,d\\theta$.\n- Cilíndricas: $dV=r\\,dz\\,dr\\,d\\theta$.\n- Esféricas ($\\phi$ desde el eje $z$): $z=\\rho\\cos\\phi$, $r=\\rho\\operatorname{sen}\\phi$, $dV=\\rho^2\\operatorname{sen}\\phi\\,d\\rho\\,d\\phi\\,d\\theta$.",
"ej": "Volumen bajo $z=4-x^2-y^2$ sobre el plano $xy$.",
"st": [
"Corta en $r=2$.",
"$\\int_0^{2\\pi}\\int_0^2(4-r^2)r\\,dr\\,d\\theta=2\\pi(8-4)$.",
"$8\\pi$."
],
"ojo": "el factor $r$ (o $\\rho^2\\operatorname{sen}\\phi$) es el error más común: se olvida.",
"g": [],
"e": [
[
"$\\iint(x^2+y^2)\\,dA$ en el disco de radio 1",
"$2\\pi\\cdot\\frac14=\\frac\\pi2$"
],
[
"Volumen de la esfera de radio $a$ con esféricas",
"$2\\pi\\cdot2\\cdot\\frac{a^3}3=\\frac43\\pi a^3$"
],
[
"$\\int_{-\\infty}^\\infty e^{-x^2}dx$ (elévala al cuadrado y usa polares)",
"$I^2=2\\pi\\cdot\\frac12=\\pi$: $I=\\sqrt\\pi$"
]
]
},
{
"n": "Campos vectoriales e integrales de línea",
"s": 0,
"b": "Un campo $\\vec F(x,y)=\\langle P,Q\\rangle$ pone un vector en cada punto. El trabajo a lo largo de $C$ es\n$$\\int_C\\vec F\\cdot d\\vec r=\\int_CP\\,dx+Q\\,dy=\\int_a^b\\vec F(\\vec r(t))\\cdot\\vec r^{\\,\\prime}(t)\\,dt$$\n$\\vec F$ es **conservativo** si $\\vec F=\\nabla f$. En una región sin huecos basta que $P_y=Q_x$, y entonces solo importan los extremos: $\\int_C\\vec F\\cdot d\\vec r=f(B)-f(A)$.",
"ej": "Trabajo de $\\vec F=\\langle y,x\\rangle$ de $(0,0)$ a $(2,3)$.",
"st": [
"$P_y=1=Q_x$: conservativo.",
"$f=xy$.",
"$f(2,3)-f(0,0)=6$."
],
"ojo": "hallar $f$ es el mismo procedimiento que resolver una ecuación exacta.",
"g": [],
"e": [
[
"¿Es conservativo $\\langle2xy,x^2+1\\rangle$?",
"$2x=2x$: sí, $f=x^2y+y$"
],
[
"$\\int_C y\\,dx$ sobre $\\vec r=\\langle t,t^2\\rangle$, $0\\le t\\le1$",
"$\\int_0^1t^2dt=\\frac13$"
],
[
"Trabajo de un campo conservativo en una curva cerrada",
"$0$"
]
]
},
{
"n": "Teoremas de Green, Stokes y Gauss",
"s": 0,
"b": "Relacionan lo que pasa en el **borde** con lo que pasa **adentro**:\n- **Green** (plano, $C$ antihoraria): $\\oint_CP\\,dx+Q\\,dy=\\iint_D(Q_x-P_y)\\,dA$.\n- **Stokes:** $\\oint_C\\vec F\\cdot d\\vec r=\\iint_S(\\nabla\\times\\vec F)\\cdot d\\vec S$.\n- **Gauss (divergencia):** $\\oiint_S\\vec F\\cdot d\\vec S=\\iiint_V\\nabla\\cdot\\vec F\\,dV$.\n\nDivergencia: $\\nabla\\cdot\\vec F=P_x+Q_y+R_z$ (cuánto sale). Rotacional $\\nabla\\times\\vec F$ (cuánto gira).",
"ej": "Calcula $\\oint_C-y\\,dx+x\\,dy$ en el círculo de radio 3.",
"st": [
"$Q_x-P_y=1+1=2$.",
"$2\\cdot9\\pi=18\\pi$."
],
"ojo": "Green exige curva **cerrada** y sentido antihorario. Al revés, cambia el signo.",
"g": [],
"e": [
[
"Divergencia de $\\langle x^2,xy,z\\rangle$",
"$2x+x+1=3x+1$"
],
[
"Flujo de $\\langle x,y,z\\rangle$ hacia afuera de la esfera de radio 2",
"$3\\cdot\\frac{32\\pi}3=32\\pi$"
],
[
"Área de una región con Green",
"$\\frac12\\oint_Cx\\,dy-y\\,dx$"
]
]
}
]
},
{
"n": "Ecuaciones diferenciales",
"intro": "La meta. Cada tipo de ecuación tiene su método; la habilidad principal es reconocer cuál tienes enfrente.",
"t": [
{
"n": "Clasificación: orden, grado y linealidad",
"s": 0,
"b": "Una **ecuación diferencial** relaciona una función desconocida con sus derivadas.\n- **Ordinaria** (una variable independiente) o **parcial** (varias).\n- **Orden:** el de la derivada más alta. **Grado:** el exponente de esa derivada, cuando la ecuación es polinómica en las derivadas.\n- **Lineal:** $y$ y sus derivadas aparecen a la primera potencia, sin multiplicarse entre sí ni meterse en funciones:\n$$a_n(x)y^{(n)}+\\cdots+a_1(x)y'+a_0(x)y=g(x)$$\nSi $g=0$ es **homogénea**.",
"ej": "Clasifica $x^2y''+\\operatorname{sen}(x)\\,y'-y=e^x$.",
"st": [
"Orden 2.",
"Lineal: los coeficientes dependen solo de $x$.",
"No homogénea, por $e^x$."
],
"ojo": "las $x$ pueden aparecer como quieran. La linealidad se juzga por la $y$.",
"g": [],
"e": [
[
"Clasifica $y'+y^2=x$",
"Orden 1, no lineal (por $y^2$)"
],
[
"Clasifica $y'''-2y'=0$",
"Orden 3, lineal, homogénea"
],
[
"Clasifica $yy''=1$",
"Orden 2, no lineal (producto $y\\,y''$)"
]
]
},
{
"n": "Solución general, particular y valor inicial",
"s": 0,
"b": "- **General:** la familia con tantas constantes como el orden.\n- **Particular:** una sola, con las constantes fijadas.\n- **Problema de valor inicial (PVI):** la ecuación más condiciones en un mismo punto, como $y(0)=1$, $y'(0)=0$.\n\nComprobar una solución es derivar y reemplazar. Hazlo siempre.",
"ej": "$y=c_1e^x+c_2e^{-x}$ resuelve $y''=y$. Halla la que cumple $y(0)=3$, $y'(0)=1$.",
"st": [
"$c_1+c_2=3$ y $c_1-c_2=1$.",
"$c_1=2$, $c_2=1$.",
"$y=2e^x+e^{-x}$."
],
"ojo": "aplica las condiciones al **final**, sobre la solución completa.",
"g": [
{
"f": [
38,
39,
40,
41
],
"w": [
-1.5,
3.0,
-4.0,
5.0
],
"c": "Algunas soluciones de $y'=-y$: $y=Ce^{-x}$"
}
],
"e": [
[
"Verifica que $y=x^2+Cx$ cumple $xy'-y=x^2$",
"$2x^2+Cx-x^2-Cx=x^2$"
],
[
"$y=Ce^{3x}$, $y(0)=5$",
"$C=5$"
],
[
"¿Para qué $m$ resuelve $e^{mx}$ la ecuación $y''-5y'+6y=0$?",
"$m^2-5m+6=0$: $m=2,3$"
]
]
},
{
"n": "Existencia y unicidad",
"s": 0,
"b": "Para $y'=f(x,y)$, $y(x_0)=y_0$: si $f$ y $\\frac{\\partial f}{\\partial y}$ son **continuas** alrededor de $(x_0,y_0)$, hay **una única** solución cerca de $x_0$.\nConsecuencia visual: donde se cumple, las curvas solución **no se cruzan**.\nPara lineales es mejor: la solución existe en todo el intervalo donde los coeficientes de la forma estándar son continuos.",
"ej": "¿Garantiza el teorema solución única para $y'=3y^{2/3}$, $y(0)=0$?",
"st": [
"$\\frac{\\partial f}{\\partial y}=2y^{-1/3}$ no es continua en $y=0$.",
"No garantiza. De hecho hay al menos dos: $y=0$ y $y=x^3$."
],
"ojo": "si las hipótesis fallan, el teorema no dice nada; no prueba que haya varias soluciones.",
"g": [],
"e": [
[
"¿Solución única para $y'=x^2+y^2$, $y(0)=1$?",
"Sí: $f$ y $f_y=2y$ son continuas"
],
[
"¿En qué intervalo existe con seguridad la solución de $(x-3)y'+y=x$, $y(0)=1$?",
"$(-\\infty,3)$, que contiene al 0"
],
[
"¿Se garantiza unicidad para $y'=\\sqrt y$, $y(0)=0$?",
"No: $f_y=\\frac1{2\\sqrt y}$ no existe en 0"
]
]
},
{
"n": "Campos de direcciones",
"s": 0,
"b": "La ecuación $y'=f(x,y)$ da la **pendiente** en cada punto. Dibuja un segmentito con esa pendiente en muchos puntos y verás el flujo: las soluciones son las curvas que lo siguen. Sirve para entender una ecuación sin resolverla.\nSi es **autónoma**, $y'=f(y)$, los **equilibrios** son las raíces de $f(y)=0$. Es estable si las soluciones vecinas se acercan e inestable si se alejan.",
"ej": "Analiza $y'=y(2-y)$.",
"st": [
"Equilibrios: $y=0$, $y=2$.",
"Entre 0 y 2, $y'>0$: sube. Sobre 2, $y'<0$: baja.",
"$y=2$ estable, $y=0$ inestable."
],
"ojo": "un equilibrio es una solución constante, no un punto de la gráfica.",
"g": [],
"e": [
[
"Pendiente de $y'=x-y$ en $(2,1)$",
"$1$"
],
[
"Equilibrios y estabilidad de $y'=y^2-4$",
"$-2$ estable, $2$ inestable"
],
[
"¿Dónde tienen pendiente cero las soluciones de $y'=x-y$?",
"En la recta $y=x$ (una isoclina)"
]
],
"fig": "campo"
},
{
"n": "Variables separables",
"s": 0,
"b": "Si puedes escribir $\\frac{dy}{dx}=g(x)\\,h(y)$, pasa todo lo de $y$ a un lado y lo de $x$ al otro, e integra:\n$$\\int\\frac{dy}{h(y)}=\\int g(x)\\,dx+C$$",
"ej": "Resuelve $\\dfrac{dy}{dx}=xy$, $y(0)=3$.",
"st": [
"$\\frac{dy}y=x\\,dx$.",
"$\\ln|y|=\\frac{x^2}2+C$.",
"$y=Ae^{x^2/2}$, y $y(0)=3$ da $A=3$.",
"$y=3e^{x^2/2}$."
],
"ojo": "la $C$ se pone **al integrar**, no al final. Y al dividir entre $h(y)$ puedes perder soluciones constantes: revisa $h(y)=0$.",
"g": [],
"e": [
[
"$y'=\\dfrac xy$",
"$y^2=x^2+C$"
],
[
"$y'=y^2$, $y(0)=1$",
"$-\\frac1y=x-1$: $y=\\frac1{1-x}$"
],
[
"$y'=e^{x-y}$",
"$e^y=e^x+C$: $y=\\ln(e^x+C)$"
]
]
},
{
"n": "Ecuaciones homogéneas",
"s": 0,
"b": "Aquí \"homogénea\" significa que $y'$ depende solo de $\\frac yx$: todos los términos tienen el **mismo grado**. Sustituye\n$$y=ux,\\qquad \\frac{dy}{dx}=u+x\\frac{du}{dx}$$\ny queda separable. Al final regresa con $u=\\frac yx$.",
"ej": "Resuelve $y'=\\dfrac{x+y}x$.",
"st": [
"$y'=1+\\frac yx$.",
"$u+xu'=1+u$, así $u'=\\frac1x$.",
"$u=\\ln|x|+C$.",
"$y=x\\ln|x|+Cx$."
],
"ojo": "no la confundas con \"lineal homogénea\" (lado derecho 0). Son dos significados distintos de la misma palabra.",
"g": [],
"e": [
[
"¿Es homogénea $y'=\\dfrac{x^2+y^2}{xy}$?",
"Sí: todo es de grado 2"
],
[
"Resuelve $y'=\\dfrac{x^2+y^2}{xy}$",
"$xu'=\\frac1u$, $\\frac{u^2}2=\\ln|x|+C$: $y^2=x^2(2\\ln|x|+C)$"
],
[
"Resuelve $y'=\\dfrac{y}{x}+e^{-y/x}$",
"$e^udu=\\frac{dx}x$: $y=x\\ln(\\ln|x|+C)$"
]
]
},
{
"n": "Ecuaciones exactas",
"s": 0,
"b": "$M(x,y)\\,dx+N(x,y)\\,dy=0$ es **exacta** si\n$$\\frac{\\partial M}{\\partial y}=\\frac{\\partial N}{\\partial x}$$\nEntonces existe $F$ con $F_x=M$, $F_y=N$, y la solución es $F(x,y)=C$.\n1. Integra $M$ en $x$: $F=\\int M\\,dx+g(y)$.\n2. Deriva en $y$, iguala a $N$ y despeja $g'(y)$.\n3. Integra $g'$ y escribe $F=C$.",
"ej": "Resuelve $(2xy+3)\\,dx+(x^2+4y)\\,dy=0$.",
"st": [
"$M_y=2x=N_x$: exacta.",
"$F=x^2y+3x+g(y)$.",
"$x^2+g'=x^2+4y$, $g=2y^2$.",
"$x^2y+3x+2y^2=C$."
],
"ojo": "$g'(y)$ no puede contener $x$. Si queda alguna, hay un error o no era exacta.",
"g": [],
"e": [
[
"¿Es exacta $(y+x)dx+(x-y)dy=0$?",
"$1=1$: sí"
],
[
"Resuelve la anterior",
"$xy+\\frac{x^2}2-\\frac{y^2}2=C$"
],
[
"$(e^y+2x)dx+(xe^y-1)dy=0$",
"$xe^y+x^2-y=C$"
]
]
},
{
"n": "Factor integrante",
"s": 0,
"b": "Si $M\\,dx+N\\,dy=0$ no es exacta, a veces se vuelve exacta al multiplicarla por $\\mu$:\n- Si $\\dfrac{M_y-N_x}N$ depende solo de $x$: $\\mu=e^{\\int\\frac{M_y-N_x}Ndx}$.\n- Si $\\dfrac{N_x-M_y}M$ depende solo de $y$: $\\mu=e^{\\int\\frac{N_x-M_y}Mdy}$.",
"ej": "Resuelve $(3xy+y^2)\\,dx+(x^2+xy)\\,dy=0$.",
"st": [
"$M_y=3x+2y$, $N_x=2x+y$.",
"$\\frac{x+y}{x(x+y)}=\\frac1x$, $\\mu=x$.",
"$(3x^2y+xy^2)dx+(x^3+x^2y)dy=0$, exacta.",
"$x^3y+\\frac{x^2y^2}2=C$."
],
"ojo": "después de multiplicar, comprueba otra vez la exactitud. Es una revisión de diez segundos.",
"g": [],
"e": [
[
"Factor integrante de $y\\,dx-x\\,dy=0$ que depende solo de $x$",
"$\\frac{1+1}{-x}$: $\\mu=\\frac1{x^2}$"
],
[
"Resuelve $y\\,dx-x\\,dy=0$",
"$\\frac yx=C$: rectas $y=Cx$"
],
[
"Resuelve $(2y^2+3x)dx+2xy\\,dy=0$",
"$\\mu=x$: $x^2y^2+x^3=C$"
]
]
},
{
"n": "Lineales de primer orden",
"s": 0,
"b": "Forma estándar: $y'+P(x)\\,y=Q(x)$.\n1. Factor integrante $\\mu=e^{\\int P\\,dx}$ (sin $C$).\n2. Al multiplicar, el lado izquierdo se vuelve $(\\mu y)'$.\n3. Integra: $$y=\\frac1\\mu\\left(\\int\\mu\\,Q\\,dx+C\\right)$$",
"ej": "Resuelve $xy'+2y=x^3$, $x>0$.",
"st": [
"Estándar: $y'+\\frac2xy=x^2$.",
"$\\mu=e^{2\\ln x}=x^2$.",
"$(x^2y)'=x^4$, $x^2y=\\frac{x^5}5+C$.",
"$y=\\frac{x^3}5+\\frac C{x^2}$."
],
"ojo": "divide primero para que $y'$ quede con coeficiente 1. Y la $C$ también se divide entre $\\mu$.",
"g": [],
"e": [
[
"$y'+3y=6$",
"$y=2+Ce^{-3x}$"
],
[
"$y'-y=e^{2x}$, $y(0)=0$",
"$y=e^{2x}-e^x$"
],
[
"$y'+2xy=x$",
"$\\mu=e^{x^2}$: $y=\\frac12+Ce^{-x^2}$"
]
]
},
{
"n": "Ecuación de Bernoulli",
"s": 0,
"b": "$$y'+P(x)\\,y=Q(x)\\,y^n,\\quad n\\neq0,1$$\nNo es lineal, pero con $v=y^{1-n}$ se vuelve lineal:\n$$v'+(1-n)P\\,v=(1-n)Q$$",
"ej": "Resuelve $y'+\\dfrac yx=y^2$ ($x>0$).",
"st": [
"$n=2$, $v=y^{-1}$.",
"$v'-\\frac1xv=-1$.",
"$\\mu=\\frac1x$: $\\left(\\frac vx\\right)'=-\\frac1x$, $v=x(C-\\ln x)$.",
"$y=\\frac1{x(C-\\ln x)}$."
],
"ojo": "si $n>0$, $y=0$ también es solución y se pierde al dividir.",
"g": [],
"e": [
[
"¿Qué $v$ usas en $y'-2y=y^3$?",
"$v=y^{-2}$"
],
[
"Resuelve $y'-y=-y^2$",
"$v'+v=1$, $v=1+Ce^{-x}$: $y=\\frac1{1+Ce^{-x}}$. Es la curva logística"
],
[
"Resuelve $y'+y=\\dfrac{e^{-x}}{y}$ (deja $y^2$)",
"$v=y^2$: $v'+2v=2e^{-x}$, $y^2=2e^{-x}+Ce^{-2x}$"
]
]
},
{
"n": "Aplicaciones: población, enfriamiento y mezclas",
"s": 0,
"b": "Traduce \"la razón de cambio de…\" como $\\frac{d}{dt}$:\n- **Crecimiento:** $\\frac{dP}{dt}=kP$. **Logístico:** $\\frac{dP}{dt}=kP\\left(1-\\frac PM\\right)$, con solución $P=\\frac{M}{1+Ae^{-kt}}$.\n- **Enfriamiento de Newton:** $\\frac{dT}{dt}=-k(T-T_a)$, así $T=T_a+(T_0-T_a)e^{-kt}$.\n- **Mezclas:** $\\frac{dA}{dt}=(\\text{lo que entra})-(\\text{lo que sale})$, y lo que sale es $\\frac{A}{V}\\cdot$ caudal.",
"ej": "Un tanque de 100 L tiene agua pura. Entran 5 L/min con 2 g/L de sal y salen 5 L/min. Halla $A(t)$.",
"st": [
"$\\frac{dA}{dt}=10-\\frac{5A}{100}=10-\\frac A{20}$.",
"$A=200+Ce^{-t/20}$, con $A(0)=0$.",
"$A=200(1-e^{-t/20})$ g."
],
"ojo": "si entra y sale distinto caudal, el volumen cambia: $V(t)=V_0+(\\text{entra}-\\text{sale})t$.",
"g": [
{
"f": [
42,
43
],
"w": [
-1.0,
8.0,
-1.0,
12.0
],
"c": "Crecimiento logístico con capacidad $M=10$"
}
],
"e": [
[
"Un café a 90 °C en un cuarto a 20 °C está a 60 °C a los 10 min. ¿Cuándo llega a 40 °C?",
"$e^{-10k}=\\frac47$; $t=\\frac{10\\ln(7/2)}{\\ln(7/4)}\\approx22{,}4$ min"
],
[
"Para el logístico, ¿con qué tamaño crece más rápido la población?",
"$P=\\frac M2$"
],
[
"En el ejemplo del tanque, ¿cuánta sal hay a largo plazo?",
"200 g, la concentración de entrada por 100 L"
]
]
},
{
"n": "Método de Euler",
"s": 0,
"b": "Si no se puede resolver, se aproxima dando pasos cortos por la tangente:\n$$x_{n+1}=x_n+h\\qquad y_{n+1}=y_n+h\\,f(x_n,y_n)$$\nPaso $h$ más pequeño, menor error (el error global es más o menos proporcional a $h$). Mejoras: Euler mejorado y Runge-Kutta de orden 4.",
"ej": "$y'=x+y$, $y(0)=1$. Aproxima $y(0{,}2)$ con $h=0{,}1$.",
"st": [
"$y_1=1+0{,}1(0+1)=1{,}1$.",
"$y_2=1{,}1+0{,}1(0{,}1+1{,}1)=1{,}22$.",
"Exacto: $2e^{0{,}2}-1{,}2\\approx1{,}243$."
],
"ojo": "usa el $x_n$ y el $y_n$ **anteriores** en $f$, los dos.",
"g": [],
"e": [
[
"$y'=2y$, $y(0)=1$, $h=0{,}5$. Aproxima $y(1)$",
"$1\\to2\\to4$ (exacto: $e^2\\approx7{,}39$)"
],
[
"$y'=x$, $y(0)=0$, $h=1$. Aproxima $y(2)$",
"$0\\to0\\to1$ (exacto: 2)"
],
[
"¿Qué pasa con el error si reduces $h$ a la mitad?",
"Se reduce aproximadamente a la mitad"
]
],
"fig": "euler"
},
{
"n": "Segundo orden: principio de superposición",
"s": 0,
"b": "Para la **homogénea lineal** $y''+P(x)y'+Q(x)y=0$: si $y_1$ y $y_2$ son soluciones, también lo es\n$$y=c_1y_1+c_2y_2$$\ny si son **linealmente independientes**, esa es la solución general.\nPara la **no homogénea** $y''+Py'+Qy=g(x)$, la general es $y=y_h+y_p$: la homogénea más **una** solución particular.",
"ej": "Halla la general de $y''-y=-3$ sabiendo que $e^x$ y $e^{-x}$ resuelven la homogénea.",
"st": [
"Prueba $y_p=A$: $-A=-3$, $A=3$.",
"$y=c_1e^x+c_2e^{-x}+3$."
],
"ojo": "la superposición simple no vale en ecuaciones no lineales, ni sumando dos soluciones de una no homogénea.",
"g": [],
"e": [
[
"$\\cos2x$ y $\\operatorname{sen}2x$ resuelven $y''+4y=0$. Escribe la general",
"$c_1\\cos2x+c_2\\operatorname{sen}2x$"
],
[
"¿Es $c_1e^x+c_2\\,5e^x$ la general de $y''-y=0$?",
"No: las dos son múltiplos, falta $e^{-x}$"
],
[
"Si $y_{p1}$ resuelve con $g_1$ y $y_{p2}$ con $g_2$, ¿qué resuelve $y_{p1}+y_{p2}$?",
"La ecuación con $g_1+g_2$"
]
]
},
{
"n": "Wronskiano",
"s": 0,
"b": "$$W(y_1,y_2)=\\begin{vmatrix}y_1&y_2\\\\y_1'&y_2'\\end{vmatrix}=y_1y_2'-y_1'y_2$$\nSi $y_1,y_2$ son soluciones de la misma ecuación lineal homogénea (con coeficientes continuos en el intervalo): $W\\neq0$ si y solo si son **independientes**. **Abel:** $W=Ce^{-\\int P\\,dx}$, así que nunca es cero o siempre lo es.",
"ej": "Wronskiano de $e^{2x}$ y $e^{3x}$.",
"st": [
"$e^{2x}\\cdot3e^{3x}-2e^{2x}e^{3x}$.",
"$e^{5x}\\neq0$: independientes."
],
"ojo": "lo de \"$W=0$ implica dependientes\" vale para **soluciones** de una ecuación lineal, no para funciones cualesquiera.",
"g": [],
"e": [
[
"$W(\\cos x,\\operatorname{sen}x)$",
"$\\cos^2x+\\operatorname{sen}^2x=1$"
],
[
"$W(e^x,xe^x)$",
"$e^{2x}$"
],
[
"$W(x,x^2)$",
"$2x^2-x^2=x^2$"
]
]
},
{
"n": "Reducción de orden",
"s": 0,
"b": "Si ya conoces una solución $y_1$ de $y''+P(x)y'+Q(x)y=0$, la segunda es\n$$y_2=y_1\\int\\frac{e^{-\\int P\\,dx}}{y_1^2}\\,dx$$\nViene de probar $y=u(x)\\,y_1$ y reducir a una ecuación de primer orden en $u'$.",
"ej": "$y_1=x$ resuelve $x^2y''-xy'+y=0$. Halla $y_2$ ($x>0$).",
"st": [
"Estándar: $P=-\\frac1x$, $e^{-\\int P}=x$.",
"$y_2=x\\int\\frac x{x^2}dx=x\\ln x$.",
"$y=c_1x+c_2x\\ln x$."
],
"ojo": "pon la ecuación en forma estándar antes de leer $P$.",
"g": [],
"e": [
[
"$y_1=e^{2x}$ en $y''-4y'+4y=0$",
"$y_2=xe^{2x}$"
],
[
"$y_1=e^x$ en $y''-y=0$",
"$e^x\\int e^{-2x}dx=-\\frac12e^{-x}$: sirve $e^{-x}$"
],
[
"$y_1=x^2$ en $x^2y''-3xy'+4y=0$",
"$y_2=x^2\\ln x$"
]
]
},
{
"n": "Coeficientes constantes (raíces reales, repetidas y complejas)",
"s": 0,
"b": "Para $ay''+by'+cy=0$ prueba $y=e^{mx}$ y queda la **ecuación característica** $am^2+bm+c=0$:\n| Raíces | Solución general |\n| Reales distintas $m_1,m_2$ | $c_1e^{m_1x}+c_2e^{m_2x}$ |\n| Repetida $m$ | $c_1e^{mx}+c_2xe^{mx}$ |\n| Complejas $\\alpha\\pm\\beta i$ | $e^{\\alpha x}(c_1\\cos\\beta x+c_2\\operatorname{sen}\\beta x)$ |\n\nEn orden superior es igual: cada raíz aporta su solución, y las repetidas llevan $x,x^2,\\ldots$",
"ej": "Resuelve $y''+2y'+5y=0$, $y(0)=1$, $y'(0)=1$.",
"st": [
"$m=-1\\pm2i$.",
"$y=e^{-x}(c_1\\cos2x+c_2\\operatorname{sen}2x)$, $c_1=1$.",
"$y'(0)=-c_1+2c_2=1$, $c_2=1$.",
"$y=e^{-x}(\\cos2x+\\operatorname{sen}2x)$."
],
"ojo": "el signo de $\\alpha$ y el valor de $\\beta$ sin la $i$. $\\beta$ va dentro del seno y el coseno.",
"g": [
{
"f": [
44,
45,
46
],
"w": [
-0.5,
8.0,
-1.3,
1.3
],
"c": "Raíces complejas con parte real negativa: oscila y se apaga"
}
],
"e": [
[
"$y''-y'-6y=0$",
"$m=3,-2$: $c_1e^{3x}+c_2e^{-2x}$"
],
[
"$y''+6y'+9y=0$",
"$m=-3$ doble: $e^{-3x}(c_1+c_2x)$"
],
[
"$y'''-y'=0$",
"$m=0,1,-1$: $c_1+c_2e^x+c_3e^{-x}$"
]
]
},
{
"n": "Coeficientes indeterminados",
"s": 0,
"b": "Para $ay''+by'+cy=g(x)$ cuando $g$ es polinomio, exponencial, seno/coseno o sus productos: propón $y_p$ con la **misma forma** y halla los coeficientes.\n| $g(x)$ | Propuesta |\n| polinomio de grado $n$ | polinomio **completo** de grado $n$ |\n| $e^{ax}$ | $Ae^{ax}$ |\n| $\\operatorname{sen}bx$ o $\\cos bx$ | $A\\cos bx+B\\operatorname{sen}bx$ |\n\n**Regla de modificación:** si algún término de la propuesta ya está en $y_h$, multiplica por $x$ (o $x^2$).",
"ej": "Resuelve $y''-3y'+2y=4e^{2x}$.",
"st": [
"$y_h=c_1e^x+c_2e^{2x}$.",
"$e^{2x}$ ya está: $y_p=Axe^{2x}$.",
"$y_p'=A(1+2x)e^{2x}$, $y_p''=A(4+4x)e^{2x}$.",
"Queda $A=4$: $y=c_1e^x+c_2e^{2x}+4xe^{2x}$."
],
"ojo": "halla **primero** $y_h$. Sin ella no sabes si hay que multiplicar por $x$. Y propón seno y coseno juntos.",
"g": [],
"e": [
[
"$y''+y=x^2$ (solo $y_p$)",
"$x^2-2$"
],
[
"$y''-y=3e^{2x}$ (solo $y_p$)",
"$4A-A=3$: $e^{2x}$"
],
[
"$y''+4y=\\cos2x$ (solo $y_p$)",
"Resonancia: $\\frac x4\\operatorname{sen}2x$"
]
]
},
{
"n": "Variación de parámetros",
"s": 0,
"b": "Sirve para **cualquier** $g(x)$, incluso $\\tan x$ o $\\frac{e^x}x$. Con la ecuación en forma estándar $y''+Py'+Qy=g$ y $y_1,y_2$ de la homogénea:\n$$y_p=-y_1\\int\\frac{y_2\\,g}{W}dx+y_2\\int\\frac{y_1\\,g}{W}dx$$",
"ej": "Resuelve $y''+y=\\sec x$.",
"st": [
"$y_1=\\cos x$, $y_2=\\operatorname{sen}x$, $W=1$.",
"$-\\cos x\\int\\tan x\\,dx=\\cos x\\ln|\\cos x|$.",
"$\\operatorname{sen}x\\int1\\,dx=x\\operatorname{sen}x$.",
"$y=c_1\\cos x+c_2\\operatorname{sen}x+\\cos x\\ln|\\cos x|+x\\operatorname{sen}x$."
],
"ojo": "si el coeficiente de $y''$ no es 1, divide todo antes de leer $g$.",
"g": [],
"e": [
[
"$y''-2y'+y=\\dfrac{e^x}x$ (solo $y_p$, $x>0$)",
"$W=e^{2x}$: $-xe^x+xe^x\\ln x$; basta $xe^x\\ln x$"
],
[
"¿Qué método usas para $y''+y=\\tan x$?",
"Variación: $\\tan x$ no sirve para indeterminados"
],
[
"$y''-y=e^x$ por variación (solo $y_p$)",
"$\\frac x2e^x$ (más un múltiplo de $e^x$ que se absorbe)"
]
]
},
{
"n": "Ecuación de Cauchy-Euler",
"s": 0,
"b": "$$ax^2y''+bxy'+cy=0\\qquad(x>0)$$\nLa potencia de $x$ iguala el orden de la derivada. Prueba $y=x^m$ y queda $am(m-1)+bm+c=0$:\n- Reales distintas: $c_1x^{m_1}+c_2x^{m_2}$.\n- Repetida: $x^m(c_1+c_2\\ln x)$.\n- Complejas: $x^\\alpha[c_1\\cos(\\beta\\ln x)+c_2\\operatorname{sen}(\\beta\\ln x)]$.",
"ej": "Resuelve $x^2y''-2xy'-4y=0$.",
"st": [
"$m(m-1)-2m-4=m^2-3m-4=0$.",
"$m=4,-1$.",
"$y=c_1x^4+c_2x^{-1}$."
],
"ojo": "la auxiliar es $am^2+(b-a)m+c$, no $am^2+bm+c$.",
"g": [],
"e": [
[
"$x^2y''+xy'-9y=0$",
"$m^2=9$: $c_1x^3+c_2x^{-3}$"
],
[
"$x^2y''-3xy'+4y=0$",
"$(m-2)^2=0$: $x^2(c_1+c_2\\ln x)$"
],
[
"$x^2y''+xy'+4y=0$",
"$m=\\pm2i$: $c_1\\cos(2\\ln x)+c_2\\operatorname{sen}(2\\ln x)$"
]
]
},
{
"n": "Aplicaciones: resortes y circuitos RLC",
"s": 0,
"b": "**Resorte:** $mx''+\\beta x'+kx=f(t)$ (masa, fricción, rigidez, fuerza externa).\n**Circuito en serie:** $Lq''+Rq'+\\frac1Cq=E(t)$, con $i=q'$. Es la misma ecuación con otros nombres.\nSin fuerza externa y con fricción:\n- $\\beta^2>4mk$: **sobreamortiguado**, vuelve sin oscilar.\n- $\\beta^2=4mk$: **crítico**, el regreso más rápido sin oscilar.\n- $\\beta^2<4mk$: **subamortiguado**, oscila y se apaga.\n\nSin fricción, frecuencia natural $\\omega=\\sqrt{\\frac km}$. **Resonancia:** si la fuerza oscila con esa misma $\\omega$, la amplitud crece sin límite.",
"ej": "$m=1$ kg, $k=9$ N/m, sin fricción, se suelta desde $x(0)=2$ m. Halla $x(t)$.",
"st": [
"$x''+9x=0$: $x=c_1\\cos3t+c_2\\operatorname{sen}3t$.",
"$x(0)=2$, $x'(0)=0$: $c_1=2$, $c_2=0$.",
"$x=2\\cos3t$, período $\\frac{2\\pi}3$ s."
],
"ojo": "\"se suelta\" significa velocidad inicial 0. \"Se lanza\" no.",
"g": [],
"e": [
[
"Clasifica $x''+4x'+3x=0$",
"$16>12$: sobreamortiguado"
],
[
"¿Qué $\\beta$ da amortiguamiento crítico con $m=1$, $k=16$?",
"$\\beta^2=64$: $\\beta=8$"
],
[
"$L=1$ H, $R=2$ Ω, $C=\\frac15$ F, $E=0$. ¿Cómo se comporta la carga?",
"$m=-1\\pm2i$: oscila y se apaga"
]
],
"fig": "resorte"
},
{
"n": "Transformada de Laplace",
"s": 0,
"b": "$$\\mathcal L\\{f(t)\\}=F(s)=\\int_0^\\infty e^{-st}f(t)\\,dt$$\nConvierte derivadas en multiplicaciones: el cálculo se vuelve álgebra. Es lineal.\n| $f(t)$ | $F(s)$ | $f(t)$ | $F(s)$ |\n| $1$ | $\\frac1s$ | $\\operatorname{sen}bt$ | $\\frac b{s^2+b^2}$ |\n| $t^n$ | $\\frac{n!}{s^{n+1}}$ | $\\cos bt$ | $\\frac s{s^2+b^2}$ |\n| $e^{at}$ | $\\frac1{s-a}$ | $te^{at}$ | $\\frac1{(s-a)^2}$ |",
"ej": "$\\mathcal L\\{3t^2-2e^{-t}+\\cos4t\\}$.",
"st": [
"$3\\cdot\\frac2{s^3}-\\frac2{s+1}+\\frac s{s^2+16}$.",
"$\\frac6{s^3}-\\frac2{s+1}+\\frac s{s^2+16}$."
],
"ojo": "la transformada de un producto **no** es el producto de las transformadas.",
"g": [],
"e": [
[
"$\\mathcal L\\{5+\\operatorname{sen}2t\\}$",
"$\\frac5s+\\frac2{s^2+4}$"
],
[
"$\\mathcal L\\{(t+1)^2\\}$",
"$\\frac2{s^3}+\\frac2{s^2}+\\frac1s$"
],
[
"$\\mathcal L\\{\\operatorname{sen}^2t\\}$",
"$\\frac12\\left(\\frac1s-\\frac s{s^2+4}\\right)$"
]
]
},
{
"n": "Transformada inversa de Laplace",
"s": 0,
"b": "Es leer la tabla al revés. El trabajo real es **álgebra**: acomodar $F(s)$ hasta que cada pieza esté en la tabla.\n- Denominador que se factoriza: fracciones parciales.\n- Cuadrático irreducible: completa el cuadrado.\n- Ajusta constantes: $\\frac1{s^2+9}=\\frac13\\cdot\\frac3{s^2+9}$.",
"ej": "Halla $\\mathcal L^{-1}\\left\\{\\dfrac{s+5}{s^2+2s-3}\\right\\}$.",
"st": [
"$\\frac{s+5}{(s-1)(s+3)}=\\frac{A}{s-1}+\\frac B{s+3}$.",
"$s=1$: $A=\\frac64=\\frac32$. $s=-3$: $B=\\frac2{-4}=-\\frac12$.",
"$\\frac32e^t-\\frac12e^{-3t}$."
],
"ojo": "$\\frac1{s^3}$ da $\\frac{t^2}2$, no $t^2$. Falta el factorial.",
"g": [],
"e": [
[
"$\\mathcal L^{-1}\\left\\{\\frac4{s^2}-\\frac3{s+2}\\right\\}$",
"$4t-3e^{-2t}$"
],
[
"$\\mathcal L^{-1}\\left\\{\\frac{2s+6}{s^2+4}\\right\\}$",
"$2\\cos2t+3\\operatorname{sen}2t$"
],
[
"$\\mathcal L^{-1}\\left\\{\\frac1{s(s+1)}\\right\\}$",
"$1-e^{-t}$"
]
]
},
{
"n": "Laplace: escalón, traslaciones y convolución",
"s": 0,
"b": "- **Traslación en $s$:** $\\mathcal L\\{e^{at}f(t)\\}=F(s-a)$.\n- **Traslación en $t$:** $\\mathcal L\\{f(t-a)\\,u(t-a)\\}=e^{-as}F(s)$.\n- **Por $t$:** $\\mathcal L\\{t\\,f(t)\\}=-F'(s)$.\n- **Impulso (Dirac):** $\\mathcal L\\{\\delta(t-a)\\}=e^{-as}$.\n- **Convolución:** $(f*g)(t)=\\int_0^tf(\\tau)g(t-\\tau)\\,d\\tau$ y $\\mathcal L\\{f*g\\}=F(s)\\,G(s)$.",
"ej": "Halla $\\mathcal L^{-1}\\left\\{\\dfrac{s+3}{s^2+2s+5}\\right\\}$.",
"st": [
"$s^2+2s+5=(s+1)^2+4$.",
"$\\frac{(s+1)+2}{(s+1)^2+4}$.",
"$e^{-t}(\\cos2t+\\operatorname{sen}2t)$."
],
"ojo": "para $\\mathcal L\\{t\\,u(t-2)\\}$ escribe $t=(t-2)+2$. La función debe estar corrida igual que el escalón.",
"g": [],
"e": [
[
"$\\mathcal L\\{e^{3t}\\operatorname{sen}2t\\}$",
"$\\frac2{(s-3)^2+4}$"
],
[
"$\\mathcal L\\{t\\,u(t-2)\\}$",
"$e^{-2s}\\left(\\frac1{s^2}+\\frac2s\\right)$"
],
[
"$\\mathcal L^{-1}\\left\\{\\frac{e^{-3s}}{s^2}\\right\\}$",
"$(t-3)\\,u(t-3)$"
]
]
},
{
"n": "Solución de EDO con Laplace",
"s": 0,
"b": "$$\\mathcal L\\{y'\\}=sY-y(0)\\qquad \\mathcal L\\{y''\\}=s^2Y-s\\,y(0)-y'(0)$$\n1. Transforma toda la ecuación.\n2. Reemplaza las condiciones iniciales y **despeja $Y(s)$**.\n3. Fracciones parciales y transformada inversa.\n\nBrilla cuando la entrada es a trozos o un impulso, y las condiciones entran solas desde el comienzo.",
"ej": "Resuelve $y''+3y'+2y=0$, $y(0)=1$, $y'(0)=0$.",
"st": [
"$s^2Y-s+3(sY-1)+2Y=0$.",
"$Y=\\frac{s+3}{(s+1)(s+2)}=\\frac2{s+1}-\\frac1{s+2}$.",
"$y=2e^{-t}-e^{-2t}$."
],
"ojo": "no olvides el $3\\cdot y(0)$ que aparece al transformar $3y'$.",
"g": [],
"e": [
[
"$y'+2y=4$, $y(0)=0$",
"$Y=\\frac4{s(s+2)}$: $y=2-2e^{-2t}$"
],
[
"$y''+y=t$, $y(0)=0$, $y'(0)=0$",
"$Y=\\frac1{s^2(s^2+1)}$: $y=t-\\operatorname{sen}t$"
],
[
"$y'+y=u(t-1)$, $y(0)=0$",
"$\\left(1-e^{-(t-1)}\\right)u(t-1)$"
]
]
},
{
"n": "Sistemas de ecuaciones diferenciales",
"s": 0,
"b": "Un sistema lineal se escribe $\\vec X'=A\\vec X$. Busca los valores y vectores propios de $A$:\n- Reales distintos: $\\vec X=c_1\\vec v_1e^{\\lambda_1t}+c_2\\vec v_2e^{\\lambda_2t}$.\n- Complejos $\\alpha\\pm\\beta i$: toma la parte real y la imaginaria de $\\vec v\\,e^{(\\alpha+\\beta i)t}$.\n- Repetido con un solo vector: $\\vec v e^{\\lambda t}$ y $(\\vec v t+\\vec w)e^{\\lambda t}$, con $(A-\\lambda I)\\vec w=\\vec v$.\n\n**Estabilidad del origen:** ambas partes reales negativas, estable; alguna positiva, inestable; signos opuestos, silla.\nToda ecuación de orden 2 se vuelve sistema con $x_1=y$, $x_2=y'$.",
"ej": "Resuelve $\\vec X'=\\begin{pmatrix}4&1\\\\2&3\\end{pmatrix}\\vec X$.",
"st": [
"$\\lambda=5$ con $(1,1)$; $\\lambda=2$ con $(1,-2)$.",
"$\\vec X=c_1\\begin{pmatrix}1\\\\1\\end{pmatrix}e^{5t}+c_2\\begin{pmatrix}1\\\\-2\\end{pmatrix}e^{2t}$.",
"Ambos positivos: el origen es inestable."
],
"ojo": "$e^{\\lambda t}$ multiplica al vector completo, no a una sola componente.",
"g": [],
"e": [
[
"Resuelve $x'=y$, $y'=x$",
"$\\lambda=\\pm1$: $x=c_1e^t+c_2e^{-t}$, $y=c_1e^t-c_2e^{-t}$"
],
[
"Convierte $y''+3y'+2y=0$ en sistema",
"$x_1'=x_2$, $x_2'=-2x_1-3x_2$"
],
[
"Clasifica el origen si $\\lambda=-1\\pm2i$",
"Espiral estable"
]
]
},
{
"n": "Soluciones por series de potencias",
"s": 0,
"b": "Cuando los coeficientes no son constantes y nada más sirve. En un **punto ordinario** ($P$ y $Q$ de la forma estándar analíticas ahí) propón\n$$y=\\sum_{n=0}^\\infty a_nx^n$$\n1. Deriva y reemplaza.\n2. Corre los índices para que todas las sumas tengan $x^n$.\n3. Iguala a cero cada coeficiente: sale la **relación de recurrencia**.\n4. $a_0$ y $a_1$ quedan libres: son las dos constantes.\n\nEn un **punto singular regular** se usa Frobenius: $y=\\sum a_nx^{n+r}$.",
"ej": "Resuelve $y''-xy=0$ (Airy) hasta $x^4$.",
"st": [
"$\\sum(n+2)(n+1)a_{n+2}x^n-\\sum_{n\\ge1}a_{n-1}x^n=0$.",
"$n=0$: $a_2=0$. $n\\ge1$: $a_{n+2}=\\frac{a_{n-1}}{(n+2)(n+1)}$.",
"$a_3=\\frac{a_0}6$, $a_4=\\frac{a_1}{12}$.",
"$y=a_0\\left(1+\\frac{x^3}6+\\cdots\\right)+a_1\\left(x+\\frac{x^4}{12}+\\cdots\\right)$."
],
"ojo": "si las sumas empiezan en índices distintos, saca aparte los primeros términos.",
"g": [],
"e": [
[
"Recurrencia de $y'=y$ y la función que resulta",
"$a_{n+1}=\\frac{a_n}{n+1}$: $y=a_0e^x$"
],
[
"Recurrencia de $y''+y=0$",
"$a_{n+2}=-\\frac{a_n}{(n+2)(n+1)}$: coseno y seno"
],
[
"¿Es $x=0$ ordinario en $x^2y''+xy'+y=0$?",
"No: $P=\\frac1x$, $Q=\\frac1{x^2}$. Es singular regular"
]
]
}
]
}
];