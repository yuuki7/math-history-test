# Cayley, A Memoir on the Theory of Matrices (English)

- Language: English (original language).
- Date: 1858, Philosophical Transactions of the Royal Society of London 148, 17-37.
- Source: Internet Archive scan OCR of The Collected Mathematical Papers of Arthur Cayley, vol. 2, https://archive.org/details/collmathpapers02caylrich
- License: public domain. This is OCR text from the scan and contains recognition errors, especially in formulas and symbols; it is included as a working copy until a corrected transcription is available.

152. 

A  MEMOIR   ON   THE  THEORY  OF   MATRICES. 

[From   the  Philosophical    Transactions   of  the  Royal  Society  of  London,  vol.  CXLVIII.  for 
the  year,  1858,  pp.  17 — 37.     Received  December  10,  1857, — Read  January  14,  1858.] 

THE  term  matrix  might  be  used  in  a  more  general  sense,  but  in  the  present- 
memoir  I  consider  only  square  and  rectangular  matrices,  and  the  term  matrix  used 
without  qualification  is  to  be  understood  as  meaning  a  square  matrix ;  in  this  restricted 
sense,  a  set  of  quantities  arranged  in  the  form  of  a  square,  e.g. 

(  a  ,  b  ,  c 
a',  b',  c' 
a",  b",  c" 

) 

is  said  to  be  a  matrix.  The  notion  of  such  a  matrix  arises  naturally  from  an 
abbreviated  notation  for  a  set  of  linear  equations,  viz.  the  equations 

X  =  ax   +  by   +  cz  , 

Z  =  a"x+V'y  +  c"z, 
may  be  more  simply  represented  by 

(X,  Y,  Z)  =  (  a  ,     b  ,     c    $#,  y,  z), 
a' ,     b' ,     c' 
a",    6",     c' 

and  the  consideration  of  such  a  system  of  equations  leads  to  most  of  the  fundamental 
notions  in  the  theory  of  matrices.  It  will  be  seen  that  matrices  (attending  only  to 
those  of  the  same  order)  comport  themselves  as  single  quantities;  they  may  be  added, 

60—2 

47(5 

A    MEMOIR  ON    THE   THEORY    OF   MATRICES. 

multiplied  or  compounded  together,  &c. :  the  law  of  the  addition  of  matrices  is  pre 
cisely  similar  to  that  for  the  addition  of  ordinary  algebraical  quantities ;  as  regards 
their  multiplication  (or  composition),  there  is  the  peculiarity  that  matrices  are  not  in 
general  convertible ;  it  is  nevertheless  possible  to  form  the  powers  (positive  or  negative, 
integral  or  fractional)  of  a  matrix,  and  thence  to  arrive  at  the  notion  of  a  rational 
and  integral  function,  or  generally  of  any  algebraical  function,  of  a  matrix.  I  obtain 
the  remarkable  theorem  that  any  matrix  whatever  satisfies  an  algebraical  equation  of 
its  own  order,  the  coefficient  of  the  highest  power  being  unity,  and  those  of  the 
other  powers  functions  of  the  terms  of  the  matrix,  the  last  coefficient  being  in  fact 
the  determinant;  the  rule  for  the  formation  of  this  equation  may  be  stated  in  the 
following  condensed  form,  which  will  be  intelligible  after  a  perusal  of  the  memoir, 
viz.  the  determinant,  formed  out  of  the  matrix  diminished  by  the  matrix  considered 
as  a  single  quantity  involving  the  matrix  unity,  will  be  equal  to  zero.  The  theorem 
shows  that  every  rational  and  integral  function  (or  indeed  every  rational  function)  of 
a  matrix  may  be  considered  as  a  rational  and  integral  function,  the  degree  of  which 
is  at  most  equal  to  that  of  the  matrix,  less  unity;  it  even  shows  that  in  a  sense, 
the  same  is  true  with  respect  to  any  algebraical  function  whatever  of  a  matrix.  One 
of  the  applications  of  the  theorem  is  the  rinding  of  the  general  expression  of  the 
matrices  which  are  convertible  with  a  given  matrix.  The  theory  of  rectangular 
matrices  appears  much  less  important  than  that  of  square  matrices,  and  I  have  not 
entered  into  it  further  than  by  showing  how  some  of  the  notions  applicable  to  these 
may  be  extended  to  rectangular  matrices. 

1.  For  conciseness,  the  matrices  written  down  at  full  length  will  in  general  be 
of  the  order  3,  but  it  is  to  be  understood  that  the  definitions,  reasonings,  and  con 
clusions  apply  to  matrices  of  any  degree  whatever.  And  when  two  or  more  matrices 
are  spoken  of  in  connexion  with  each  other,  it  is  always  implied  (unless  the  contrary 
is  expressed)  that  the  matrices  are  of  the  same  order. 

2.     The  notation 

(  a  ,     b  ,     c    Jt®,  y,  z) 
a',     b',     c 

x",     b",  c"  \ 
represents  the  set  of  linear  functions 

((a,  b,  cfa,  y,  z\    (a',  b',  c'fa,  y,  z\    (a",  b",  c"fa,  y,  z)}, 
so  that  calling  these  (X,  F,  Z),  we  have 

(X,   Y,'Z)  =  (  a  ,  b  ,     c    fa,  y,  z) 

a',  b',     c' 

a",  b",     c" 

and,  as   remarked   above,  this   formula   leads  to    most  of  the  fundamental   notions  in  the 
theory. 

152] 

A    MEMOIR    ON   THE    THEORY    OF    MATRICES. 

3.     The  quantities  {X,   Y,  Z)  will  be  identically  zero,  if  all  the  terms  of  the  matrix 
are  zero,  and  we  may  say  that 

(0,     0,     0  ) 

is  the  matrix  zero. 

0,     0,     0 
0,     0,     0 

Again,  (X,   Y,  Z}  will  be  identically  equal  to  (x,  y,  z),  if  the  matrix  is 

(1,     0,     0  ) 

0,     1,     0 

0,     0,     1 

and  this  is  said  to  be  the  matrix  unity.  We  may  of  course,  when  for  distinctness  it 
is  required,  say,  the  matrix  zero,  or  (as  the  case  may  be)  the  matrix  unity  of  such  an 
order.  The  matrix  zero  may  for  the  most  part  be  represented  simply  by  0,  and  the 
matrix  unity  by  1. 

4.     The  equations 

(X,   Y,  Z)  =  (  a  ,  b  ,  c 

a,  b,  c' 

a",  b",  c" 

*,  y,  z\   X',   Y',  Z')  =  (  a  , 

7    $,*,  y,  z) 

give 

Y+Y, 

=  (  a   +a  ,     b    +  ft  ,     c+7    $#.  y,  z} 

and  this  leads  to 

(  a    +  a  ,     b    + 

c+7 

a'  +  a.'  ,   •  b'  +  ft' ,     c'  +  j' 
a"  +  a",     b"+/3",     c"+y 

a'  +  a'  ,     b'  4 

-ft',     c 
-  ft",     c 

;+* 

)  =  (  a  ,     b  , 

c     )  +  (  a.  , 

a',     V, 

c' 

«', 

a",     b", 

c" 

a", 

7     ) 

y 

as   a  rule    for   the  addition   of  matrices ;   that   for   their   subtraction   is   of  course   similar 
to  it. 

5.  A   matrix   is    not    altered    by   the   addition    or    subtraction   of    the   matrix   zero, 
that  is,  we  have  M  ±  0  =  M. '. 

The  equation  L  =  M,  which  expresses  that  the  matrices  L,  M  are  equal,  may  also 
be  written  in  the  form  L  —  M=0,  i.e.  the  difference  of  two  equal  matrices  is  the 
matrix  zero. 

6.  The  equation   L  =  —  M ,  written   in   the   form   L  +  M  =  0,  expresses  that  the  sum 
of  the  matrices  L,  M  is  equal  to  the  matrix  zero,  the  matrices  so  related  are  said  to  be 
opposite  to  each  other ;   in  other  words,  a  matrix  the  terms  of  which  are  equal  but  oppo 
site  in  sign  to  the  terms  of  a  given  matrix,  is  said  to  be  opposite  to  the  given  matrix. 

A    MEMOIR    ON   THE    THEORY    OF    MATRICES. 

[152 

7.  It   is   clear   that    we    have   L  +  M  =  M  +  L,  that   is,  the   operation   of  addition  is 
commutative,    and    moreover   that    (L  +  J\f)  +  N=  L  +  (M  +  N)  =  L  +  M  +  N,   that    is,   the 
operation  of  addition  is  also  associative. 

8.  The  equation 

written  under  the  forms 

gives 

X,  Y,  Z)  =  (  a  ,     b  ,     c 

7)mx,  my,  mz) 

.X.                       J  '               / 

a',     b',     c' 

a",     b",     c" 

a  ,     b  ,     c     ~§x,  y,  z}=  (  ma  ,     mb  ,     me 

a',     b!  ,     c 

ma'  ,     mb'  ,     me' 

a",     b",     c" 

ma",     mb",     me" 

i  (  a  ,     b  ,     c     )  =  (  ma  ,     mb  ,     me     ) 

a',     b'  ,     c'             ma',     mb'  ,     me' 

a",     b",     c"             ma",     mb",     me" 

,  y,  z} 

as  the  rule  for  the  multiplication  of  a  matrix  by  a  single  quantity.  The  multiplier  m 
may  be  written  either  before  or  after  the  matrix,  and  the  operation  is  therefore  com 
mutative.  We  have  it  is  clear  m  (L  +  M)  =  mL  +  mM,  or  the  operation  is  distributive. 

9.  The    matrices    L    and    mL    may    be    said    to    be    similar    to    each    other;    in 
particular,  if  m  =  l,  they  are  equal,  and  if  m  =  —  1,  they  are  opposite. 

10.  We  have,  in  particular, 

m(l,     0,     0  )  =  (  m,     0,     0  ), 

0,     1,     0 

0,     0,     1 

0,    m,     0 
0,     0,     m 

or  replacing  the  matrix  on  the  left-hand  side  by  unity,  we  may  write 

m  =  (  m,     0,     0  ) ; 
0,    m,     0 
0,     0,     m 

the  matrix   on   the   right-hand    side  is   said   to   be    the   single   quantity  m   considered   as 
involving  the  matrix  unity. 

11.     The  equations 

(X,   Y,  Z}  =  (  a  ,  b  ,  c     $ar,  y,  z\     (x,  y,  z)  =  ( 

a',  b',  c' 

a",  b",  c" 

ft,     y     $£,  17,   g), 

*',     ff,     7 

a",     /3",     7" 

152] 
give 

A    MEMOIR   OX    THE   THEORY    OF   MATRICES.  479 

a  , 

o  , 

c     Q   a  , 

P  i 

7 

a', 

V  , 

c' 

«'  , 

0', 

7' 

a", 

b", 

c" 

«", 

P", 

7" 

A't    B',    C' 

A",    B",     C" 
and  thence,  substituting  for  the. matrix 

(  A  ,    B  ,     C    ) 
A,    B',    C' 

A",    B",     C" 
its  value,  we  obtain 

((a  ,b  ,c  $«,«',«"),    (a  ,b  ,c  $&  £',  /3"),    (a  ,  6  ,  c  $7,  7',  7")  )  =  (  «  ,  b  ,  c  $  a  ,  /3  ,  7  ) 

a' ,  b' ,  c' 
a",  b",  c" 

(a' ,  b' ,  c'  ]£a,  a',  a"),    («' ,  b' ,  c'  }£/3,  /3',  /3"),    (a' ,  b' ,  c'  £7,  7',  7") 

(a",  6",  c"$a,  a',  a"),    (a",  6",  c"$&  £',  /3"),    (a",  6",  c"£7,  7',  7")  a",  &",  c"     a", 

as  the  rule  for  the  multiplication  or  composition  of  two  matrices.  It  is  to  be 
observed,  that  the  operation  is  not  a  commutative  one ;  the  component  matrices  may 
be  distinguished  as  the  first  or  further  component  matrix,  and  the  second  or  nearer 
component  matrix,  and  the  rule  of  composition  is  as  follows,  viz.  any  line  of  the  com 
pound  matrix  is  obtained  by  combining  the  corresponding  line  of  the  first  or  further 
component  matrix  successively  with  the  several  columns  of  the  second  or  nearer  com 
pound  matrix. 

[We  may  conveniently  write 

(a,  a',  a"),     (&  P,  £"),     (%  •/,  7") 

(a  ,     b  ,     c  ) 
(a  ,     b' ,     c  ) 
(a",     b",     c") 
to   denote    the    left-hand   side   of  the    last   preceding   equation.] 

12.  A   matrix   compounded,  either   as   first   or   second   component   matrix,   with    the 
matrix   zero,    gives   the   matrix   zero.     The    case    where   any   of   the    terms   of    the   given 
matrix  are  infinite  is  of  course  excluded. 

13.  A   matrix  is  not  altered  by  its  composition,  either   as  first  or  second  component 
matrix,  with  the  matrix   unity.     It   is   compounded   either   as   first   or   second   component 
matrix,    with    the    single    quantity    m    considered    as    involving    the     matrix     unity,    by 
multiplication   of  all    its    terms   by  the    quantity  m:    this    is  in  fact  the  before-mentioned 
rule    for   the   multiplication   of  a   matrix  by  a   single   quantity,  which   rule   is   thus   seen 
to  be  a  particular  case  of  that  for  the  multiplication  of  two  matrices. 

14.  We    may    in    like    manner    multiply    or    compound    together    three    or    more 
matrices :    the    order  of  arrangement  of  the   factors   is   of  course   material,  and   we   may 

480 

A    MEMOIR   ON    THE    THEORY    OF   MATRICES. 

[152 

o 

distinguish  them  as  the  first  or  furthest,  second,  third,  &c.,  and  last  or  nearest 
component  matrices :  any  two  consecutive  factors  may  be  compounded  together  and 
replaced  by  a  single  matrix,  and  so  on  until  all  the  matrices  are  compounded  together, 
the  result  being  independent  of  the  particular  mode  in  which  the  composition  is 
effected;  that  is,  we  have  L. MN=LM,  N=  LMN,  LM .NP  =  L  .  MN .  P,  &c.,  or  the 
operation  of  multiplication,  although,  as  already  remarked,  not  commutative,  is  associative. 

15.  We    thus    arrive    at    the    notion    of    a    positive    and    integer    power    L*    of    a 
matrix  L,  and  it  is  to  be  observed  that  the  different  powers  of  the  same  matrix  are  con 
vertible.     It   is   clear  also   that  p   and   q   being  positive  integers,  we  have  Lp .  LI  =  LP+V, 
which  is  the  theorem  of  indices  for  positive  integer  powers  of  a  matrix. 

16.  The   last-mentioned   equation,  LP  .  L^  =  D>+<i,  assumed   to   be   true    for   all    values 
whatever   of  the   indices  p  and  q,  leads  to  the  notion  of  the  powers  of  a  matrix  for  any 
form  whatever  of  the  index.     In  particular,  L? .  L°  =  L?  or  L°  =  1,  that  is,  the  Oth  power 
of  a   matrix   is   the  matrix  unity.     And  then  putting  p  =  l,  q  =  —  l,  or  p  =  —  1,  q=l,  we 
have  L .  L~l  =  L~l .  L  =  1 ;    that   is,  L~l,  or   as   it  may  be  termed  the  inverse  or  reciprocal 
matrix,   is    a    matrix   which,    compounded   either    as    first    or    second    component    matrix 
with  the  original  matrix,  gives  the  matrix  unity. 

17.  We   may   arrive    at    the    notion   of    the    inverse    or    reciprocal    matrix,   directly 
from  the  equation 

(X,    Y,  Z}  =  (  a  ,     b  ,     c    Jar,  y,  z\ 
of ,     b' ,     c' 
a",     b",     c" 

s  equation  gives 

(«>  2/> 

*)  =  <  -1, 

4', 

A"  \X,  Y,  Z}  =  ((  a  , 

6, 

c    }~^X,   Y,  Z\ 

5, 

B', 

B" 

a', 

b', 

c' 

C', 

0', 

C" 

a", 

b", 

c" 

and   we   have,   for    the    determination    of    the    coefficients    of    the    inverse    or    reciprocal 
matrix,  the  equations 

(A,    A',    A"  £  a  ,     b  ,    c    )  =  (  1,     0,     0  ), 

B,    B',     B" 

a',     b',     c' 

0,     1,     0 

C,     C',     C" 

a",     b",     c" 

0,     0,     1 

(  a  ,     b  ,     c    $ 

;  A,     A',     A"  )  =  (  1,     0,     0 

a',     b'  ,     c' 

B,     B',     B" 

0,     1,     0 

I 

a",     b",     c" 

C,     C'  ,     C" 

0,     0,     1 

152] 

A    MEMOIR    ON    THE    THEORY   OF    MATRICES. 

481 

which  are  equivalent  to  each  other,  and  either  of  them  is  by  itself  sufficient  for  the 
complete  determination  of  the  inverse  or  reciprocal  matrix.  It  is  well  known  that  if 
V  denote  the  determinant,  that  is,  if 

V  =  a  ,  b  ,  c 
a',  b'  ,  c' 
a",  b",  c" 

then  the  terms  of  the  inverse  or  reciprocal  matrix  are  given  by  the  equations 

A  =  — 

V 

1,  0  ,  0 
0,  b',  c' 
0,  b",  c" 

B  = 

0  ,  1,  0 
a' ,  0,  c' 
a",  0,  c" 

,  &c. 

or  what  is  the  same  thing,  the  inverse  or  reciprocal  matrix  is  given  by  the  equation 

(  «  .     b  ,    c    )-'        H  8«V,     8«-V,    8«-V  ) 
a',     b',     c' 

a",     b",     c" 

,    8C<V, 

where   of  course   the   differentiations   must   in   every  case   be    performed   as   if  the  terms 
a,  b,  &c.  were  all  of  them  independent  arbitrary  quantities. 

18.  The    formula    shows,   what   is    indeed    clear    a  priori,   that   the    notion   of    the 
inverse   or   reciprocal   matrix   fails  altogether  when   the  determinant  vanishes:    the  matrix 
is   in    this    case    said    to    be    indeterminate,    and    it    must    be    understood    that    in    the 
absence   of  express   mention,   the   particular   case  in    question  is  frequently  excluded  from 
consideration.     It   may  be   added   that   the   matrix    zero   is    indeterminate;   and   that   the 
product   of  two   matrices   may  be   zero,  without  either  of  the    factors  being   zero,  if  only 
the  matrices  are  one  or  both  of  them  indeterminate. 

19.  The   notion   of    the   inverse    or    reciprocal    matrix    once    established,    the    other 
negative    integer    powers    of    the    original    matrix    are    positive    integer    powers    of    the 
inverse   or   reciprocal   matrix,  and    the   theory   of    such    negative    integer   powers   may   be 
taken    to   be   known.     The    theory  of  the    fractional  powers  of  a   matrix    will   be   further 
discussed  in  the  sequel. 

20.  The   positive   integer    power   Lm   of  the   matrix  L  may  of  course  be  multiplied 
by   any   matrix   of    the   same   degree:   such    multiplier,    however,   is   not   in   general   con 
vertible    with    L;    and    to    preserve    as    far    as    possible     the    analogy    with     ordinary 
algebraical   functions,   we    may   restrict   the   attention    to   the    case    where   the   multiplier 
is    a    single    quantity,   and    such    convertibility   consequently    exists.      We    have    in    this 
manner   a   matrix   cLm,   and   by  the   addition   of  any   number   of  such    terms   we   obtain 
a  rational  and  integral  function  of  the  matrix  L. 

C.    II. 

-^CAUFORNI*: 

482 

A    MEMOIR    ON    THE    THEORY    OF   MATRICES. 

[152 

21.     The   general   theorem   before   referred    to   will    be    best   understood   by   a   com-, 
plete  development  of  a  particular  case.     Imagine  a  matrix 

M=(  a,     b  ), 

c,    d 
and  form  the  determinant 

a-M,   b 

c         ,  d  -  M 
the  developed  expression  of  this  determinant  is 

M2  -(a  +  d)  M1  +  (ad  -  be)  M» ; 
the  values  of  M2,  M\  M°  are 

(  a?  +  bc    ,     b(a  +  d)  ),     (a,     b  ),     (1,     0  ), 

c(a  +  d),     d2  +  be 

c,     d 

0,     1 

and   substituting  these   values   the   determinant   becomes   equal   to   the   matrix    zero,   viz. 
we  have 

a  —  M,  b 

,  d-M 

=  (  a?  +  be    ,     b  (a  +  d)  )  -  (a  +  d)  (  a,     b  )  +  (ad  -  be)  (  I,     0  ) 

c  (a  +  d),     d2  +  be 

c,     d 

=  (  (a2  +  be)  -  (a  +  d)  a  +  (ad  -  be),  b(a  + d)-(a  +  d)b 

0,     1 

)  =  (  0,     0  ); 

c  (a  +  d)  —  (a  +  d)  c 

,  d?  +  be  -  (a  +  d)  d  +  ad  -  be  0,     0 

that  is 

a  —  M,  b 

c         ,  d-M 
where  the  matrix  of  the  determinant  is 

=  0, 

(a,     b  }-M(  1,     0  ), 

c,     d 

0,     1 

that  is,  it  is  the  original  matrix,  diminished  by  the  same  matrix  considered  as  a  single 
quantity  involving  the  matrix  unity.  And  this  is  the  general  theorem,  viz.  the  deter 
minant,  having  for  its  matrix  a  given  matrix  less  the  same  matrix  considered  as  a 
single  quantity  involving  the  matrix  unity,  is  equal  to  zero. 

22.  The  following  symbolical  representation  of  the  theorem  is,  I  think,  worth 
noticing:  let  the  matrix  M,  considered  as  a  single  quantity,  be  represented  by  J/,  then 
writing  1  to  denote  the  matrix  unity,  M .  1  will  represent  the  matrix  M,  considered 
as  a  single  quantity  involving  the  matrix  unity.  Upon  the  like  principles  of  notation, 
1 .  M  will  represent,  or  may  be  considered  as  representing,  simply  the  matrix  M,  and 
the  theorem  is 

Det.  (1.  M-&.1)  =  0. 

152] 

A    MEMOIR    ON    THE    THEORY    OF    MATRICES. 

483 

23.  I  have  verified  the  theorem,  in  the  next  simplest  case  of  a  matrix  of  the 
order  3,  viz.  if  M  be  such  a  matrix,  suppose 

M=(  a,     b,     c  ), 
I 
d,    e,    f 

g,    h,     i  i 
then  the  derived  determinant  vanishes,  or  we  have 

a  —  M,  b         ,  c 

d        ,  e-M,  f 

g        >  h        ,  i-M 
or  expanding 

M3  -  (a  +  e  +  i)  M2  +  (ei  +  ia  +  ae  -fh  -eg-  bd)  M  -  (aei  +  bfg  +  cdh  -  afh  -  bdi  -  ceg)  =  0  ; 

but   I   have   not   thought   it   necessary   to    undertake    the    labour   of    a    formal    proof    of 
the  theorem  in  the  general  case  of  a  matrix  of  any  degree. 

24  If  we  attend  only  to  the  general  form  of  the  result,  we  see  that  any  matrix 
whatever  satisfies  an  algebraical  equation  of  its  own  order,  which  is  in  many  cases  the 
material  part  of  the  theorem. 

25.  It   follows   at   once    that   every  rational   and   integral   function,  or  indeed   every 
rational    function   of  a   matrix,  can   be   expressed  as   a   rational   and   integral   function  of 
an   order   at   most    equal   to    that    of    the    matrix,    less    unity.     But   it   is   important    to 
consider   how   far   or   in   what   sense   the    like    theorem   is  true   with  respect  to  irrational 
functions   of    a   matrix.      If    we    had   only   the    equation   satisfied    by    the    matrix    itself, 
such   extension   could   not   be    made ;    but   we    have    besides   the   equation   of    the   same 
order   satisfied   by   the   irrational   function   of    the   matrix,   and   by    means   of    these   two 
equations,   and   the    equation   by   which    the   irrational    function   of   the   matrix   is   deter 
mined,   we   may   express   the   irrational    function   as   a   rational    and   integral   function   of 
the  matrix,  of  an  order  equal  at  most  to  that  of  the  matrix,  less  unity;   such  expression 
will    however   involve   the   coefficients   of   the   equation   satisfied   by  the   irrational  function, 
which    are    functions    (in    number    equal    to    the    order    of    the    matrix)    of    the    terms, 
assumed  to  be  unknown,  of  the   irrational   function   itself.     The    transformation   is   never 
theless  an  important   one,  as   reducing  the  number  of  unknown  quantities   from   n"  (if  n 
be   the   order  of  the   matrix)  down   to   n.     To   complete   the   solution,  it   is   necessary  to 
compare  the  value   obtained  as  above,  with  the  assumed  value   of  the  irrational  function, 
which  will  lead  to  equations  for  the  determination  of  the  n  unknown  quantities. 

26.  As  an  illustration,  consider  the  given  matrix 

a,     b 
c,     d 

61—2 

484  A    MEMOIR   ON   THE    THEORY    OF    MATRICES.  [152 

and  let  it  be  required  to  find  the  matrix  L  =  \f  M.     In  this  case  M  satisfies  the  equation 

M*  -  (a  +  d)  M  +  ad  -  be  =  0  ; 

and  in  like  manner  if 

then  L  satisfies  the  equation 

L  =  (  a,     ft 
7,     8 

and  from  these  two  equations,  and  the  rationalized  equation  L2  =  M,  it  should  be  possible 
to  express  L  in  the  form  of  a  linear  function  of  M:  in  fact,  putting  in  the  last 
equation  for  L?  its  value  (=  M),  we  find  at  once 

which  is  the  required  expression,  involving  as  it  should  do  the  coefficients  a  +  8,  ct8  —  fty 
of  the  equation  in  L.  There  is  no  difficulty  in  completing  the  solution ;  write  for 
shortness  a  +  8  =  X,  aS  —  fty  =  Y,  then  we  have 

L  =  (  a,     ft  )  =  (  a+  F          ^    ), 
7,     8  ^  X 

c_  d  +  Y 
X    '      X 

and  consequently  forming  the  values  of  a.  +  8  and  a8  —  fty, 

r_a+d+2Y 

~F~~* 

v_(a+Y)(d+Y)-bc 

~V~2  ~"  ' 

and  putting  also  a  +  d  =  P,  ad-bc=Q,  we  find  without  difficulty 

and   the   values  of  a,  ft,  7,  8   are   consequently  known.     The   sign  of  ^Q  is  the  same  in 
both   formulae,  and  there   are   consequently  in   all    four   solutions,  that  is,  the  radical 
has  four  values. 

27.     To  illustrate  this  further,  suppose  that  instead  of  M  we  have  the  matrix  , 

M*  =  (  a,     b  )2  =  (    tf  +  bc  ,     b(a+d)\ 
c,     d 

152]  A    MEMOIR    OX    THE    THEORY    OF    MATRICES. 

so  that  L2  =  M*,  we  find 

P  =  (a  +  d)2  -  2  (ad  -  be), 

Q  =  (ad-bc)'2, 

and  thence  VQ  =  +  (ad  —  be).     Taking  the  positive  sign,  we  have 

Y  =      ad  —  be, 

and  these  values  give  simply 

But  taking  the  negative  sign, 

X=±(a 

L=±(  a,     b  )  =  +  M.  . 
c,     d 

Y  =  —  ad  +  be, 

X  =  ±  V(a  -  d 
and  retaining  X  to  denote  this  radical,  we  find 

2bc  b(a  +  d)      ), 

X 

X 

c(a  +  d)         dz—ad  +  2bc 
X         '  X 

which  may  also  be  written 

_  a  +  d  (  a,     b  )      2  (ad- be)  (1,     0  ), 

—  _  —        . 

X 

c,     d 

X 

0,     1 

or,  what  is  the  same  thing, 

T  = 

M 

485 

and  it  is  easy  to  verify  d  posteriori  that  this  value  in  fact  gives  L2  =  M2.  It  may 
be  remarked  that  if 

Mz=  (  1,     0  )2  =  1, 
0,     1 

the  last-mentioned  formula  fails,  for  we  have  X  =  0 ;  it  will  be  seen  presently  that 
the  equation  D  =  I  admits  of  other  solutions  besides  L  =  ±  1.  The  example  shows  how 
the  values  of  the  fractional  powers  of  a  matrix  are  to  be  investigated. 

28.     There    is    an    apparent    difficulty   connected    with    the    equation    satisfied   by   a 
matrix,  which  it  is  proper  to  explain.     Suppose,  as   before, 

M  =  (  a,     b  ), 
c,     d 

486  A    MEMOIR    ON    THE    THEORY    OF    MATRICES. 

so  that  M  satisfies  the  equation 

[152 

a  -  M ,     b 

,     d-M 

=  0, 

or 

and  let  Xf,  X/t  be  the  single  quantities,  roots  of  the  equation 

a-X,     b 

c        ,    d-X 

=  0 

or 

The  equation  satisfied  by  the  matrix  may  be  written 

in  which  X,,  X/t  are  to  be  considered  as  respectively  involving  the  matrix  unity,  and  it 
would  at  first  sight  seem  that  we  ought  to  have  one  of  the  simple  factors  equal  to 
zero;  this  is  obviously  not  the  case,  for  such  equation  would  signify  that  the  perfectly 
indeterminate  matrix  M  was  equal  to  a  single  quantity,  considered  as  involving  the 
matrix  unity.  The  explanation  is  that  each  of  the  simple  factors  is  an  indeterminate 
matrix,  in  fact  M  —  X,  stands  for  the  matrix 

,     d-X, 

and  the   determinant   of  this  matrix    is   equal   to  zero.     The  product  of  the  two   factors 
is  thus  equal  to  zero  without  either  of  the  factors  being  equal  to  zero. 

29.  A  matrix  satisfies,  we  have  seen,  an  equation  of  its  own  order,  involving  the 
coefficients  of  the  matrix;  assume  that  the  matrix  is  to  be  determined  to  satisfy  some 
other  equation,  the  coefficients  of  which  are  given  single  quantities.  It  would  at  first 
sight  appear  that  we  might  eliminate  the  matrix  between  the  two  equations,  and  thus 
obtain  an  equation  which  would  be  the  only  condition  to  be  satisfied  by  the  terms 
of  the  matrix  ;  this  is  obviously  wrong,  for  more  conditions  must  be  requisite,  and  we 
see  that  if  we  were  then  to  proceed  to  complete  the  solution  by  finding  the  value  of 
the  matrix  common  to  the  two  equations,  we  should  find  the  matrix  equal  in  every  case 
to  a  single  quantity  considered  as  involving  the  matrix  unity,  which  it  is  clear  ought 
not  to  be  the  case.  The  explanation  is  similar  to  that  of  the  difficulty  before  adverted 
to;  the  equations  may  contain  one,  and  only  one,  common  factor,  and  may  be  both  of 
them  satisfied,  and  yet  the  common  factor  may  not  vanish.  The  necessary  condition 
seems  to  be,  that  the  one  equation  should  be  a  factor  of  the  other  ;  in  the  case  where 
the  assumed  equation  is  of  an  order  equal  or  superior  to  the  matrix,  then  if  this 
equation  contain  as  a  factor  the  equation  which  is  always  satisfied  by  the  matrix,  the 
assumed  equation  will  be  satisfied  identically,  and  the  condition  is  sufficient  as  well 
as  necessary:  in  the  other  case,  where  the  assumed  equation  is  of  an  order  inferior 
to  that  of  the  matrix,  the  condition  is  necessary,  but  it  is  not  sufficient. 

A    MEMOIR    ON    THE    THEORY    OF    MATRICES. 

487 

30.  The  equation  satisfied  by  the  matrix  may  be  of  the  form  Mn  =  1  ;  the 
matrix  is  in  this  case  said  to  be  periodic  of  the  nih  order.  The  preceding  conside 
rations  apply  to  the  theory  of  periodic  matrices  ;  thus>  for  instance,  suppose  it  is 
required  to  find  a  matrix  of  the  order  2,  which  is  periodic  of  the  second  order.  Writing 

we  have 

and  the  assumed  equation  is 

M=(  a,     b  ), 
c,     d 

J/2  -  (a  +  d)  M  +  ad  -  be  =  0, 
M  2  -  1  =  0. 

These  equations  will  be  identical  if 

a  +  d  =  0,     ad  —  be  =  —  I, 

that  is,  these  conditions  being  satisfied,  the  equation  M  2  -  1  =  0  required  to  be  satisfied, 
will  be  identical  with  the  equation  which  is  always  satisfied,  and  will  therefore  itself 
be  satisfied.  And  in  like  manner  the  matrix  M  of  the  order  2  will  satisfy  the 
condition  If3-  1  =  0,  or  will  be  periodic  of  the  third  order,  if  only  M3-l  contains  as 
a  factor 

and  so  on. 

31.     But   suppose   it  is  required  to  find  a  matrix  of  the  order  3, 

M=(  a,  b,     c) 

d,  e,    f 

9>  h,     i 
which  shall  be  periodic  of  the  second  order.     Writing  for  shortness 

a-M,  b        ,  c 

d        ,  e-M,  f 

9        ,  h        ,  i-M 
the  matrix  here  satisfies 

=  -  (M3  -  AM2  +  BM-O}, 

and,  as  before,  the  assumed  equation  is  M2  —  1=0.  Here,  if  we  have  1+5  =  0, 
the  left-hand  side  will  contain  the  factor  (M2—  1),  and  the  equation  will  take  the  form 
(M2 -  1)  (M  +  C)  =  0,  and  we  should  have  then  if2- 1=0,  provided  M+C  were  not  an 
indeterminate  matrix.  But  M+C  denotes  the  matrix 

(  a  +  C,     b        ,     c         ) 
d       ,     e  +  C,    f 
9       ,     h        ,     i  +  C 

488 

A    MEMOIR    ON    THE    THEORY    OF    MATRICES. 

[152 

the  determinant  of  which  is  C*  +  AC2  +  BC+  C,  which  is  equal  to  zero  in  virtue  of 
the  equations  1+5  =  0,  A  +  C  =  0,  and  we  cannot,  therefore,  from  the  equation 
(M*-l)(M+C)  =  0,  deduce  the  equation  M*  -  1  =  0.  This  is  as  it  should  be,  for  the 
two  conditions  are  not  sufficient,  in  fact  the  equation 

M*  =(  a?  +  bd  +  eg,     ab  +  be  +  ch,     ac  +  bf+  ci  )  =  1 
da  +  ed  +fg,     db  +  e*  +fh,     dc  +  ef+fi 
ga  +hd  +  ig,    gb  +  he  +  ih,    gc  +  hf+  $ 

gives  nine  equations,  which  are  however  satisfied  by  the  following  values,  involving  in 
reality  four  arbitrary  coefficients;  viz.  the  value  of  the  matrix  is 

( 

-(£  +  7) 

-  (7  +  a) 

ft 

-  (7  +  a) 

a+/3 

/3+7 
7 

QC  +  /3 

a  +  /3  +  7 

so    that   there   are   in    all   five   relations   (and   not   only   two)  between    the   coefficients   of 
the   matrix. 

32.  Instead   of  the   equation  Mn  —1=0,  which   belongs   to   a  periodic  matrix,  it   is 
in    many    cases    more    convenient,    and    it    is    much    the    same    thing    to    consider    an 
equation   Mn  —  k  =  0,   where   k   is   a   single    quantity.     The    matrix    may   in   this   case    be 
said  to  be  periodic  to  a  factor  pres. 

33.  Two  matrices  L,  M  are  convertible  when  L M  =  ML.     If  the  matrix  M  is  given, 
this   equality   affords   a   set   of  linear   equations   between   the    coefficients   of   L    equal   in 
number   to   these   coefficients,   but   these   equations   cannot   be   all   independent,   for   it   is 
clear  that  if  L  be  any  rational  and  integral    function  of  M  (the  coefficients  being  single 
quantities),  then  L  will   be  convertible  with   M ;   or  what   is  apparently  (but  only  appa 
rently)  more   general,  if  L  be   any   algebraical    function   whatever   of  M  (the   coefficients 
being  always   single  quantities),  then   L  will   be  convertible  with   M.     But  whatever  the 
form   of   the  function   is,  it  may  be   reduced    to   a   rational   and  integral   function    of  an 
order   equal   to   that   of    M,   less   unity,    and    we    have   thus    the    general    expression    for 
the   matrices   convertible   with   a   given   matrix,   viz.   any  such    matrix   is   a   rational   and 
integral    function    (the    coefficients    being    single    quantities)    of    the    given    matrix,    the 
order   being   that   of  the   given   matrix,   less   unity.     In   particular,   the    general    form    of 
the   matrix   L   convertible   with   a   given   matrix    M  of    the   order    2,   is   L  =  a.M  +  /3,   or 
what  is  the  same  thing,  the  matrices 

(  a,     b  ),       (  a',     b'  ) 

c,     d 

c',    d' 

will  be  convertible  if  a'  —  d'  :  b'  :  c'  =  a—d  :  b  :  c. 

152] 

A    MEMOIR    ON    THE    THEORY    OF    MATRICES. 

489 

34.  Two  matrices  L,  M  are  skew  convertible  when  LM  =  —  ML ;  this  is  a  relation 
much  less  important  than  ordinary  convertibility,  for  it  is  to  be  noticed  that  we  cannot 
in  general  find  a  matrix  L  skew  convertible  with  a  given  matrix  M.  In  fact,  con 
sidering  M  as  given,  the  equality  affords  a  set  of  linear  equations  between  the  coeffi 
cients  of  L  equal  in  number  to  these  coefficients;  and  in  this  case  the  equations  are 
independent,  and  we  may  eliminate  all  the  coefficients  of  L,  and  we  thus  arrive  at  a 
relation  which  must  be  satisfied  by  the  coefficients  of  the  given  matrix  M.  Thus, 
suppose  the  matrices 

(  a,     6  ),        (  a',     V  ) 

c,     d 

cf,     d' 

are  skew  convertible,  we  have 

(a,     b    )(  a',     b'   )  =  (  aa'  +  bc',     ab' +  bd'   ), 

c,     d        c',     d' 

ca'  +  dc',     cb'  +  dd' 

(a',     b'  )(  a,      b    )  =  (aa'  +  6'c,     a'b+b'd), 

c,     d 

c'a  +  d'c,     c'b  +  d'd 

c',     d' 
and  the  conditions  of  skew  convertibility  are 

2aa'  +  be'  +  b'c  =  0, 

b'  (a  +  d)+b(a'+d')  =  0, 
c'(a  +d)  +c(a'  +  d')  =  0, 
2dd'  +  bc'  +  b'c  =0. 

Eliminating  a',  b',  c',  d',  the  relation  between  a,  b,  c,  d  .is 

2a,         c     ,  b    ,  . 

b  ,     a  +  d,  .  b 

c  ,         .  a  +  d,  c 

c  b  2d 

=  0, 

which   is 

(a  +  d)2  (ad  -  be)  =  0. 

Excluding   from   consideration   the   case    ad-bc  =  0,  which    would   imply   that  the  matrix 
was  indeterminate,  we  have  a  +  d  =  0.     The  resulting  system  of  conditions  then  is 

a  +  d  =  0,     a!  +  d'  =  0,     act'  +  be'  +  b'c  +  dd'  =  0, 

the   first   two   of  which    imply  that    the   matrices  are  respectively  periodic  of  the  second 
order  to  a  factor  pres. 

35.  It  may  be  noticed  that  if  the  compound  matrices  LM  and  ML  are  similar, 
they  are  either  equal  or  else  opposite  ;  that  is,  the  matrices  L,  M  are  either  convertible 
or  skew  convertible. 

c.  ii.  62 

490  A    MEMOIR    ON    THE   THEORY    OF   MATRICES. 

36.     Two  matrices  such  as 

(  a,     b  ),       (  a,     c    ), 

[152 

c,     d 

b,     d 

are   said   to   be    formed    one    from    the   other   by  transposition,  and    this   may  be  denoted 
by  the  symbol  tr. ;    thus  we  may  write 

(a,     c  )  =  tr.  (  a,     b  ). 

6,     d 

c,     d 

The  effect  of  two  successive  transpositions  is  of  course  to  reproduce  the  original  matrix. 

37.  It  is  easy  to  see  that  if  M  be  any  matrix,  then 

(tr.  MY  =  tr.  (M»\ 

and  in  particular, 

(tr.  M)-1  =  tr.  ( J/-1). 

38.  If  L,  M  be  any  two  matrices, 

tr.  (LM)  =  tr.  M.  tr.  L, 
and  similarly  for  three  or  more  matrices,  L,  M,  N,  &c., 

tr.  (LMN)  =  tr.  N.  tr.  M.  tr.  L,  &c. 

40.  A  matrix  such  as 

(   a,     h,     g  ) 

h,     b,    f 
9>    f>     c 
which  is  not  altered  by  transposition,  is  said  to  be  symmetrical. 

41.  A  matrix  such  as 

(       0,         *,     -M  ) 

-v,        0,         X 
/A,     -  X,         0 
which  by  transposition  is  changed  into  its  opposite,  is  said  to  be  skew  symmetrical. 

42.  It  is   easy  to   see  that   any  matrix  whatever   may  be    expressed  as  the  sum  of 
a  symmetrical  matrix,  and  a  skew  symmetrical  matrix  ;    thus  the  form 

(      a    ,     h  +  v,     g  —  /ji  ) 
h-v,        b    ,    f  +  \ 
g  +  p,    f—  X,        c 

which  may  obviously  represent  any  matrix  whatever   of  the   order  3,  is  the  sum  of  the 
two  matrices  last  before  mentioned. 

152] 

A   MEMOIR    ON    THE    THEORY    OF    MATRICES. 

491 

43.     The   following  formulae,  although    little    more   than   examples  of  the   composition 
of  transposed  matrices,  may  be  noticed,  viz. 

(  a,     b 

c,     d 

c  )  =  (    ar  +  b2,     ac  +  bd  ) 

d,     b 

ac  +  bd,     c-  +  d2 

which  shows  that  a  matrix  compounded  with  the  transposed  matrix  gives  rise  to  a 
symmetrical  matrix.  It  does  not  however  follow,  nor  is  it  the  fact,  that  the  matrix  and 
transposed  matrix  are  convertible.  And  also 

(a,     c  $  a,     b  $  a,     c  )  =  (  a3  +  bed  +  a  (b2  +  c2),     c3  +  abd  +  c  (a2  +  d2)  ) 

b,     d        c,     d        b,     d 

63  +  acd  +  b  (a2  +  d2),     d3  +  abc+d  (b2  +  c3) 

which   is   a   remarkably   symmetrical    form.     It   is   needless   to    proceed    further,    since   it 
is  clear  that 

(a,     c.  $  a,     b  $  a,     c  $  a,     b   )=((  a,     c  $  a,     6  ))2. 

b,     d       c,     d     \  b,     d  \\  c,     d 

b,     d       c,     d 

44.  In  all  that  precedes,  the  matrix  of  the  order  2  has  frequently  been  con 
sidered,  but  chiefly  by  way  of  illustration  of  the  general  theory ;  but  it  is  worth  while  to 
develope  more  particularly  the  theory  of  such  matrix.  I  call  to  mind  the  fundamental 
properties  which  have  been  obtained,  viz.  it  was  shown  that  the  matrix 

satisfies  the  equation 

and  that  the  two  matrices 

will  be  convertible  if 

b    ), 
d 

M2  -  (a  +  d)M  +  ad  -bc=0, 
(  a,     b  ),       (  a',    b'    ), 

c,     d 

c',    d' 

a'  -d'  :  b'  :  c'  =  a  -  d  :  b  :  c, 
and  that  they  will  be  skew  convertible  if 

a  +  d  =  0,     a'+d'  =  0,     act'  +  be'  +  b'c  +  dd'  =  0, 

the   first   two   of   these   equations   being   the   conditions   in   order   that    the   two   matrices 
may  be  respectively  periodic  of  the  second  order  to  a  factor  pres. 

45.  It  may  be  noticed  in  passing,  that  if  L,  M  are  skew  convertible  matrices  of 
the  order  2,  and  if  these  matrices  are  also  such  that  L2  =  -  1,  M-  =  -  1,  then  putting 
N=LM=—ML,  we  obtain 

L2=-l,  M°'=-\,  N2  =  -l, 

=  -NM,     M=NL  =  -NL,    N=LM=-ML, 

which  is  a  system  of  relations  precisely  similar  to  that  in  the  theory  of  quaternions. 

62—2 

492  A    MEMOIR    ON    THE    THEORY    OF    MATRICES.  [152 

46.  The   integer   powers   of  the   matrix 

M=(  a,     b  ), 
c,     d 

are    obtained  with   great    facility  from    the    quadratic    equation ;    thus    we    have,  attending 
first  to  the  positive  powers, 

M*  =  (a  +  d)  M  -  (ad  -  be), 

M3  =  [(a  +  d)2  -  (ad  -  be)]  M-(a  +  d)  (ad  -  be), 

£c, 

whence  also  the  conditions  in  order  that  the  matrix  may  be  to  a  factor  pres  periodic   of 
the  orders  2,  3,  &c.  are 

a  +  d  =  0, 

(a  +  d)-  -  (ad  -  be)  =  0, 
&c. ; 

and  for  the  negative  powers  we  have 

(ad  —  be)  M~l  =  —  M  +  (a  +  d), 
which  is  equivalent  to  the  ordinary  form 

(ad  -  be)  M~l  =  (       d,  -b  ); 
—  c,      a 

and  the  other  negative  powers  of  M  can  then  be  obtained  by  successive  multiplications 
with  M~l. 

47.  The  expression  for  the  ?zth  power   is   however   most   readily  obtained   by  means 
of  a  particular  algorithm  for  matrices  of  the  order  2. 

Let   h,  b,  c,  J,  q   be   any    quantities,  and  write   for  shortness  R  =  —  h-  —  46c ;   suppose 
also  that  h',  b',  c',  J',  q'  are  any  other  quantities,  such  nevertheless  that  h'  :  b'  :  c'  =  h  :  b  :  c, 

and   write   in   like    manner   R'  =  —  h'2  —  46V.      Then    observing    that  —.—  ,    — L ,    -4=    are 

respectively  equal  to  -=  .    —== ,  the  matrix 

\/R     \/R'     **/R 

T,  h  \      26 J 

J    Cotqr-  —     ,     -= 

contains    only    the    quantities    J,    q,    which    are    not    the    same    in    both    systems;   and    we 
may    therefore    represent    this    matrix    by   (J",    q),   and    the    corresponding    matrix    with 

152] 

A    MEMOIR    ON    THE    THEORY    OF    MATRICES. 

493 

h',  b',  c',  J',  q'   by   (J',  g').     The   two   matrices   are   at   once   seen   to'  be  convertible   (the 
assumed    relations    h'  :  b'  :  c'  —  h  :  b  :  c   correspond    in    fact    to    the    conditions, 

a'  —  d'  :  b'  :  c'  =  a  —  d  :  b  :  c, 
of  convertibility  for  the  ordinary  form),  and  the  compound  matrix  is  found  to  be 

/sin  (q  +  g')  ,\ 

-. .       ;  JJ ,  q  +  q     ; 

\sm  q  sin  q  J  / 

and    in    like    manner    the    several    convertible    matrices    (J,  q),    (J',   q'),    (J",  q")    &c.    give 
the  compound  matrix 

+  g'  +  g"...)  \ 

-. 7 — ; 77 —  J  J  J    . ..  ,   q  -+-  q  -\-  q   .... 

m  q  sin  q  . . .  I      J       f       / 

sin  g  sin  g 

48.     The    convertible   matrices   may  be    given  in  the   first   instance   in    the    ordinary 
form,   or   we    may   take    these   matrices   to   be 

(  a,  b  ),     (  a',  b'  ),     (  a",  b"  ),  &c. 

c,  d 

c',  d'  c",  d" 

where     of     course     d  —  a  :  b  :  c  =  d'  —  a'  :  b'  :  c'  =  d"  —  a"  :  b"  :  c"  =  &c.       Here    writing 
h  =  d  —  a,    and     consequently     R  =  —  (d  —  a)2  —  4bc,     and     assuming     also     J  —  |  ^/E     and 

cot  g  =  —  -.  —  ,   and   in   like    manner   for   the    accented    letters,   the    several    matrices    are 
v  R 

respectively 

,  q'), 

",  .q"\  &c., 

and  the  compound  matrix  is 

SB)  (i  SP)  ...       q  +  </  +  q"  +.... 

sm  g  sm  g  sing   ... 

49.     When  the  several  matrices  are  each  of  them  equal  to 

(a,     b  .), 
c,     d 

we   have  of  course  q  =  q'  =  q"  ...  ,    R  =  R'  =  J2"  .  .  .  ,  and  we  find 

c, 

)"=/sinng      ^  X 

Vsm"gv  V 

or    substituting    for   the    right-hand    side,    the    matrix    represented    by    this   notation,   and 
putting  for  greater  simplicity 

smng 

or       = 

sinng 

494 
we  find 

(a,     6    )n  = 
i    c,     d 

A    MEMOIR   ON    THE    THEORY    OF    MATRICES. 

)t  wo  —  (d  —  a)},     Lb 

[152 

Lc 

where  it  will  be  remembered  that 

R  =  —  (d  —  a)2  —  46c  and  cot  q  = 

the  last  of  which   equations  may  be  replaced  by 

d  +  a 

cos  q 

+  V  —  1  sin  q  = 

d + a + - 

-  be 

The  formula  in  fact  extends  to  negative  or  fractional  values  of  the  index  n,  and  when 
n  is  a  fraction,  we  must,  as  usual,  in  order  to  exhibit  the  formula  in  its  proper 
generality,  write  q  +  2imr  instead  of  q.  In  the  particular  case  n  =  \,  it  would  be  easy 
to  show  the  identity  of  the  value  of  the  square  root  of  the  matrix  with  that  before 
obtained  by  a  different  process. 

50.     The  matrix  will  be  to  a  factor  pres,  periodic  of  the  ?;th  order  if  only  sin  nq  =  0, 

that  is,  if  q  =  -—     (ra  must   be  prime   to  n,  for  if  it    were   not,  the    order   of  periodicity 
n 

would  be  not  n  itself,  but  a  submultiple  of  n)  ;   but  cos  q  —  —  .  -----  ,  and  the  condition 

2  Nad  —  be 

is  therefore 

(d  +  a)2  -  4  (ad  -  be)  cos2  ™~  =  0, 
or  as  this  may  also  be  written, 

&  +  a*  -  2ad  cos  —  +  46c  cos2  —  =  0, 
n  n 

a   result   which   agrees   with    those    before    obtained   for   the   particular   values    2   and    3 
of  the   index    of  periodicity. 

51.  I   may   remark   that   the   last  preceding  investigations  are  intimately  connected 

ax  -}•  b 
with  the  investigations  of  Babbage  and  others  in  relation  to  the  function  </>#  = -, . 

I  conclude  with  some  remarks  upon  rectangular  matrices. 

52.  A  matrix  such  as 

(    a ,   b ,    c     ) 

a',   b',   c' 

where   the    number    of    columns    exceeds    the    number   of    lines,   is   said    to   be   a   broad 
matrix ;   a  matrix  such  as 

(    a,   b      ) 

a',   b' 
'    a",    b" 
where  the  number  of  lines  exceeds  the  number  of  columns,  is  said  to  be  a  deep  matrix. 

152] 

A   MEMOIR    OX    THE    THEORY    OF    MATRICES. 

495 

53.  The   matrix   zero   subsists   in   the   present   theory,   but    not    the    matrix    unity. 
Matrices   may   be   added   or   subtracted   when   the  number  of  the   lines  and   the  number 
of  the   columns   of  the   one   matrix   are   respectively   equal    to   the   number  of  the    lines 
and   the   number   of  the    columns   of   the    other   matrix,   and    under    the    like    condition 
any   number    of    matrices    may   be    added    together.      Two    matrices    may    be    equal    or 
opposite,   the   one   to   the    other.     A   matrix    may   be    multiplied    by   a   single    quantity, 
giving   rise    to   a   matrix    of   the   same    form ;    two    matrices    so    related    are    similar    to 
each    other. 

54.  The   notion  of  composition   applies   to   rectangular  matrices,  but  it  is  necessary 
that    the    number    of  lines    in    the    second    or   nearer    component    matrix   should    be  equal 
to   the   number   of   columns   in   the   first    or    further    component    matrix ;    the    compound 
matrix   will    then    have    as    many   lines   as   the   first   or   further    component   matrix,   and 
as   many   columns   as   the    second    or   nearer   component   matrix. 

55.  As    examples    of  the   composition   of  rectangular   matrices,   we    have 

(  a,  6,  c  $  a',  V,  c,  d'  )  =  (  (a,  b,  c$a'>  e',  i'\  (a,  b,  c$6',  /',  /)  (a,  b,  c£c',  g',  k'\  (a,  b,  c$df,  h'  I')  ), 

d,e,f 

e',f,  g',  h' 

(d,  e,f$a',  e',  *'),  (d,  e,f$b',  f,  /)  (d,  e,f%c',  g',  k'),  (d,  e,f$d't  h'  I') 

and 

{  a,d  J[  a',  b',  c',  d')  \  =  (  (a,  dQa',  e'),  (a,  d$b',  /'),  (a,  tf§c'>  g'},  («>  d^d',  h'}  \ 

(b,  e~§a',  e'),  (6,  e^b',  /'),  (6,  e][c',  #'),  (6,  e^',  //) 
(c,  f$a,  e'),  (c,  /$&',  /),  (c,  /$c',  ^r'X  (c,  f$d',  h') 

M 

e'    f 

K  >  J  > 

56.  In  the  particular  case  where  the  lines  and  columns  of  the  one  component 
matrix  are  respectively  equal  in  number  to  the  columns  and  lines  of  the  other  com 
ponent  matrix,  the  compound  matrix  is  square,  thus  we  have 

a,  6,  c 
d,  e,  f 

a',  d'     =     (a,  b, 

b',  e' 

(d,  e, 

and 

(  a',  d' 
b',  e' 

a,  b,  c  )  =  (  (a',  d' 

d,  e,  f 

(b', 

a',  b',  c'),  (a,  6,  c\d',  e ,  f'}  ) 
a',  b',  c'),  (d,  e,  f$d',  e',  f) 

d),  (a',  d'W,  e\  (a',  djc,  /)  ). 

7\          /  7  /  /   "V  7  \  /  7  /  /   "V  /*  \ 

d),  (b',  e'^b,  e),  (b'}  e'$c,  /) 

d),  (c',  /'P,  e),  (c',  /'$c,  /) 

The  two  matrices  in  the  case  last  considered  admit  of  composition  in  the  two  different 
orders  of  arrangement,  but  as  the  resulting  square  matrices  are  not  of  the  same  order, 
the  notion  of  the  convertibility  of  two  matrices  does  not  apply  even  to  the  case  in 
question. 

57.  Since  a  rectangular  matrix  cannot  be  compounded  with  itself,  the  notions  of 
the  inverse  or  reciprocal  matrix  and  of  the  powers  of  the  matrix  and  the  whole  resulting 
theory  of  the  functions  of  a  matrix,  do  not  apply  to  rectangular  matrices. 

496 

A    MEMOIR    ON    THE    THEORY    OF    MATRICES. 

[152 

58.  The  notion  of  transposition  and  the  symbol  tr.  apply  to  rectangular  matrices, 
the  effect  of  a  transposition  being  to  convert  a  broad  matrix  into  a  deep  one  and 
reciprocally.  It  may  be  noticed  that  the  symbol  tr.  may  be  used  for  the  purpose  of 
expressing  the  law  of  composition  of  square  or  rectangular  matrices.  Thus  treating 

(a,  b,  c)  as  a  rectangular  matrix,  or  representing  it  by  (a,  b,  c),  we  have 

I  I 

tr.  (  a',  b',  c'  )  =  (  a    ), 

and  thence 

(  a,  b,  c  )  tr.  (  a',  b',  c'  )=(«,  b, 

so  that  the  symbol 

b' 

c' 

a'  )  =  (a,  b,  c$V,  b',  c'), 
b' 

(a,  b,  c$V,  b',  c') 

would  upon  principle  be  replaced  by 

(  a,  b,  c  )  tr.  (a',  b',  c    ): 

III  I 

it  is  however  more  convenient  to  retain  the  symbol 

(a,  b,  c$a',  b',  c'). 
Hence  introducing  the  symbol  tr.  only  on  the  left-hand  sides,  we  have 

(  a,  b,  c  )  tr.  (  a,  b',  c'   )  =  (  (a,  b,  c£a',  b',  c),    (a,  b,  c$.cf,  e',  /')  ), 
'  d    p    f  '  ^   "'    ff  '*>    °    '*"',  b',  c'),    (d,  e,f^d',  e',f) 

dte,f 

d',  e',  f 

(d,  e, 

or  to  take  an  example  involving  square  matrices, 
(  a,  b  )  tr.  (  a',  b'  )  =  (  (a,  b^ 

d,  e 

d',  e' 

(d, 

b'),    (a, 
b'),    (d, 

',  e')  )  ; 
>,  e') 

it  thus  appears  that  in  the  composition  of  matrices  (square  or  rectangular),  when  the 
second  or  nearer  component  matrix  is  expressed  as  a  matrix  preceded  by  the  symbol 
tr.,  any  line  of  the  compound  matrix  is  obtained  by  compounding  the  corresponding 
line  of  the  first  or  further  component  matrix  successively  with  the  several  lines  of  the 
matrix  which  preceded  by  tr.  gives  the  second  or  nearer  component  matrix.  It  is  clear 
that  the  terms  'symmetrical'  and  'skew  symmetrical'  do  not  apply  to  rectangular 
matrices.
