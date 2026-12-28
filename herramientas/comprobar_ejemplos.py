"""Comprueba con SymPy los ejemplos resueltos que tienen cálculo."""
from pathlib import Path
from sympy import *
exec((Path(__file__).parent/'construir.py').read_text(encoding='utf-8').split('FN=[]')[0])
k,u=symbols('k u',positive=True)
C={
'pol':eq((2*x-3)*(x**2+4*x-1),2*x**3+5*x**2-14*x+3),'div':eq(2*x**3-3*x**2+4,(x-2)*(2*x**2+x+2)+8),
'fact':eq(6*x**2+x-2,(3*x+2)*(2*x-1)),'agr':eq(2*x**3-6*x**2+5*x-15,(x-3)*(2*x**2+5)),'cub':eq(8*x**3-27,(2*x-3)*(4*x**2+6*x+9)),
'frac':eq((1/x-R(1,2))/(x-2),-1/(2*x)),'rac':eq(4/(sqrt(5)-1),sqrt(5)+1),'lin':R(12,2)-R(15,3)==1,'cuad':eq(2*(1+sqrt(10)/2)**2-4*(1+sqrt(10)/2)-3,0),
'comp':eq(2*x**2+12*x+5,2*(x+3)**2-13),'parc':eq((5*x-1)/((x-2)*(x+1)),3/(x-2)+2/(x+1)),'cplx':eq((3+2*I)/(1-I),R(1,2)+R(5,2)*I),'suma':sum(2*q+1 for q in range(1,21))==440,
'newt':eq((x+2)**4,x**4+8*x**3+24*x**2+32*x+16),'circ':eq((x-3)**2+(y+2)**2-16,x**2+y**2-6*x+4*y-3),
'bact':near(200*4**(5/3),2016,1),'inv':eq((2*(3*x+1)/(x-2)+1)/((3*x+1)/(x-2)-3),x),
'raiz':limit((sqrt(x+9)-3)/x,x,0)==R(1,6),'coc':eq(diff((x**2+1)/(x-3),x),(x**2-6*x-1)/(x-3)**2),'cad':eq(diff((3*x**2-1)**5,x),30*x*(3*x**2-1)**4),
'xe':eq(diff(x*exp(-2*x),x),exp(-2*x)*(1-2*x)),'traz':eq(diff(x**2/(x**2-1),x),-2*x/(x**2-1)**2),
'int1':anti((x**3-2*sqrt(x)+4)/x,x**3/3-4*sqrt(x)+4*log(x)),'partes':anti(x*exp(2*x),x*exp(2*x)/2-exp(2*x)/4),'sen3':anti(sin(x)**3,-cos(x)+cos(x)**3/3),
'st':near(diff(-sqrt(4-x**2)/(4*x),x).subs(x,.7),1/(.49*sqrt(4-.49))),'fp':anti(1/(x**2-1),(log(x-1)-log(x+1))/2),'cc':anti(1/(x**2+4*x+13),atan((x+2)/3)/3),
'area':integrate(2*x-x**2,(x,0,2))==R(4,3),'capas':integrate(x**3,(x,0,2))==4,'arco':integrate(sqrt(1+x),(x,0,3))==R(14,3),'card':eq(integrate((1+cos(x))**2,(x,0,2*pi))/2,3*pi/2),'real':near(integrate(exp(-x**2),(x,0,1)),.747,.001),
'cruz':Matrix([1,2,2]).cross(Matrix([2,0,1]))==Matrix([2,3,-4]),'ang':near(acos(4/(3*sqrt(5)))*180/pi,53.4,.05),'det':Matrix([[2,0,1],[1,3,2],[0,1,4]]).det()==21,'det0':Matrix([[1,2,3],[0,1,1],[1,0,1]]).det()==0,
'eig':Matrix([[4,1],[2,3]])*Matrix([1,-2])==2*Matrix([1,-2]) and Matrix([[4,1],[2,3]])*Matrix([1,1])==5*Matrix([1,1]),
'plano':Matrix([-1,2,0]).cross(Matrix([-1,0,3]))==Matrix([6,3,2]),'dob':integrate(x*y,(y,0,x),(x,0,1))==R(1,8),'pol8':integrate((4-x**2)*x,(x,0,2))==4,
'sep':ode(3*exp(x**2/2),lambda Y:diff(Y,x)-x*Y),'hom':ode(x*log(x)+a*x,lambda Y:diff(Y,x)-(x+Y)/x),
'fi':eq(diff(x**3*y+x**2*y**2/2,x),x*(3*x*y+y**2)) and eq(diff(x**3*y+x**2*y**2/2,y),x*(x**2+x*y)),'lin1':ode(x**3/5+a/x**2,lambda Y:x*diff(Y,x)+2*Y-x**3),
'bern':ode(1/(x*(a-log(x))),lambda Y:diff(Y,x)+Y/x-Y**2),'tanque':ode(200*(1-exp(-x/20)),lambda Y:diff(Y,x)-10+Y/20),'logis':ode(b/(1+a*exp(-k*x)),lambda Y:diff(Y,x)-k*Y*(1-Y/b)),
'red':ode(x*log(x),lambda Y:x**2*diff(Y,x,2)-x*diff(Y,x)+Y),'cc2':ode(exp(-x)*(cos(2*x)+sin(2*x)),lambda Y:diff(Y,x,2)+2*diff(Y,x)+5*Y),
'ind':ode(4*x*exp(2*x),lambda Y:diff(Y,x,2)-3*diff(Y,x)+2*Y-4*exp(2*x)),'var':ode(cos(x)*log(cos(x))+x*sin(x),lambda Y:diff(Y,x,2)+Y-sec(x)),
'ce':ode(a*x**4+b/x,lambda Y:x**2*diff(Y,x,2)-2*x*diff(Y,x)-4*Y),'lap1':lap(3*t**2-2*exp(-t)+cos(4*t),6/s**3-2/(s+1)+s/(s**2+16)),
'li':lap(R(3,2)*exp(t)-exp(-3*t)/2,(s+5)/(s**2+2*s-3)),'tr':lap(exp(-t)*(cos(2*t)+sin(2*t)),(s+3)/(s**2+2*s+5)),
'edo':ode(2*exp(-t)-exp(-2*t),lambda Y:diff(Y,t,2)+3*diff(Y,t)+2*Y),'tri':all(simplify(2*sin(v)**2-sin(v)-1)==0 for v in[pi/2,7*pi/6,11*pi/6]),'i8':expand((1+I)**8)==16}
print(len(C),[q for q,v in C.items() if v is not True and v!=True])
