"""Lee contenido/*.txt, comprueba las respuestas con SymPy y genera docs/curso.js y docs/graficas.js."""
import json, sys
from pathlib import Path
RAIZ=Path(__file__).resolve().parent.parent
from sympy import *
import re
x=symbols('x',positive=True); y,z,a,b=symbols('y z a b',positive=True); t,s=symbols('t s',positive=True); n=symbols('n',positive=True); h=symbols('h')
R=Rational
def eq(p,q): return simplify(sympify(p)-sympify(q))==0 or simplify((sympify(p)-sympify(q)).rewrite(exp))==0
def near(p,q,e=1e-9): return abs(N(p)-N(q))<=e
def anti(f,F): return simplify(diff(F,x)-f)==0
def ode(Y,L): return simplify(L(Y))==0
odet=ode
def lap(f,F): return simplify(laplace_transform(f,t,s,noconds=True)-F)==0
FN=[]
def graf(q):
    q,*d=q.split('@')
    js=re.sub(r'\b(sin|cos|exp|log|abs|atan|sinh|cosh)\(',r'Math.\1(',q.strip())
    FN.append(f"{{f:x=>{js},d:{'['+d[0].strip()+']' if d else 'null'}}}"); return len(FN)-1
mods=[];bad=0;chk=0;tot=0
def dec(u):
    # coma decimal: dentro de $...$ con llaves, fuera simple
    parts=re.split(r'(\$\$.*?\$\$|\$[^$]*\$)',u)
    return ''.join(re.sub(r'(?<=\d)\.(?=\d|\\overline)','{,}' if p.startswith('$') else ',',p) for p in parts)
for i in range(1,10):
    T=(RAIZ/'contenido'/f'm{i}.txt').read_text(encoding='utf-8')
    head,*tops=re.split(r'\n(?=## )',T.strip())
    name,intro=head[2:].split(' | ',1)
    M=dict(n=name,intro=intro,t=[])
    for tp in tops:
        L=tp.split('\n'); ti=L[0][3:]
        o=dict(n=ti.replace('★ ',''),s=int('★' in ti),b=[],ej='',st=[],ojo='',g=[],e=[])
        ex=False
        for l in L[1:]:
            if l.startswith('EJ: '): o['ej']=dec(l[4:]);ex=True
            elif l.startswith('> '): o['st'].append(dec(l[2:]))
            elif l.startswith('OJO: '): o['ojo']=dec(l[5:])
            elif l.startswith('G: '):
                f,w,c=l[3:].split(' | '); o['g'].append(dict(f=[graf(q) for q in f.split(';')],w=[float(q) for q in w.split(',')],c=dec(c)))
            elif l.startswith('F: '): o['fig']=l[3:].strip()
            elif l.startswith('E: '):
                p=l[3:].split(' || '); tot+=1
                if len(p)<2: print('SIN RESPUESTA',i,ti,l); continue
                o['e'].append([dec(p[0]),dec(p[1])])
                if len(p)>2:
                    chk+=1
                    try: ok=bool(eval(p[2]))
                    except Exception as e: ok=repr(e)
                    if ok is not True: bad+=1; print('REVISAR',i,ti,'|',p[0],'|',p[1],'|',p[2],'|',ok)
            else:
                if ex and l.strip(): print('LINEA SUELTA',i,ti,l)
                o['b'].append(dec(l))
        o['b']='\n'.join(o['b']).strip()
        if len(o['e'])!=3 or not o['ej'] or not o['st'] or not o['ojo']: print('INCOMPLETO',i,ti)
        for k in [o['b'],o['ej'],o['ojo'],*o['st'],*sum(o['e'],[])]:
            if k.count('$')%2: print('DOLAR',i,ti,k)
        M['t'].append(o)
    print(i,name,len(M['t'])); mods.append(M)
print('temas',sum(len(m['t']) for m in mods),'ejercicios',tot,'comprobados',chk,'malos',bad)
(RAIZ/'docs'/'curso.js').write_text('window.CURSO='+json.dumps(mods,ensure_ascii=False,indent=0)+';',encoding='utf-8')
(RAIZ/'docs'/'graficas.js').write_text('window.GRAF=[\n'+',\n'.join(FN)+'\n];',encoding='utf-8')
sys.exit(1 if bad else 0)
