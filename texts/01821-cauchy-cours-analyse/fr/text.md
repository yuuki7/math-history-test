# Cauchy, Cours d'analyse de l'École royale polytechnique (French)

- Language: French (original language).
- Edition: Paris, 1821, as transcribed on French Wikisource.
- Source: https://fr.wikisource.org/wiki/Cours_d’analyse_de_l’école_royale_polytechnique
- License: CC BY-SA 4.0 (Wikisource transcription); the underlying text is public domain. Converted from the rendered Wikisource pages to Markdown; formulas by their alternative text.
- English translation: not yet added.

## Introduction

#### INTRODUCTION.

Quelques personnes, qui ont bien voulu guider mes premiers pas dans la carrière des sciences, et parmi lesquelles je citerai avec reconnaissance MM. Laplace et Poisson, ayant témoigné le désir de me voir publier le Cours d’analyse de l’École royale polytechnique, je me suis décidé à mettre ce Cours par écrit pour la plus grande utilité des élèves. J’en offre ici la première partie connue sous le nom d’Analyse algébrique, et dans laquelle je traite successivement des diverses espèces de fonctions réelles ou imaginaires, des séries convergentes ou divergentes, de la résolution des équations, et de la décomposition des fractions rationnelles. En parlant de la continuité des fonctions, je n’ai pu me dispenser de faire connaître les propriétés principales des quantités infiniment petites, propriétés qui servent de base au calcul infinitésimal. Enfin, dans les préliminaires et dans quelques notes placées à la fin du volume, j’ai présenté des développemens qui peuvent être utiles soit aux Professeurs et aux Élèves des Collèges royaux, soit à ceux qui veulent faire une étude spéciale de l’analyse.

Quant aux méthodes, j’ai cherché à leur donner toute la rigueur qu’on exige en géométrie, de manière à ne jamais recourir aux raisons tirées de la généralité de l’algèbre. Les raisons de cette espèce, quoique assez communément admises, sur-tout dans le passage des séries convergentes aux séries divergentes, et des quantités réelles aux expressions imaginaires, ne peuvent être considérées, ce me semble, que comme des inductions propres à faire pressentir quelquefois la vérité, mais qui s’accordent peu avec l’exactitude si vantée des sciences mathématiques. On doit même observer qu’elles tendent à faire attribuer aux formules algébriques une étendue indéfinie, tandis que, dans la réalité, la plupart de ces formules subsistent uniquement sous certaines conditions, et pour certaines valeurs des quantités qu’elles renferment. En déterminant ces conditions et ces valeurs, et en fixant d’une manière précise le sens des notations dont je me sers, je fais disparaître toute incertitude ; et alors les différentes formules ne présentent plus que des relations entre les quantités réelles, relations qu’il est toujours facile de vérifier par la substitution des nombres aux quantités elles-mêmes. Il est vrai que, pour rester constamment fidèle à ces principes, je me suis vu forcé d’admettre plusieurs propositions qui paraîtront peut-être un peu dures au premier abord. Par exemple, j’énonce dans le chapitre VI, qu’une série divergente n’a pas de somme ; dans le chapitre VII, qu’une équation imaginaire est seulement la représentation symbolique de deux équations entre quantités réelles ; dans le chapitre IX, que, si des constantes ou des variables comprises dans une fonction, après avoir été supposées réelles, deviennent imaginaires, la notation à l’aide de laquelle la fonction se trouvait exprimée, ne peut être conservée dans le calcul qu’en vertu d’une convention nouvelle propre à fixer le sens de cette notation dans la dernière hypothèse ; &c. Mais ceux qui liront mon ouvrage reconnaîtront, je l’espère, que les propositions de cette nature, entraînant l’heureuse nécessité de mettre plus de précision dans les théories, et d’apporter des restrictions utiles à des assertions trop étendues, tournent au profit de l’analyse, et fournissent plusieurs sujets de recherches qui ne sont pas sans importance. Ainsi, avant d’effectuer la sommation d’aucune série, j’ai dû examiner dans quels cas les séries peuvent être sommées, ou, en d’autres termes, quelles sont les conditions de leur convergence ; et j’ai, à ce sujet, établi des règles générales qui me paraissent mériter quelque attention.

Au reste, si j’ai cherché, d’une part, à perfectionner l’analyse mathématique, de l’autre, je suis loin de prétendre que cette analyse doive suffire à toutes les sciences de raisonnement. Sans doute, dans les sciences qu'on nomme naturelles, la seule méthode qu’on puisse employer avec succès consiste à observer les faits et à soumettre ensuite les observations au calcul. Mais ce serait une erreur grave de penser qu’on ne trouve la certitude que dans les démonstrations géométriques, ou dans le témoignage des sens ; et quoique personne jusqu’à ce jour n’ait essayé de prouver par l’analyse l’existence d’Auguste ou celle de Louis XIV, tout homme sensé conviendra que cette existence est aussi certaine pour lui que le carré de l’hypoténuse ou le théorème de Maclaurin. Je dirai plus ; la démonstration de ce dernier théorème est à la portée d’un petit nombre d’esprits, et les savans eux-mêmes ne sont pas tous d’accord sur l’étendue qu’on doit lui attribuer ; tandis que tout le monde sait fort bien par qui la France a été gouvernée dans le dix-septième siècle, et qu’il ne peut s’élever à ce sujet aucune contestation raisonnable. Ce que je dis ici d’un fait historique peut s’appliquer également à une foule de questions, en religion, en morale, en politique. Soyons donc persuadés qu’il existe des vérités autres que les vérités de l’algèbre, des réalités autres que les objets sensibles. Cultivons avec ardeur les sciences mathématiques, sans vouloir les étendre au-delà de leur domaine ; et n’allons pas nous imaginer qu’on puisse attaquer l’histoire avec des formules, ni donner pour sanction à la morale des théorèmes d’algèbre ou de calcul intégral.

En terminant cette Introduction, je ne puis me dispenser de reconnaître que les lumières et les conseils de plusieurs personnes m’ont été fort utiles, particulièrement ceux de MM. Poisson, Ampère et Coriolis. Je dois à ce dernier, entre autres choses, la régie sur la convergence des produits composés d’un nombre infini de facteurs, et j’ai profité plusieurs fois des observations de M. Ampère, ainsi que des méthodes qu’il développe dans ses Leçons d’analyse.

## Préliminaires

#### PRÉLIMINAIRES.

Pour éviter toute espèce de confusion dans le langage et l’écriture algébriques, nous allons fixer dans ces préliminaires la valeur de plusieurs termes et de plusieurs notations que nous emprunterons soit à l’Algèbre ordinaire, soit à la Trigonométrie. Les explications que nous donnerons à ce sujet sont nécessaires, pour que nous ayons la certitude d’être parfaitement compris de ceux qui liront cet Ouvrage. Nous allons indiquer d’abord quelle idée il nous paraît convenable d’attacher à ces deux mots, nombre et quantité.

Nous prendrons toujours la dénomination de nombres dans le sens où on l’emploie en Arithmétique, en faisant naître les nombres de la mesure absolue des grandeurs, et nous appliquerons uniquement la dénomination de quantités aux quantités réelles positives ou négatives, c’est-à-dire aux nombres précédés des signes + ou −. De plus, nous regarderons les quantités comme destinées à exprimer des accroissements ou des diminutions ; en sorte qu’une grandeur donnée sera simplement représentée par un nombre, si l’on se contente de la comparer à une autre grandeur de même espèce prise pour unité, et par ce nombre précédé du signe + ou du signe −, si on la considère comme devant servir à l’accroissement ou à la diminution d’une grandeur fixe de la même espèce. Cela posé, le signe + ou − placé devant un nombre en modifiera la signification, à peu près comme un adjectif modifie celle du substantif. Nous appellerons valeur numérique d’une quantité le nombre qui en fait la base, quantités égales celles qui ont le même signe avec la même valeur numérique, et quantités opposées deux quantités égales quant à leurs valeurs numériques, mais affectées de signes contraires. En partant de ces principes, il est facile de rendre compte des diverses opérations que l’on peut faire subir aux quantités. Par exemple, deux quantités étant données, on pourra toujours en trouver une troisième qui, prise pour accroissement d’un nombre fixe, si elle est positive, et pour diminution dans le cas contraire, conduise au même résultat que les deux quantités données, employées l’une après l’autre à pareil usage. Cette troisième quantité, qui à elle seule produit le même effet que les deux autres, est ce qu’on appelle leur somme. Ainsi les deux quantités −10 et +7 ont pour somme −3, attendu qu’une diminution de 10 unités, jointe à une augmentation de 7 unités, équivaut à une diminution de 3 unités. Ajouter deux quantités, c’est former leur somme. La différence entre une première quantité et une seconde, c’est une troisième quantité qui, ajoutée à la seconde, reproduit la première. Enfin, on dit qu’une quantité est plus grande ou plus petite qu’une autre, suivant que la différence de la première à la seconde est positive ou négative. D’après cette définition, les quantités positives surpassent toujours les quantités négatives, et celles-ci doivent être considérées comme d’autant plus petites que leurs valeurs numériques sont plus grandes.

En Algèbre, on représente, non seulement les nombres, mais aussi les quantités, par des lettres. Comme on est convenu de ranger les nombres absolus dans la classe des quantités positives, on peut désigner la quantité positive qui a pour valeur numérique le nombre A, soit par +A, soit par A seulement, tandis que la quantité négative opposée se trouve représentée par −A. De même, dans le cas où la lettre a représente une quantité, on est convenu de regarder comme synonymes les deux expressions a et +a, et de représenter par −a la quantité opposée à +a. Ces remarques suffisent pour établir ce qu’on appelle la règle des signes (voir la Note I).

On nomme quantité variable celle que l’on considère comme devant recevoir successivement plusieurs valeurs différentes les unes des autres. On désigne une semblable quantité par une lettre prise ordinairement parmi les dernières de l’alphabet. On appelle au contraire quantité constante, et l’on désigne ordinairement par une des premières lettres de l’alphabet toute quantité qui reçoit une valeur fixe et déterminée. Lorsque les valeurs successivement attribuées à une même variable s’approchent indéfiniment d’une valeur fixe, de manière à finir par en différer aussi peu que l’on voudra, cette dernière est appelée la limite de toutes les autres. Ainsi, par exemple, un nombre irrationnel est la limite des diverses fractions qui en fournissent des valeurs de plus en plus approchées. En Géométrie, la surface du cercle est la limite vers laquelle convergent les surfaces des polygones inscrits, tandis que le nombre de leurs côtés croît de plus en plus, etc.

Lorsque les valeurs numériques successives d’une même variable décroissent indéfiniment, de manière à s’abaisser au-dessous de tout nombre donné, cette variable devient ce qu’on nomme un infiniment petit ou une quantité infiniment petite. Une variable de cette espèce a zéro pour limite.

Lorsque les valeurs numériques successives d’une même variable croissent de plus en plus, de manière à s’élever au-dessus de tout nombre donné, on dit que cette variable a pour limite l’infini positif, indiqué par le signe ∞, s’il s’agit d’une variable positive, et l’infini négatif, indiqué par la notation −∞, s’il s’agit d’une variable négative. Les infinis positif et négatif sont désignés conjointement sous le nom de quantités infinies.

Les quantités qui se présentent, dans le calcul, comme résultats d’opérations faites sur une ou plusieurs autres quantités constantes ou variables, peuvent être divisées en plusieurs espèces suivant la nature des opérations qui les produisent. C’est ainsi que l’on distingue, en Algèbre, les sommes et différences, les produits et quotients, les puissances et racines, les exponentielles et les logarithmes ; en Trigonométrie, les sinus et cosinus, sécantes et cosécantes, tangentes et cotangentes, et les arcs de cercle dont une ligne trigonométrique est donnée. Pour bien comprendre ce qui est relatif à ces dernières espèces de quantités, il est nécessaire de se rappeler les principes suivants.

Une longueur, comptée sur une ligne droite ou courbe, peut être, comme toute espèce de grandeurs, représentée soit par un nombre, soit par une quantité, savoir : par un nombre, lorsqu’on a simplement égard à la mesure de cette longueur, et par une quantité, c’est-à-dire par un nombre précédé du signe + ou −, lorsque l’on considère la longueur dont il s’agit comme portée, à partir d’un point fixe, sur la ligne donnée dans un sens ou dans un autre, pour servir soit à l’augmentation, soit à la diminution d’une autre longueur constante aboutissant à ce point fixe. Le point fixe dont il est ici question, et à partir duquel on doit porter les longueurs variables désignées par des quantités, est ce qu’on appelle l’origine de ces mêmes longueurs. Deux longueurs comptées à partir d’une origine commune, mais en sens contraires, doivent être représentées par des quantités de signes différents. On peut choisir à volonté le sens dans lequel on doit compter les longueurs désignées par des quantités positives ; mais, ce choix une fois fait, il faudra nécessairement compter dans le sens apposé les longueurs qui seront désignées par des quantités négatives.

Dans un cercle dont le plan est supposé vertical, on prend ordinairement pour origine des arcs l’extrémité du rayon tiré horizontalement de gauche à droite, et c’est en s’élevant au-dessus de ce point que l’on compte les arcs positifs, c’est-à-dire ceux que l’on désigne par des quantités positives. Dans le même cercle, lorsque le rayon se réduit à l’unité, le sinus d’un arc, c’est-à-dire la projection sur le diamètre vertical du rayon qui passe par l’extrémité de cet arc, se compte positivement de bas en haut et négativement en sens contraire, à partir du centre du cercle pris pour origine des sinus. La tangente se compte positivement dans le même sens que le sinus, mais à partir de l’origine des arcs et sur la verticale menée par cette origine. Enfin, la sécante se compte à partir du centre sur le rayon mené à l’extrémité de l’arc que l’on considère, et positivement dans le sens de ce rayon.

Souvent le résultat d’une opération effectuée sur une quantité peut avoir plusieurs valeurs différentes les unes des autres. Lorsque nous voudrons désigner indistinctement une quelconque de ces valeurs, nous nous servirons de notations dans lesquelles la quantité sera entourée de doubles traits ou de doubles parenthèses, et nous réserverons la notation ordinaire pour la valeur la plus simple ou celle qui paraîtra mériter davantage d’être remarquée. Ainsi, par exemple, a étant une quantité positive, la racine carrée de cette quantité aura deux valeurs numériquement égales, mais de signes contraires, dont l’une quelconque sera exprimée par la notation

numérique. À l’aide de ces conventions, on évite la confusion que pourrait entraîner l’emploi de signes dont la valeur n’aurait pas été déterminée d’une manière assez précise. Afin de lever à cet égard toute difficulté, je vais présenter ici le Tableau des notations dont nous ferons usage pour exprimer les résultats des opérations algébriques ou trigonométriques.

La somme de deux quantités sera indiquée à l’ordinaire par la juxtaposition de ces deux quantités, chacune d’elles étant exprimée par une lettre précédée du signe + ou −, que l’on pourra supprimer (si c’est le signe +) devant la première lettre seulement. Ainsi

désignera la somme des deux quantités +a, −b, équivalente à la différence des deux quantités +a, +b.

On indiquera l’égalité des deux quantités a et b par le signe = interposé entre elles, comme il suit, a=b,

et l’on exprimera que la première surpasse la seconde, c’est-à-dire que la différence a−b est positive, en écrivant

le produit des deux quantités +a,+b, et par

Soient maintenant m et n deux nombres entiers, A un nombre quelconque, et a, b deux quantités quelconques positives ou négatives. Am,A1n=An,A±mn,Ab

représenteront les quantités positives qu’on obtient en élevant le nombre A à des puissances respectivement marquées par les exposants

m,1n,±mn,b,

et

a±m

la quantité positive ou négative que produit l’élévation de la quantité a à la puissance ±m. Quant aux notations

((a))1n=an,((a))±mn

nous nous en servirons pour exprimer, non seulement les valeurs positives ou négatives, lorsqu’il en existe, des puissances de la quantité a marquées par les exposants

1n,±mn

mais encore les valeurs imaginaires de ces mêmes puissances (voir ci-après, Chap. VII, ce qu’on entend par expressions imaginaires). Il est bon d’observer que, si l’on désigne par A la valeur numérique de a, et si l’on suppose la fraction mn réduite à sa plus simple expression, la puissance

((a))mn

aura une seule valeur réelle positive ou négative, savoir

lorsque mn sera une fraction de dénominateur impair ; tandis qu’elle admettra les deux valeurs réelles dont on vient de parler, ou qu’elle

On peut faire une semblable remarque à l’égard de l’expression ((a))−mn

Dans le cas particulier où, la quantité a étant positive, on suppose mn=12 l’expression ((a))mn n’a que deux valeurs réelles l’une et l’autre, et données par la formule (2) ou, ce qui revient au même, par la formule (1).

Les notations l(B),L⁡(B),L′⁡(B),…

indiqueront les logarithmes réels du nombre B dans différents systèmes, tandis que chacune des suivantes

pourra servir à désigner, outre le logarithme réel de la quantité b, lorsqu’il existe, un quelconque des logarithmes imaginaires de cette même quantité (voir ci-après, Chap. IX, ce qu’on entend par logarithmes imaginaires).

En Trigonométrie

exprimeront respectivement le sinus, le cosinus, la tangente, la cotangente, la sécante, la cosécante, le sinus verse ou le cosinus verse de l’arc a, et les notations

indiqueront un quelconque des arcs qui ont la quantité a pour sinus, ou cosinus, ou tangente, ou cotangente, ou sécante, ou cosécante. Nous nous servirons des notations simples

suivantes

lorsque, parmi les arcs dont une ligne trigonométrique est égale a, nous voudrons désigner celui qui a la plus petite valeur numérique, ou, si ces arcs sont deux à deux égaux et de signes contraires, celui qui a la plus petite valeur positive. En conséquence,

indiqueront des arcs positifs ou négatifs, mais compris entre les limites

−π2,+π2,

π désignant la demi-circonférence dans le cercle qui a pour rayon l’unité, tandis que

arc cos⁡a,arc se´c⁡a indiqueront des arcs positifs compris entre les limites 0 et π.

En vertu des conventions que l’on vient d’établir, si l’on désigne par k un nombre entier arbitraire, on aura évidemment, pour des valeurs quelconques positives ou négatives de la quantité a,

On trouvera de plus, pour des valeurs positives de a,

et, pour des valeurs négatives de a,

Lorsqu’une quantité variable converge vers une limite fixe, il est souvent utile d’indiquer cette limite par une notation particulière ; c’est ce que nous ferons, en plaçant l’abréviation lim devant la quantité variable dont il s’agit. Quelquefois, tandis qu’une ou plusieurs variables convergent vers des limites fixes, une expression qui renferme ces variables converge à la fois vers plusieurs limites différentes les unes des autres. Nous indiquerons alors une quelconque de ces dernières limites à l’aide de doubles parenthèses placées à la suite de l’abréviation lim, de manière à entourer l’expression que l’on considère. Supposons, pour fixer les idées, qu’une variable positive ou négative représentée par x converge vers la limite o, et désignons par A un nombre constant : il sera facile de s’assurer que chacune des expressions lim⁡Ax,lim⁡sin⁡x a une valeur unique déterminée par l’équation lim⁡Ax=1 ou lim⁡sin⁡x=0, tandis que l’expression lim⁡((1x)) admet deux valeurs, savoir, +∞, −∞, et lim⁡((sin⁡1x)) une infinité de valeurs comprises entre les limites −1 et +1.

Nous allons terminer ces préliminaires en présentant, sur les quantités moyennes, plusieurs théorèmes dont la connaissance nous sera fort utile dans la suite de cet Ouvrage. On appelle moyenne entre plusieurs quantités données une nouvelle quantité comprise entre la plus petite et la plus grande de celles que l’on considère. D’après cette définition, il est clair qu’il existe une infinité de moyennes entre plusieurs quantités inégales, et que la moyenne entre plusieurs quantités égales se confond avec chacune d’elles. Cela posé, on établira facilement, ainsi qu’on peut le voir dans la Note II, les propositions suivantes :

Théorème I. — Soient b,b′,b″,… plusieurs quantités de même signe en nombre n, et a,a′,a″,… des quantités quelconques en nombre égal à celui des premières, La fraction a+a′+a″+…b+b′+b″+… sera moyenne entre les suivantes ab,a′b′,a″b″,…

Corollaire. — Si l’on suppose b=b′=b″=⋯=1, on conclura du théorème précédent que la quantité a+a′+a″+…n est moyenne entre les suivantes a,a′,a″,…. Cette espèce particulière de moyenne est ce qu’on nomme une moyenne arithmétique.

Théorème II. — Soient A,A′,A″,…;B,B′,B″,… deux suites de nombres pris à volonté, et formons avec ces deux suites, que nous supposons renfermer chacune un nombre n de termes, les racines AB,A′B′,A″B″,…; AA′A″…B+B′+B″… sera une nouvelle racine moyenne entre toutes les autres.

Corollaire. — Si l’on prend B=B′=B″=⋯=1, on trouvera que la quantité positive AA′A″…n est moyenne entre les suivantes A,A′,A″,…. Cette moyenne, d’une espèce particulière, est celle que l’on nomme moyenne géométrique.

Théorème III. — Les mêmes choses étant posées que dans le théorème I, si α,α′,α″,… désignent encore des quantités de même signe, la fraction αa+α′a′+α″a″+⋯αb+α′b′+α″b″+⋯ sera moyenne entre les suivantes aba′b′,a″b″,….

Corollaire. — Si l’on suppose b=b′=b″=⋯=1, on conclura du théorème précédent que la somme aα+a′α′+a″α″+⋯ est équivalente au produit de α+α′+α″+⋯ par une moyenne entre les quantités a,a′,a″,….

Pour abréger, lorsque nous voudrons désigner une moyenne entre plusieurs quantités a,a′,a″,…, nous nous servirons de la notation M⁡(a,a′,a″,…)

Cela posé, les théorèmes qui précèdent et leurs corollaires se trouveront compris dans les formules

Dans ces formules,

a,a′,a″,…;b,b′,b″…;α,α′,α″,… représenteront trois suites de quantités, et A,A′,A″,…;B,B′,B″,… deux suites de nombres formées chacune de n termes différents. La troisième suite est, ainsi que la seconde, uniquement composée de quantités de même signe.

La notation que nous venons d’adopter fournit le moyen d’exprimer qu’une quantité est comprise entre deux limites données. En effet, toute quantité comprise entre les limites a,b étant une moyenne entre ces mêmes limites, on pourra la désigner par M⁡(a,b). Ainsi, par exemple, toute quantité positive pourra être représentée par M⁡(0,∞), toute quantité négative par M⁡(−∞,0), et toute quantité réelle par M⁡(−∞,+∞). Lorsque nous voudrons indiquer indistinctement une quelconque des quantités renfermées entre les limites a et b, nous doublerons les parenthèses, et nous écrirons M⁡((a,b)) Par exemple, si l’on suppose que la variable x converge vers zéro, on aura lim⁡((sin⁡1x))=M⁡((−1,+1)), attendu que l’expression lim⁡((sin⁡1x)) admettra une infinité de valeurs comprises entre les valeurs extrêmes −1 et +1.

‌

## Chapitre I

### PREMIÈRE PARTIE.ANALYSE ALGÉBRIQUE.

#### CHAPITRE I.DES FONCTIONS RÉELLES.

##### § I. — Considérations générales sur les fonctions.

Lorsque des quantités variables sont tellement liées entre elles que, la valeur de l’une d’elles étant donnée, on puisse en conclure les valeurs de toutes les autres, on conçoit d’ordinaire ces diverses quantités exprimées au moyen de l’une d’entre elles, qui prend alors le nom de variable indépendante ; et les autres quantités exprimées au moyen de la variable indépendante sont ce qu’on appelle des fonctions de cette variable.

Lorsque des quantités variables sont tellement liées entre elles que, les valeurs de quelques-unes étant données, on puisse en conclure celles de toutes les autres, on conçoit ces diverses quantités exprimées au moyen de plusieurs d’entre elles, qui prennent alors le nom de variables indépendantes ; et les quantités restantes, exprimées au moyen des variables indépendantes, sont ce qu’on appelle des fonctions de ces mêmes variables.

Les diverses expressions que fournissent l’Algèbre et la Trigonométrie, lorsqu’elles renferment des variables considérées comme indépendantes, sont autant de fonctions de ces mêmes variables. Ainsi, par exemple,

L⁡(x),sin⁡x,… sont des fonctions de la variable x; x+y,xy,xyz,… des fonctions des variables x et y ou x, y et z,….

Lorsque des fonctions d’une ou de plusieurs variables se trouvent, comme dans les exemples précédents, immédiatement exprimées au moyen de ces mêmes variables, elles sont nommées fonctions explicites. Mais, lorsqu’on donne seulement les relations entre les fonctions et les variables, c’est-à-dire les équations auxquelles ces quantités doivent satisfaire, tant que ces équations ne sont pas résolues algébriquement, les fonctions, n’étant pas exprimées immédiatement au moyen des variables, sont appelées fonctions implicites. Pour les rendre explicites, il suffit de résoudre, lorsque cela se peut, les équations qui les déterminent. Par exemple, y étant une fonction implicite de x déterminée par l’équation L⁡(y)=x, si l’on nomme A la base du système de logarithmes que l’on considère, la même fonction, devenue explicite par la résolution de l’équation donnée, sera y=Ax.

Lorsqu’on veut désigner une fonction explicite d’une seule variable x ou de plusieurs variables x,y,z,…, sans déterminer la nature de cette fonction, on emploie l’une des notations f(x),F⁡(x),φ(x),χ(x),ψ(x),ω(x),…, f(x,y,z,…),F⁡(x,y,z,…),φ(x,y,z,…),….

Pour qu’une fonction d’une seule variable soit complètement déterminée, il est nécessaire et il suffit que de chaque valeur particulière attribuée à la variable on puisse déduire la valeur correspondante de la fonction. Quelquefois, pour chaque valeur de la variable, la fonction donnée en obtient plusieurs différentes les unes des autres. Conformément aux conventions adoptées dans les préliminaires, nous désignerons d’ordinaire ces valeurs multiples d’une fonction par des notations dans lesquelles la variable sera entourée de doubles traits ou de doubles parenthèses. Ainsi, par exemple, arc sin⁡((x)) indiquera un quelconque des arcs qui ont x pour sinus ; x=±x l’une quelconque des deux racines carrées de la variable x supposée positive, etc.

##### § II. — Des fonctions simples.

Parmi les fonctions d’une variable x, on appelle simples celles qui résultent d’une seule opération effectuée sur cette variable. Les fonctions simples que l’on considère ordinairement en Analyse sont en très petit nombre, et se rapportent les unes à l’Algèbre, les autres à la Trigonométrie. L’addition et la soustraction, la multiplication et la division, l’élévation aux puissances et l’extraction des racines, enfin la formation des exponentielles et des logarithmes produisent les fonctions simples qui se rapportent à l’Algèbre. En conséquence, si l’on désigne par A un nombre constant, et par a=±A une quantité constante, les fonctions algébriques simples de la variable x seront

a+x,a−x,ax,ax,xa,Ax,L⁡(x). Nous ne tenons pas ici compte des racines, parce qu’on peut toujours les ramener aux puissances. Quant aux fonctions simples qui se rapportent à la Trigonométrie, on pourrait en compter un grand nombre, si l’on rangeait parmi les fonctions simples toutes les lignes trigonométriques et les arcs qui correspondent à ces mêmes lignes ; mais nous les réduirons aux quatre suivantes sin⁡x,cos⁡x, arc sin⁡x,arc cos⁡x, et nous mettrons au nombre des fonctions composées les autres lignes trigonométriques tang⁡x,se´c⁡x,… avec les arcs correspondants arc tang x,arc se´c x,…, attendu que ces dernières lignes peuvent toujours être exprimées par le moyen du sinus et du cosinus. Nous pourrions même, à la rigueur, réduire les deux fonctions simples sin⁡x et cos⁡x à une seule, puisqu’elles sont liées entre elles par l’équation sin2x+cos2x=1 ; mais l’emploi de ces deux fonctions est si fréquent, qu’il est utile de les conserver toutes deux à la fois dans le calcul comme fonctions simples.

##### § III. — Des fonctions composées.

Les fonctions qui se déduisent d’une variable à l’aide de plusieurs opérations prennent le nom de fonctions composées ; et l’on distingue parmi ces dernières les fonctions de fonctions qui résultent de plusieurs opérations successives, la première opération étant effectuée sur la variable, et chacune des autres sur le résultat de l’opération précédente. En vertu de ces définitions, xx,xx,lxx,… sont des fonctions composées de la variable x ; et l(sin⁡x),l(cos⁡x),… des fonctions de fonctions, dont chacune résulte de deux opérations successives.

Les fonctions composées se distinguent les unes des autres par la nature des opérations qui les produisent. Il semble que l’on devrait nommer fonctions algébriques toutes celles que fournissent les opérations de l’Algèbre ; mais on a réservé particulièrement ce nom à celles que l’on forme en n’employant que les premières opérations algébriques, savoir, l’addition et la soustraction, la multiplication et la division, enfin l’élévation à des puissances fixes ; et, dès qu’une fonction renferme des exposants variables ou des logarithmes, elle prend le nom de fonction exponentielle ou logarithmique.

Les fonctions que l’on nomme algébriques se divisent en fonctions rationnelles et fonctions irrationnelles. Les fonctions rationnelles sont celles dans lesquelles la variable ne se trouve élevée qu’à des puissances entières. On appelle, en particulier, fonction entière tout polynôme qui ne renferme que des puissances entières de la variable, par exemple, a+bx+cx2+…, et fonction fractionnaire on fraction rationnelle le quotient de deux semblables polynômes. Le degré d’une fonction entière de x est l’exposant de la plus haute puissance de x dans cette même fonction. La fonction entière du premier degré, savoir a+bx s’appelle aussi fonction linéaire, parce que, dans l’application à la Géométrie, on s’en sert pour représenter l’ordonnée d’une ligne droite. Toute fonction entière ou fractionnaire est par cela même rationnelle, et toute autre espèce de fonction algébrique est irrationnelle.

Les fonctions que produisent les opérations de la Trigonométrie sont désignées sous le nom de fonctions trigonométriques ou circulaires.

Les divers noms que l’on vient d’attribuer aux fonctions composées d’une seule variable s’appliquent également aux fonctions de plusieurs variables, lorsque ces dernières fonctions jouissent, par rapport à chacune des variables qu’elles renferment, des propriétés que supposent les noms dont il s’agit. Ainsi, par exemple, tout polynôme qui ne contiendra que des puissances entières des variables x,y,z,…, sera une fonction entière de ces variables. On appelle degré de cette fonction entière la somme des exposants des variables dans le terme où cette somme est la plus grande. Une fonction entière du premier degré, telle que a+bx+cy+dz+…, prend le nom de fonction linéaire.

‌

## Chapitre II

#### CHAPITRE II.

##### § I. — Des quantités infiniment petites et infiniment grandes.

On dit qu’une quantité variable devient infiniment petite, lorsque sa valeur numérique décroît indéfiniment de manière à converger vers la limite zéro. Il est bon de remarquer à ce sujet qu’on ne doit pas confondre un décroissement constant avec un décroissement indéfini. La surface d’un polygone régulier circonscrit à un cercle donné décroît constamment à mesure que le nombre des côtés augmente, mais non pas indéfiniment, puisqu’elle a pour limite la surface du cercle. De même encore, une variable qui n’admettrait pour valeurs successives que les différents termes de la suite

prolongée à l’infini, décroîtrait constamment, mais non pas indéfiniment, puisque ses valeurs successives convergeraient vers la limite 1. Au contraire, une variable qui n’aurait pour valeurs successives que les différents termes de la suite

prolongée à l’infini, ne décroîtrait pas constamment, puisque la différence entre deux termes consécutifs de cette suite est alternativement positive et négative ; et, néanmoins, elle décroîtrait indéfiniment, puisque sa valeur finirait par s’abaisser au-dessous de tout nombre donné. On dit qu’une quantité variable devient infiniment grande, lorsque sa valeur numérique croit indéfiniment de manière à converger vers la limite ∞. Il est encore essentiel d’observer ici qu’on ne doit pas confondre une variable qui croit indéfiniment avec une variable qui croit constamment. La surface d’un polygone régulier inscrit à un cercle donné croit constamment, mais non pas indéfiniment, à mesure que le nombre des côtés augmente. Les termes de la suite naturelle des nombres entiers

croissent constamment et indéfiniment.

Les quantités infiniment petites et infiniment grandes jouissent de plusieurs propriétés, qui conduisent à la solution de questions importantes, et que je vais exposer en peu de mots.

Soit α une quantité infiniment petite, c’est-à-dire une variable dont la valeur numérique décroisse indéfiniment. Lorsque dans un même calcul on fait entrer les diverses puissances entières de \alpha, savoir

ces diverses puissances sont respectivement désignées sous le nom d’infiniment petits du premier, du second, du troisième ordre, etc. En général, on appelle infiniment petit du premier ordre toute quantité variable dont le rapport avec α converge, tandis que la valeur numérique de α diminue, vers une limite finie différente de zéro ; infiniment petit du second ordre toute quantité variable avec α, et dont le rapport avec α2 converge vers une limite finie différente de zéro, etc. Cela posé, si l’on désigne par k une quantité finie différente de zéro, et par ε un nombre variable qui décroisse indéfiniment avec la valeur numérique de α, la forme générale des quantités infiniment petites du premier ordre sera

enfin la forme générale des infiniment petits de l’ordre n (n représentant un nombre entier) sera

On peut facilement établir, à l’égard de ces divers ordres de quantités infiniment petites, les théorèmes suivants :

Théorème I. — Si l’on compare l’un à l’autre deux infiniment petits d’ordres différents, pendant que tous les deux convergeront vers la limite zéro, celui qui est de l’ordre le plus éleve finira par obtenir constamment la plus petite valeur numérique.

Démonstration. — Soient, en effet,

deux infiniment petits, l’un de l’ordre n, l’autre de l’ordre n′, et supposons n′>n; le rapport entre le second de ces infiniment petits et le premier, savoir

convergera indéfiniment avec α vers la limite zéro, ce qui ne peut avoir lieu qu’autant que la valeur numérique du second finit par devenir constamment inférieure à celle du premier.

Théorème II. — Un infiniment petit de l’ordre n, c’est-à-dire de la forme

change de signe avec α toutes les fois que n est un nombre impair, et conserve pour de très petites valeurs numériques de α le même signe que la quantité k, lorsque n est un nombre pair.

Démonstration. — En effet, dans la première hypothèse, αn change de signe avec α, et, dans la seconde, αn est toujours positif. De plus, le signe du produit k(1±ε) est le même que celui de k, lorsque ε est très petit.

Théorème III. — La somme de plusieurs infiniment petits des ordres

(n′,n″,… désignant des nombres supérieurs à n) est un nouvel infiniment petit de l’ordre n.

Démonstration. — En effet,

ε1 étant un nombre qui converge avec α vers la limite zéro.

Des principes qu’on vient d’énoncer on déduit aisément, comme on va le voir, plusieurs propositions remarquables qui se rapportent à des polynomes ordonnés suivant les puissances ascendantes d’une quantité infiniment petite α.

Théorème IV. — Tout polynôme ordonné suivant les puissances ascendantes de \alpha, par exemple

ou, plus généralement,

(les nombres n,n′,n″,…, formant une suite croissante), finit par être, pour de très petites valeurs numériques de α, constamment de même signe que son premier terme

Démonstration. — En effet, la somme faite du second terme et de ceux qui le suivent est, dans le premier cas, un infiniment petit du premier ordre, dont la valeur numérique finit par être inférieure à celle de la quantité finie a, et, dans le second cas, un infiniment petit de l’ordre n′, qui finit par obtenir constamment une valeur numérique inférieure à celle d’un infiniment petit de l’ordre n.

Théorème V. — Lorsque, dans le polynôme

ordonné suivant les puissances ascendantes de α, le degré n′ du second terme est un nombre impair, ce polynôme, pour de très petites valeurs numériques de α, est tantôt supérieur et tantôt inférieur à son premier terme aαn, suivant que la variable α et le coefficient b sont de même signe ou de signes contraires.

Démonstration. — En effet, dans l’hypothèse admise, la somme des termes qui suivent le premier, savoir

sera, pour de très petites valeurs numériques de α, de même signe que chacun des deux produits bαn′,bα.

Théorème VI. — Lorsque, dans le polynôme

ordonné suivant les puissances ascendantes de α, le degré n′ du second terme est un nombre pair, ce polynôme, pour de très petites valeurs numériques de α, finit par devenir constamment supérieur à son premier terme, toutes les fois que b est positif, et constamment inférieur, toutes les fois que b est négatif.

Démonstration. — En effet, dans l’hypothèse admise, la somme des termes qui suivent le premier aura, pour de très petites valeurs numériques de α, le signe du produit bαn′, et, par suite, le signe de b.

Corollaire. — En supposant, dans le théorème qui précède, n=0, on obtiendra la proposition suivante :

Théorème VII. — Si, dans le polynôme

ordonné suivant les puissances ascendantes de α, n′ désigne un nombre pair ; parmi les valeurs de ce polynôme correspondantes à des valeurs infiniment petites de α, celle qui correspond à α=0, c’est-à-dire a, sera toujours la plus petite, lorsque b sera positif, et la plus grande, lorsque b sera négatif.

Cette valeur particulière du polynôme, plus grande ou plus petite que toutes les valeurs voisines, est ce qu’on appelle un maximum ou un minimum.

Les propriétés des quantités infiniment petites étant établies, on en déduit les propriétés analogues des quantités infiniment grandes, en observant que toute quantité variable de cette dernière espèce peut être représentée par 1α, α désignant une quantité infiniment petite. Ainsi, par exemple, lorsque, dans le polynôme

ordonné suivant les puissances descendantes de la variable x, cette variable devient infiniment grande ; en la mettant sous la forme 1α, on réduit le polynôme dont il s’agit à

et l’on reconnaît alors immédiatement que, pour de très petites valeurs numériques de α, ou, ce qui revient au même, pour de très grandes valeurs numériques de x, ce polynôme est de même signe que son premier terme

Comme cette remarque subsiste dans le cas même où quelques-unes des quantités b,c,…,h,k se réduisent à zéro, il en résulte qu’on peut énoncer le théorème suivant :

Théorème VIII. — Lorsque, dans un polynôme ordonné suivant les puissances descendantes de la variable x, on fait croître indéfiniment la valeur numérique de cette variable, le polynôme finit par être constamment de même signe que son premier terme.

Parmi les objets qui se rattachent à la considération des infiniment petits, on doit placer les notions relatives à la continuité ou à la discontinuité des fonctions. Examinons d’abord sous ce point de vue les fonctions d’une seule variable.

Soit f(x) une fonction de la variable x, et supposons que, pour chaque valeur de x intermédiaire entre deux limites données, cette fonction admette constamment une valeur unique et finie. Si, en partant d’une valeur de x comprise entre ces limites, on attribue à la variable x un accroissement infiniment petit α, la fonction elle-même recevra pour accroissement la différence

qui dépendra en même temps de la nouvelle variable α et de la valeur de x. Cela posé, la fonction f(x) sera, entre les deux limites assignées à la variable x, fonction continue de cette variable, si, pour chaque valeur de x intermédiaire entre ces limites, la valeur numérique de la différence

décroît indéfiniment avec celle de α. En d’autres termes, la fonction f(x) restera continue par rapport à x entre les limites données, si, entre ces limites, un accroissement infiniment petit de la variable produit toujours un accroissement infiniment petit de la fonction elle-même.

On dit encore que la fonction f(x) est, dans le voisinage d’une valeur particulière attribuée à la variable x, fonction continue de cette variable, toutes les fois qu’elle est continue entre deux limites de x, même très rapprochées, qui renferment la valeur dont il s’agit.

Enfin, lorsqu’une fonction f(x) cesse d’être continue dans le voisinage d’une valeur particulière de la variable x, on dit qu’elle devient alors discontinue et qu’il y a pour cette valeur particulière solution de continuité.

D’après ces explications, il sera facile de reconnaître entre quelles limites une fonction donnée de la variable x est continue par rapport à cette variable. Ainsi, par exemple, la fonction sin⁡x, admettant pour chaque valeur particulière de la variable x une valeur unique et finie, sera continue entre deux limites quelconques de cette variable, attendu que la valeur numérique de sin⁡(12α), et par suite celle de la différence

décroissent indéfiniment avec celle de α, quelle que soit d’ailleurs la valeur finie que l’on attribue à x. En général, si l’on envisage sous le rapport de la continuité les onze fonctions simples que nous avons considérées ci-dessus (Chap. I, § II), savoir

on trouvera que chacune de ces fonctions reste continue entre deux limites finies de la variable x, toutes les fois que, étant constamment réelle entre ces deux limites, elle ne devient pas infinie dans l’intervalle.

Par suite, chacune de ces fonctions sera continue dans le voisinage d’une valeur finie attribuée à la variable x, si cette valeur finie se trouve comprise :

enfin

Il est bon d’observer que, dans le cas où l’on suppose a=±m (m désignant un nombre entier), la fonction simple

est toujours continue dans le voisinage d’une valeur finie de la variable x, pourvu que cette valeur soit comprise :

Parmi les onze fonctions que l’on vient de citer, deux seulement deviennent discontinues pour une valeur de x comprise dans l’intervalle des limites entre lesquelles ces mêmes fonctions restent réelles. Les deux fonctions dont il s’agit sont

L’une et l’autre deviennent infinies, et par conséquent discontinues, pour x=0.

Soit maintenant

une fonction de plusieurs variables x,y,z,…, et supposons que, dans le voisinage de valeurs particulières X,Y,Z,… attribuées à ces variables, f(x,y,z,…) soit à la fois fonction continue de x, fonction continue de y, fonction continue de z,…. On prouvera aisément que, si l’on désigne par α,β,γ,… des quantités infiniment petites, et si l’on attribue à x,y,z,… les valeurs X,Y,Z,… ou des valeurs très voisines, la différence

sera elle-même infiniment petite. En effet, il est clair que, dans l’hypothèse précédente, les valeurs numériques des différences

. . . . . . . . . . . . . . . . . . . . . . . . .

décroîtront indéfiniment avec celles des quantités variables α,β,γ,…, savoir, la valeur numérique de la première différence avec la valeur numérique de α, celle de la seconde différence avec la valeur numérique de β, celle de la troisième avec la valeur numérique de γ, et ainsi de suite. On doit en conclure que la somme de toutes ces différences, savoir

convergera vers la limite zéro, si α,β,γ,… convergent vers cette même limite. En d’autres termes,

aura pour limite

La proposition qu’on vient de démontrer subsiste évidemment dans le cas même où l’on établirait entre les nouvelles variables α,β,γ,… certaines relations. Il suffit que ces relations permettent aux nouvelles variables de converger toutes en même temps vers la limite zéro.

Lorsque, dans la même proposition, on remplace x,y,z,… par X,Y,Z,…, et x+α,y+β,z+γ,… par x,y,z,…, on obtient l’énoncé suivant :

Théorème I. — Si les variables x,y,z,… ont pour les quantités fixes et déterminées X,Y,Z,…, limites respectives et que la fonction f(x,y,z,…) soit continue par rapport à chacune des variables x,y,z,… dans le voisinage du système des valeurs particulières

f(x,y,z,…) aura pour limite f(X,Y,Z,…).

Comme, dans ce second énoncé, les variables α,β,γ,… se trouvent remplacées par x−X,y−Y,z−Z,…, les relations qu’on pouvait établir, dans le premier énoncé, entre α,β,γ,…, pourront être établies, dans le second, entre les quantités x−X,y−Y,z−Z; et il en résulte que la fonction f(x,y,z,…) aura pour limite f(X,Y,Z,…), dans le cas même où les variables x,y,z,… seraient assujetties à certaines relations, pourvu que ces relations leur permettent de s’approcher indéfiniment des limites X,Y,Z,….

Supposons, pour fixer les idées, que x,y,z,… soient fonctions d’une même variable t considérée comme indépendante, et continues par rapport à cette variable dans le voisinage de la valeur particulière

Si l’on fait, pour plus de commodité,

u sera ce qu’on appelle une fonction composée de la variable t ; et, si

désignent respectivement ce que deviennent

dans le cas où l’on suppose t=T, il est clair, d’une part, qu’une valeur de t très voisine de T fournira pour u une valeur unique et finie ; d’autre part, qu’il suffira de faire converger t vers la limite T, pour que les variables x,y,z,… convergent vers les limites X,Y,Z,…, et, par suite, la fonction u=f(x,y,z,…) vers la limite U=f(X,Y,Z,…). On prouverait absolument de la même manière que, si l’on attribue à t une valeur très voisine de T, la valeur correspondante de la fonction u sera la limite de laquelle cette fonction s’approchera indéfiniment, tandis que t convergera vers la valeur donnée ; et l’on doit conclure que u sera fonction continue de t dans le voisinage de t=T. On peut donc énoncer le théorème suivant :

Théorème II. — Désignons par

plusieurs fonctions de la variable t, qui soient continues par rapport à cette variable dans le voisinage de la valeur particulière t=T. Soient, de plus.

les valeurs particulières de x,y,z,… correspondantes à t=T; et supposons que, dans le voisinage de ces valeurs particulières, la fonction

soit en même temps continue par rapport à x, continue par rapport à y, continue par rapport à z,…; u, considérée comme une fonction de t, sera encore continue par rapport à t dans le voisinage de la valeur particulière t=T.

Si, dans le théorème précédent, on réduit les quantités variables x,y,z,… à une seule, x, on obtiendra un nouveau théorème, qu’on peut énoncer comme il suit :

Théorème III.. — Supposons que, dans l’équation

la variable x soit fonction d’une autre variable t. Concevons de plus que la variable x soit fonction continue de t dans le voisinage de la valeur particulière t=T, et u fonction continue de x dans le voisinage de la valeur particulière x=X correspondante à t=T. La quantité u, considérée comme fonction de t, sera encore continue par rapport à cette variable dans le voisinage de la valeur particulière t=T.

Supposons, par exemple,

a désignant une quantité constante, et n un nombre entier. On conclura du théorème III que

est, entre des limites quelconques de la variable t, fonction continue de cette variable.

De même, si l’on fait

on conclura du théorème II que la fonction

est continue par rapport à t dans le voisinage d’une valeur finie quelconque de cette variable, toutes les fois que la valeur dont il s’agit n’est pas comprise dans la formule

k désignant un nombre entier ; c’est-à-dire toutes les fois qu’à cette valeur de t correspond une valeur finie de tang⁡t. Au contraire, la fonction tang⁡t admettra une solution de continuité, en devenant infinie, pour chacune des valeurs de t comprises dans la formule précédente.

Supposons encore

u=a+bt+ct2+⋯

est elle-même continue par rapport à t entre des limites quelconques. Par suite, comme t=0 donne a=a, si l’on fait converger t vers la limite zéro, la fonction u convergera vers la limite a et finira par obtenir le même signe que cette limite, ce qui s’accorde avec le théorème IV du § I.

Une propriété remarquable des fonctions continues d’une seule variable, c’est de pouvoir servir à représenter en Géométrie les ordonnées de lignes continues droites ou courbes. De cette remarque on déduit facilement la proposition suivante :

Théorème IV. — Si la fonction f(x) est continue par rapport à la variable x entre les limites x=x0, x=X, et que l’on désigne par b une quantité intermédiaire entre f(x0) et f(X), on pourra toujours satisfaire à l’équation

par une ou plusieurs valeurs réelles de x comprises entre x0 et X.

Démonstration. — Pour établir la proposition précédente, il suffit de faire voir que la courbe qui a pour, équation

rencontrera une ou plusieurs fois la droite qui a pour équation

dans l’intervalle compris entre les ordonnées qui correspondent aux abscisses x0 et X; or c’est évidemment ce qui aura lieu dans l’hypothèse admise. En effet, la fonction f(x) étant continue entre les limites x=x0, x=X, la courbe qui a pour équation y=f(x) et qui passe 1o par le point correspondant aux coordonnées x0,f(x0), 2o par le point correspondant aux coordonnées X et f(X), sera continue entre ces deux points ; et, comme l’ordonnée constante b de la droite qui a pour équation y=b se trouve comprise entre les ordonnées f(x0), f(X) des deux points que l’on considère, la droite passera nécessairement entre ces deux points, ce qu’elle ne peut faire sans rencontrer dans l’intervalle la courbe ci-dessus mentionnée.

On peut, au reste, comme on le fera dans la Note III, démontrer le théorème IV par une méthode directe et purement analytique, qui a même l’avantage de fournir la résolution numérique de l’équation

Lorsque, pour un système de valeurs attribuées aux variables qu’elle renferme, une fonction d’une ou de plusieurs variables n’admet qu’une seule valeur, cette valeur unique se déduit ordinairement de la définition même de la fonction. S’il se présente un cas particulier dans lequel la définition donnée ne puisse plus fournir immédiatement la valeur de la fonction que l’on considère, on cherche la limite ou les limites vers lesquelles cette fonction converge, tandis que les variables s’approchent indéfiniment des valeurs particulières qui leur sont assignées ; et, s’il existe une ou plusieurs limites de cette espèce, elles sont regardées comme autant de valeurs de la fonetion dans l’hypothèse admise. Nous nommerons valeurs singulières de la fonction proposée celles qui se trouvent déterminées comme on vient de le dire. Telles sont, par exemple, celles qu’on obtient en attribuant aux variables des valeurs infinies, et souvent aussi celles qui correspondent à des solutions de continuité. La recherche des valeurs singulières des fonctions est une des questions les plus importantes et les plus délicates de l’Analyse : elle offre plus ou moins de difficultés, suivant la nature des fonctions et le nombre des variables qu’elles renferment.

Si d’abord on considère les fonctions simples d’une seule variable, on trouvera qu’il est facile de fixer leurs valeurs singulières. Ces valeurs correspondent toujours à l’une des trois hypothèses

et sont respectivement

La notation M((−1,+1)) désigne ici, comme dans les préliminaires, une quelconque des quantités moyennes entre les deux limites

Il est bon d’observer que, dans le cas où l’on suppose a=±m, m désignant un nombre entier, la fonction simple

admet constamment trois valeurs singulières, savoir :

Considérons maintenant les fonctions composées d’une seule variable x. Quelquefois il est aisé de trouver leurs valeurs singulières. Ainsi, par exemple, si l’on désigne par k un nombre entier quelconque, on reconnaîtra sans peine que la fonction composée

a ses valeurs singulières comprises dans les trois formules

tandis que les valeurs singulières de la fonction inverse

sont respectivement

Mais souvent aussi de semblables questions présentent de véritables difficultés. Par exemple, on n’aperçoit pas immédiatement comment on peut déterminer la valeur singulière de la fonction

lorsqu’on prend x=∞. Pour donner une idée des méthodes qui conduisent à la solution des questions de cette espèce, je vais établir ici deux théorèmes à l’aide desquels on peut, dans un grand nombre de cas, déterminer les valeurs singulières que reçoivent les deux fonctions

lorsqu’on y suppose x=∞.

Théorème I. — Si, pour des valeurs croissantes de x, la différence

converge vers une certaine limite k, la fraction

convergera en même temps vers la même limite.

Démonstration. — Supposons d’abord que la quantité k ait une valeur finie, et désignons par ε un nombre aussi petit que l’on voudra. Puisque des valeurs croissantes de x font converger la différence

vers la limite k, on pourra donner au nombre h une valeur assez considérable pour que, x étant égal ou supérieur à h, la différence dont il s’agit soit constamment comprise entre les limites

Cela posé, si l’on désigne par n un nombre entier quelconque, chacune des quantités

et, par suite, leur moyenne arithmétique, savoir

se trouvera comprise entre les limites k−ε, k+ε. On aura donc

α étant une quantité comprise entre les limites −ε,+ε. Soit maintenant

L’équation précédente deviendra

et l’on en conclura

De plus, pour faire croître indéfiniment la valeur de x, il suffira de faire croître indéfiniment le nombre entier n sans changer la valeur de h. Supposons, en conséquence, que dans l’équation (2) on considère h comme une quantité constante, et x comme une quantité variable qui converge vers la limite. Les quantités

renfermées dans le second membre, convergeront vers la limite zéro. et le second membre lui-même vers une limite de la forme

α étant toujours compris entre −ε et +ε. Par suite, le rapport

aura pour limite une quantité comprise entre k−ε et k+ε. Cette conclusion devant subsister, quelle que soit la petitesse du nombre ε, il en résulte que la limite en question sera précisément la quantité k. En d’autres termes, on aura

Supposons, en second lieu, k=∞. En désignant alors par H un nombre aussi grand que l’on voudra, on pourra toujours attribuer au nombre h une valeur assez considérable, pour que, x étant égal ou supérieur à h, la différence

qui converge vers la limite ∞, devienne constamment supérieure à H; et, en raisonnant comme ci-dessus, on établira la formule

Si maintenant on pose h+n=x, on trouvera, au lieu de l’équation (2), la formule suivante

de laquelle on conclura, en faisant converger x vers la limite ∞,

La limite du rapport

Supposons enfin k=−∞. Pour ramener ce dernier cas au précédent, il suffira d’observer que, la différence

avant pour limite −∞, la suivante

aura pour limite +∞. On en conclura que la limite de −f(x)x est égale à +∞, et par suite celle de f(x)x à −∞.

Corollaire I. — Pour montrer une application du théorème précédent, supposons

L étant la caractéristique des logarithmes dans un système dont la base surpasse l’unité. On trouvera

et, par suite,

On peut donc affirmer que, x venant à croître indéfiniment, le rapport

convergera vers la limite zéro ; et il en résulte que, dans un système dont la base est supérieure à l’unité, les logarithmes des nombres croissent beaucoup moins rapidement que les nombres eux-mêmes.

Corollaire II. — Supposons, en second lieu,

et, par suite,

On peut donc affirmer que, x venant à croître indéfiniment, le rapport

converge vers la limite ∞, et il en résulte que l’exponentielle Ax, lorsque le nombre A surpasse l’unité, finit par croître beaucoup plus rapidement que la variable x.

Corollaire III. On doit observer, au reste, qu’il n’y a lieu à chercher par le théorème I la valeur du rapport

correspondante à x=∞, que dans le cas où la fonction f(x) devient infinie avec la variable x. Si cette fonction restait finie pour x=∞, le rapport f(x)x aurait évidemment zéro pour limite.

Je passe au théorème qui sert à déterminer dans plusieurs cas la valeur de

pour x=∞. Voici en quoi il consiste :

Théorème II. — Si, la fonction f(x) étant positive pour de très grandes valeurs de x, le rapport

converge, tandis que x croît indéfiniment, vers la limite k, l’expression

convergera en même temps vers la même limite.

Démonstration. — Supposons d’abord que la quantité k, nécessairement positive, ait une valeur finie, et désignons par ε un nombre aussi petit que l’on voudra. Puisque des valeurs croissantes de x font converger le rapport

vers la limite k, on pourra donner au nombre h une valeur assez considérable pour que, x étant égal ou supérieur à h, le rapport dont il s’agit soit constamment compris entre les limites

Cela posé, si l’on désigne par n un nombre entier quelconque, chacune des quantités

et, par suite, leur moyenne géométrique, savoir

se trouvera comprise entre les limites k−ε,k+ε. On aura donc

α étant une quantité comprise entre les limites −ε,+ε. Soit maintenant

L’équation précédente deviendra

et l’on en conclura

renfermées dans le second membre, convergeront vers la limite 1, et le second membre lui-même vers une limite de la forme

α étant toujours compris entre −ε et +ε. Par suite, l’expression

aura pour limite une quantité comprise entre k−ε et k+ε. Cette conclusion devant subsister, quelle que soit la petitesse du nombre ε, il en résulte que la limite en question sera précisément la quantité k. En d’autres termes, on aura

Supposons, en second lieu, la quantité k infinie, c’est-à-dire, puisque cette quantité est positive, k=∞. En désignant alors par H un nombre aussi grand que l’on voudra, on pourra toujours attribuer au nombre h une valeur assez considérable pour que, x étant égal ou supérieur à h, le rapport

qui converge vers la limite ∞, devienne constamment supérieur à H; et, en raisonnant comme ci-dessus, on établira la formule

de laquelle on conclura, en faisant converger x vers la limite ∞,

La limite de l’expression

sera donc supérieure au nombre H, quelque grand qu’il soit. Cette limite, supérieure à tout nombre assignable, ne peut être que l’infini positif.

Nota. — On pourrait facilement démontrer l’équation (6), en cherchant par le théorème I la limite vers laquelle converge le logarithme

et repassant ensuite des logarithmes aux nombres.

Corollaire I. Pour donner une application du théorème II, supposons

on aura

et, par suite, en passant aux limites,

Donc, si l’on fait croître indéfiniment la variable x, la fonction

convergera vers la limite 1.

Corollaire II. — Soit, en second lieu,

en sorte que P désigne un polynôme en x du degré n. On trouvera

et, en passant aux limites,

Si donc P représente un polynôme entier quelconque, P1x aura pour limite 1.

Corollaire III. — Soit enfin

On trouvera

et, en passant aux limites,

Par suite, [L⁡(x)]1x a encore pour limite l’unité.

Les théorèmes I et II subsistent évidemment dans le cas même où la variable x est considérée comme ne pouvant admettre que des valeurs entières. En effet, pour rendre applicables à ce cas particulier les démonstrations que nous avons données des deux théorèmes, il suffit de concevoir que la quantité désignée par h dans chacune de ces démonstrations devienne un nombre entier très considérable. Si, dans le même cas, on représente les valeurs successives de la fonction f(x) correspondantes aux diverses valeurs entières de x, savoir

par

Théorème III. — Si la suite des quantités

est telle que la différence entre deux termes consécutifs de cette suite, savoir

converge constamment, pour des valeurs croissantes de n, vers une limite fixe A, le rapport

convergera en même temps vers la même limite.

Théorème IV. — Si la suite des nombres

est telle que le rapport entre deux termes consécutifs, savoir

converge constamment, pour des valeurs croissantes de n, vers une limite fixe A, l’expression

convergera en même temps vers la même limite.

Pour montrer une application du dernier théorème, supposons

La suite A1,A2,… deviendra

et le rapport entre deux termes consécutifs de la même suite, savoir

converge vers la même limite.

On trouverait, au contraire, que l’expression

converge, pour des valeurs croissantes de n, vers la limite zéro.

Souvent, à l’aide des théorèmes I et II, on peut déterminer la valeur singulière que reçoit une fonction composée de la variable x, tandis que cette variable s’évanouit. Ainsi, par exemple, si l’on veut obtenir la valeur singulière de xx correspondante à x=0, il suffira de chercher la limite vers laquelle converge, pour des valeurs croissantes de x, l’expression (1x)1x=1x1x. Cette limite, en vertu du théorème II (corollaire I), est égale à l’unité.

De même, on conclurait du théorème I (corollaire I) que la fonction

s’évanouit avec la variable x.

Lorsque les deux termes d’une fraction sont des quantités infiniment petites, dont les valeurs numériques décroissent indéfiniment avec celle de la variable α, la valeur singulière que reçoit cette fraction, pour α=0, est tantôt finie, tantôt nulle ou infinie. En effet, désignons par k,k′ deux constantes finies qui ne soient pas nulles, et par ε,ε′ deux nombres variables qui convergent avec α vers la limite zéro. Deux infiniment petits, l’un de l’ordre n, l’autre de l’ordre n′, pourront être représentés respectivement par

aura évidemment pour limite

On prouverait de même que la limite vers laquelle converge le rapport de deux quantités infiniment grandes, tandis que leurs valeurs numériques croissent indéfiniment avec celle d’une même variable x, peut être nulle, finie ou infinie. Seulement, cette limite a un signe déterminé, constamment égal au produit des signes des deux quantités que l’on considère.

Parmi les fractions dont les deux termes convergent avec la variable α vers la limite zéro, on doit placer la suivante

toutes les fois qu’on attribue à la variable x une valeur dans le voisinage de laquelle la fonction f(x) reste continue. En effet, dans cette hypothèse, la différence

est une quantité infiniment petite. On peut même remarquer qu’elle est en général un infiniment petit du premier ordre, en sorte que le rapport

converge ordinairement, tandis que la valeur numérique de α diminue, vers une limite finie différente de zéro. Cette limite sera, par exemple,

et

se réduit à cet autre

Parmi les rapports de cette dernière espèce, nous nous bornerons ici à considérer le suivant

Comme il peut être mis sous la forme

sa limite restera la même, quel que soit le signe de α. Cela posé, concevons que l’arc α reçoive une valeur positive très petite. La corde de l’arc double 2α étant représentée par 2sin⁡α, on aura évidemment 2α>2sin⁡α et, par suite,

De plus, la somme des tangentes menées aux extrémités de l’arc 2α étant représentée par 2tang⁡α, et formant une portion de polygone qui enveloppe cet arc, on aura encore 2tang⁡α>2α et, par conséquent,

En réunissant les deux formules qu’on vient d’établir, on trouvera

puis, en remettant pour tang⁡α sa valeur,

et, par suite,

La recherche des limites vers lesquelles convergent les rapports f(x+α)−f(x)α, f(α)−f(0)α étant un des principaux objets du Calcul infinitésimal, nous ne nous y arrêterons pas davantage.

Il nous reste à examiner les valeurs singulières des fonctions de plusieurs variables. Quelquefois ces valeurs sont complètement déterminées et indépendantes des relations que l’on pourrait établir entre les variables. Ainsi, par exemple, si l’on désigne par

quatre variables positives, dont les deux premières convergent vers la limite zéro et les deux dernières vers la limite ∞, on reconnaîtra sans peine que les expressions

ont pour limites respectives

Mais le plus souvent la valeur singulière d’une fonction de plusieurs variables ne peut être entièrement déterminée que dans le cas particulier où, en faisant converger ces variables vers leurs limites respectives, on établit entre elles certaines relations ; et, tant que ces relations ne sont pas fixées, la valeur singulière dont il s’agit est une quantité ou totalement indéterminée, ou seulement assujettie à rester comprise entre des limites connues. Ainsi, comme on l’a remarqué plus haut, la valeur singulière à laquelle se réduit le rapport de deux variables infiniment petites, dans le cas où chacune de ces variables s’évanouit, peut être une quantité quelconque finie, nulle ou infinie.

Afin de présenter une dernière application des principes qu’on vient d’établir, cherchons quelles valeurs il faut attribuer aux variables x et y pour que la valeur de la fonction

devienne indéterminée. Si l’on désigne par A un nombre supérieur à l’unité, et par L la caractéristique des logarithmes dans le système dont la base est A, on aura évidemment

et, par suite,

Or il est clair que l’expression

convergera vers une limite indéterminée, lorsque le rapport

convergera lui-même vers une semblable limite, ce qui arrivera dans deux cas différents, savoir : 1o lorsque L⁡(y) et x seront deux quantités infiniment petites, c’est-à-dire lorsque x et y auront pour limites respectives 0 et 1; 2o lorsque L⁡(y) et x seront deux quantités infiniment grandes, c’est-à-dire lorsque, x ayant une limite infinie, y aura pour limite 0 ou ∞. Il est bon d’observer que, dans l’un et l’autre cas, la limite indéterminée de l’expression

sera nécessairement positive. Il peut même arriver que cette limite soit assujettie à demeurer comprise entre les valeurs extrêmes 0 et 1, ou bien entre les suivantes 1 et ∞. Concevons, par exemple, que chacune des variables x et y converge vers la limite ∞. Dans ce cas, la limite du rapport

étant une quantité positive quelconque, celle de y1x=AL⁡(y)x ne pourra être qu’une quantité moyenne entre 1 et ∞. Cette moyenne sera d’ailleurs indéterminée, tant que l’on n’établira pas entre les variables infiniment grandes x et y de relation particulière. Mais, si l’on suppose

f(y) désignant une fonction qui croisse indéfiniment avec la variable x, alors la moyenne dont il s’agit, n’étant autre chose que la limite de

obtiendra une valeur déterminée, que l’on pourra souvent calculer à l’aide du théorème II.

Si, au lieu de la fonction y1x, on eût considéré la suivante

on aurait trouvé que cette dernière devient indéterminée : 1o lorsque la variable y converge vers la limite 1 et la variable x vers l’une des suivantes −∞,+∞; 2o lorsque, la variable x ayant zéro pour limite, y converge vers zéro ou vers l’infini positif.

Quelquefois on rencontre dans le calcul des expressions singulières qui ne peuvent être considérées que comme des limites vers lesquelles convergent des fonctions de plusieurs variables, tandis que ces mêmes variables deviennent infiniment petites ou infiniment grandes, ou même, plus généralement, convergent vers des limites fixes. Telles sont, par exemple, les expressions

parmi lesquelles on doit regarder les deux premières comme les limites vers lesquelles convergent le produit et le rapport de deux variables infiniment petites, les deux suivantes comme les limites du produit et du rapport de deux variables positives infiniment grandes, etc. Si l’on considère en particulier les expressions singulières que produisent les fonctions

on trouvera que les valeurs de ces mêmes expressions, lorsque les variables restent indépendantes, peuvent être aisément fixées par ce qui précède. Les équations qui serviront à déterminer ces valeurs seront respectivement

## Chapitre III

#### CHAPITRE III.

##### § I. — Des fonctions symétriques.

Une fonction symétrique de plusieurs quantités est celle qui conserve la même valeur et le même signe après un échange quelconque opéré entre ces quantités. Ainsi, par exemple, chacune des fonctions

est symétrique par rapport aux variables qu’elle renferme, tandis que

sont des fonctions non symétriques des variables x et y. De même encore

sont des fonctions symétriques des deux quantités b,c;

sont des fonctions symétriques des trois quantités b,c,d;….

Parmi les fonctions symétriques de plusieurs quantités b,c,…,g,h, on doit distinguer celles qui servent de coefficients aux diverses puissances de a dans le développement du produit

et dont les propriétés conduisent à une solution très élégante de plusieurs équations du premier degré entre n variables x,y,z,…,u,v, lorsque ces équations sont de la forme

En effet, soient

les fonctions symétriques dont il s’agit, en sorte qu’on ait

Si, dans cette dernière formule, on remplace successivement a par b, par c,…, par g, par h, on trouvera

Si l’on ajoute ensuite membre à membre les équations (1), après avoir multiplié la première par A0, la seconde par A1,…, l’avant-dernière par An−2, et la dernière par l’unité, on obtiendra la suivante

et l’on en conclura

Lorsque, dans les équations (1), on substitue aux constantes

les puissances entières successives d’une même quantité k, savoir

la valeur trouvée pour x se réduit à

Une fonction alternée de plusieurs quantités est celle qui change de signe, mais en conservant au signe près la même valeur, lorsqu’on échange deux de ces quantités entre elles ; en sorte que, par une suite de semblables échanges, la fonction devienne alternativement positive et négative. D’après cette définition,

sont des fonctions alternées des deux variables x et y;

est une fonction alternée des trois variables x,y,z, et ainsi de suite.

Parmi les fonctions alternées de plusieurs variables

on doit distinguer celles qui sont rationnelles et entières par rapport à chacune de ces mêmes variables. Supposons une semblable fonction développée et mise sous la forme d’un polynôme. Un de ses termes, pris au hasard, sera de la forme

p,q,r,…,s,t désignant des nombres entiers, et k un coefficient quelconque. De plus, la fonction devant changer de signe, mais conserver au signe près la même valeur, après l’échange mutuel des deux variables x et y, il faudra de toute nécessité qu’au terme dont il s’agit corresponde un autre terme de signe contraire

déduit du premier en vertu de cet échange. La fonction se composera donc de termes alternativement positifs et négatifs, qui, réunis deux à deux, produiront des binômes de la forme

Dans chaque binôme de cette espèce, p,q seront nécessairement deux nombres entiers distincts l’un de l’autre, et, comme la différence

est évidemment divisible par y−x ou, ce qui revient au même, par x−y, il en résulte que chaque binôme, et par suite la somme des binômes ou la fonction proposée, sera divisible par

Comme on peut d’ailleurs, dans les raisonnements qui précèdent, substituer aux variables x,y deux autres variables quelconques x et z ou y et z,…, on obtiendra définitivement les conclusions suivantes :

1o Une fonction alternée, mais entière, de plusieurs variables x,y,z,…,u,v, est composée de termes alternativement positifs et négatifs, dans chacun desquels les diverses variables ont toutes des exposants différents ;

2o Une semblable fonction est divisible par le produit des différences

prises chacune avec tel signe que l’on voudra.

Le produit dont il est ici question, ainsi qu’on peut aisément le reconnaitre, est lui-même une fonction alternée des variables que l’on considère. Pour le prouver, il suffit de faire voir que ce produit change de signe, en conservant au signe près la même valeur, après l’échange mutuel de deux variables, x et y par exemple. Or, en effet, suivant que l’on adopte pour chaque différence le signe + ou le signe −, ce produit se trouve égal soit à +φ, soit à −φ, la valeur de φ étant déterminée par l’équation

et, comme il est évident que cette valeur de φ change seulement de signe en vertu de l’échange mutuel des variables x et y, on peut conclure qu’il en sera de même d’une fonction équivalente soit à +φ, soit à −φ.

Concevons, pour fixer les idées, que l’on prenne chacune des différences (1) avec le signe +. Le produit de toutes ces différences sera la fonction φ déterminée par l’équation (2) ou, ce qui revient au même, par la suivante

Si, de plus, on appelle n le nombre des variables x,y,z,…,u,v, n−1 sera évidemment le nombre des différences qui renferment une même variable : et par suite, dans chaque terme de la fonction φ développée et mise sous la forme d’un polynôme, l’exposant d’une variable quelconque ne pourra surpasser n−1. Enfin, comme dans un même terme les différentes variables devront être affectées d’exposants différents, il est clair que ces exposants seront respectivement égaux aux nombres

Chaque terme, abstraction faite du signe et du coefficient numérique, sera donc équivalent au produit des diverses variables rangées dans un ordre quelconque, et respectivement élevées aux puissances marquées par les nombres 0,1,2,3,…,n−1. On doit ajouter que chaque produit de cette espèce se trouvera compris une seule fois, tantôt avec le signe +, tantôt avec le signe −, dans le développement de la fonction φ. Par exemple, le produit

ne pourra être formé que par la multiplication des premières lettres des facteurs binômes qui composent le second membre de l’équation (3).

À l’aide des principes que nous venons d’établir, il est facile de construire en entier le développement de la fonction, et de démontrer ses diverses propriétés (voir à ce sujet la Note IV). Nous allons maintenant faire voir comment on se trouve conduit, par la considération d’un semblable développement, à la résolution des équations générales du premier degré à plusieurs variables.

Soient

n équations linéaires entre les n variables ou inconnues

choisies arbitrairement. Représentons, en outre, par P ce que devient la fonction φ lorsqu’on y remplace les variables

par les lettres

considérées comme autant de nouvelles quantités, en sorte qu’on ait

Le produit P sera la fonction alternée la plus simple des quantités a,b,c,…,g,h; et, si l’on développe cette fonction par la multiplication algébrique de ses facteurs binômes, chaque terme du développement sera équivalent, au signe près, au produit de ces mêmes quantités rangées dans un certain ordre, et respectivement élevées à des puissances marquées par les exposants 0,1,2,3,…,n−1. Cela posé, concevons que dans chaque terme on remplace les exposants des lettres par des indices, en écrivant, par exemple,

au lieu du terme

et désignons par D ce que devient alors le développement du produit P. La quantité D aura évidemment, tout comme le produit P, la propriété de changer de signe lorsqu’on échangera entre elles deux des lettres données, par exemple les deux lettres a et b. Il est aisé d’en conclure que la valeur de D sera réduite à zéro, si l’on écrit dans tous ses termes la lettre b à la place de la lettre a, sans écrire en même temps a à la place de b. Il en serait de même si l’on écrivait partout à la place de la lettre a l’une des lettres c,…,g,h. Par suite, si, dans le polynôme D, on désigne la somme des termes qui ont a0 pour facteur commun par A0a0, la somme des termes qui renferment le facteur a1 par A1a1,…; enfin la somme des termes qui ont pour facteur an−1 par An−1an−1, en sorte que la valeur de D soit donnée par l’équation

on trouvera, en écrivant successivement dans le second membre de cette équation les lettres b,c,…,g,h à la place de la lettre a,

Supposons maintenant qu’on ajoute membre à membre les équations (4), après avoir multiplié la première par A0, la seconde par A1, la troisième par A2,…, la dernière par An−1. On verra, dans cette addition, les coefficients des inconnues y,z,…,u,v disparaître d’eux-mêmes en vertu des formules (7), et l’on obtiendra définitivement l’équation

de laquelle on conclura

Comme d’ailleurs des deux quantités

lorsque dans ce développement on remplace les exposants des lettres par des indices, et la seconde, ce que devient la quantité D, équivalente au second membre de la formule (G), lorsqu’on y substitue la lettre k à la lettre a, il en résulte que la valeur de x peut être censée déterminée par l’équation

pourvu que l’on convienne de développer les deux termes de la fraction qui forme le second membre, et de remplacer dans chaque développement les exposants des lettres par des indices. La valeur que l’équation (9) prise à la lettre semble fournir pour l’inconnue x, n’étant pas exacte et ne pouvant le devenir que par suite des modifications énoncées, est ce que nous nommerons une valeur symbolique de cette inconnue.

La méthode qui nous a conduits à la valeur symbolique de x fournirait également celles des autres inconnues. Pour montrer une application de cette méthode, supposons qu’il s’agisse de résoudre les équations linéaires

On trouvera dans cette hypothèse, pour la valeur symbolique de l’inconnue x,

Nota. — Lorsque, dans les équations (4), on remplace les indices des lettres a,b,c,…,g,h,k par des exposants, la valeur symbolique de x donnée par l’équation (9) devient évidemment la valeur véritable, et coïncide, comme on devait s’y attendre, avec celle que fournit la formule (3) du § I.

Une fonction de plusieurs variables x,y,z,… est homogène lorsque, t désignant une nouvelle variable indépendante des premières, le changement de x en tx, de y en ty, de z en tz,… fait varier cette fonction dans le rapport de l’unité à une puissance déterminée de t, et l’exposant de cette puissance est ce qu’on nomme le degré de la fonction homogène. En d’autres termes,

sera une fonction homogène du degré a par rapport aux variables x,y,z,…, si l’on a, quel que soit t,

Ainsi, par exemple,

sont trois fonctions homogènes des variables x et y, la première du second degré, la deuxième du premier degré, et la troisième d’un degré nul. Une fonction entière des variables x,y,z,…, composée de termes tellement choisis, que la somme des exposants des diverses variables soit la même dans tous les termes, est évidemment homogène.

Si, dans la formule (1), on fait t=1x, on en conclura

Cette dernière équation établit une propriété des fonctions homogènes qu’on peut énoncer de la manière suivante :

Lorsqu’une fonction de plusieurs variables x,y,z,… est homogène, elle équivaut au produit de l’une quelconque des variables élevée à une certaine puissance par une fonction des rapports entre ces mêmes variables combinées deux à deux.

On peut ajouter que cette propriété appartient exclusivement aux fonctions homogènes. Et, en effet, supposons f(x,y,z,…) équivalente au produit de xa par une fonction des rapports entre les variables x,y,z,… combinées deux à deux. Comme on pourra exprimer tous ces rapports au moyen de ceux qui ont x pour dénominateur, en écrivant, par exemple, au lieu de zy,

il en résulte que la valeur de f(x,y,z,…) sera donnée par une équation de la forme

Cette équation devra subsister, quelles que soient les valeurs de x,y,z,…; et, si l’on y remplace

elle deviendra

ou, en d’autres termes,

sera une fonction homogène du degré a par rapport aux variables x,y,z,….

‌

## Chapitre IV

#### CHAPITRE IV.

##### § I. — Recherche des fonctions entières d’une seule variable, pour lesquelles on connaît un certain nombre de valeurs particulières.

Déterminer une fonction d’après un certain nombre de valeurs particulières supposées connues, c’est ce qu’on appelle interpoler. Lorsqu’il s’agit d’une fonction d’une ou de deux variables, cette fonction peut être considérée comme l’ordonnée d’une courbe ou d’une surface, et le problème de l’interpolation consiste à fixer la valeur générale de cette ordonnée d’après un certain nombre de valeurs particulières, c’est-à-dire à faire passer la courbe ou la surface par un certain nombre de points. Cette question peut être résolue d’une infinité de manières, et en général le problème de l’interpolation est indéterminé. Toutefois, l’indétermination cessera si, à la connaissance des valeurs particulières de la fonction cherchée, on ajoute la condition expresse que cette fonction soit entière, et d’un degré tel que le nombre de ses termes devienne précisément égal au nombre des valeurs particulières données.

Supposons, pour fixer les idées, que l’on considère d’abord les fonctions entières d’une seule variable x. On établira facilement à leur égard les propositions suivantes :

Théorème I. — Si une fonction entière de la variable x</math> s’évanouit pour une valeur particulière de cette variable, par exemple pour x=x0, elle sera divisible algebriquement par x−x0.

Théorème II. — Si une fonction entière de la variable x s’évanouit pour chacune des valeurs de x comprises dans la suite

n désignant un nombre entier quelconque, elle sera nécessairement divisible par le produit

Soient maintenant φ(x) et ψ(x) deux fonctions entières de la variable x, l’une et l’autre du degré n−1, et qui deviennent égales entre elles pour chacune des n valeurs particulières de x comprises dans la suite x0,x1,x2,…,xn−1. Je dis que ces deux fonctions seront identiquement égales, c’est-à-dire qu’on aura, quel que soit x,

et, en effet, si cette égalité n’avait pas lieu, on trouverait dans la différence

un polynome entier dont le degré ne surpasserait pas n−1, mais qui, s’évanouissant pour chacune des valeurs de x ci-dessus mentionnées, serait pourtant divisible par le produit

c’est-à-dire par un polynôme du degré n, ce qui est absurde. On serait assuré a fortiori de l’égalité absolue des deux fonctions φ(x) et ψ(x), si l’on savait qu’elles deviennent égales entre elles pour un nombre de valeurs de x supérieur à n. On peut donc énoncer le théorème suivant :

Théorème III. — Si deux fonctions entières de la variable x deviennent égales pour un nombre de valeurs de cette variable supérieur au degré de chacune des deux fonctions, elles seront identiquement égales, quel que soit x.

On en déduit comme corollaire cet autre théorème :

Théorème IV. — Deux fonctions entières de la variable x sont identiquement égales toutes les fois qu’elles, deviennent égales pour des valeurs qu’elles deviennent entières quelconques de cette variable, ou même pour toutes les valeurs entières qui surpassent une limite donnée.

Dans ce cas, en effet, le nombre des valeurs de x, pour lesquelles les deux fonctions deviennent égales, est indéfini.

Il suit du théorème III qu’une fonction entière u du degré n−1 sera complètement déterminée, si l’on connaît ses valeurs particulières

correspondantes aux valeurs

de la variable x. Cherchons dans cette hypothèse la valeur générale de la fonction u. Si l’on suppose d’abord que les valeurs particulières u0,u1,…,un−1 se réduisent toutes à zéro, à l’exception de la première u0, la fonction u, devant alors s’évanouir pour x=x1, pour x=x2,…, enfin pour x=xn−1, sera divisible par le produit

et sera par conséquent de la forme

k ne pouvant être qu’une quantité constante. De plus, u devant se réduire à u0 pour x=x0, on en conclura

et, par suite,

De même, si les valeurs particulières u0,u1,u2,…,un−1 se réduisent toutes à zéro, à l’exception de la seconde u1, on trouvera

. . . . . . . . . . . . . . . . . . . . . . . . .

Enfin, si elles se réduisent toutes à zéro, à l’exception de la dernière un−1, on trouvera

En réunissant les diverses valeurs de u correspondantes aux diverses hypothèses qu’on vient de faire, on obtiendra pour somme un polynôme en x du degré n−1, qui aura évidemment la propriété de se réduire à u0 pour x=x0, à u1 pour x=x1,…, à un−1 pour x=xn−1. Ce polynome sera donc la valeur générale de u qui résout la question proposée, en sorte que cette valeur générale se trouvera déterminée par la formule

On pourrait déduire directement la même formule de la méthode que nous avons employée ci-dessus (Chap. III, § I) pour résoudre dans un cas particulier des équations linéaires à plusieurs variables (voir à ce sujet la Note V).

Si, en désignant par a une quantité constante, on remplace dans la formule (1) la fonction u par la fonction u−a, qui sera évidemment de même degré, et les valeurs particulières de u par les valeurs particulières de u−a, on obtiendra l’équation

et, en comparant cette équation à la formule (1), on trouvera la suivante

Cette dernière équation est identique et subsiste quel que soit x.

Les équations (1) et (2) peuvent servir l’une et l’autre à résoudre, pour les fonctions entières, le problème de l’interpolation ; mais il convient, en général, de préférer pour cet objet l’équation (2), attendu qu’on peut y faire disparaître l’un des termes du second membre, en prenant la constante a équivalente à l’une des quantités

Supposons, par exemple, qu’il s’agisse de faire passer une droite par deux points donnés. Désignons par x0,y0 les coordonnées rectangulaires du premier point, par x1,y1 celles du second, et par y l’ordonnée variable de la droite. En remplaçant dans la formule (2) la lettre u par la lettre y, puis faisant n=1 et a=y0, on trouvera pour l’équation de la droite

Supposons, en second lieu, qu’il s’agisse de faire passer par trois points donnés une parabole dont l’axe soit parallèle à l’axe des y. Nommons

les coordonnées rectangulaires des trois points. Soit de plus y l’ordonnée variable de la parabole. En remplaçant toujours, dans la formule (2), la lettre u par la lettre y, puis faisant n=2 et a=y1, on trouvera pour l’équation de la parabole

ou, ce qui revient au même,

Lorsque dans l’équation (1) on prend u=xm (m désignant un nombre entier inférieur à n), les valeurs particulières de u représentées par

se réduisent évidemment à

On aura donc, pour les valeurs entières de m qui ne surpassent pas n−1,

Cette dernière formule comprend comme cas particulier l’équation (3). De plus, si l’on observe que chaque puissance de x, et en particulier la puissance xn−1, doit nécessairement avoir le même coefficient dans les deux membres de la formule (7), on trouvera :

1o En supposant m<n−1,

2o En supposant m=n−1,

Il est bon de remarquer que la formule (8) subsiste dans le cas même où l’on suppose m=0, et devient alors

Les méthodes par lesquelles on détermine les fonctions d’une seule variable, d’après un certain nombre de valeurs particulières supposées connues, peuvent être facilement étendues, comme on va le voir, aux fonctions de plusieurs variables.

Considérons d’abord, pour fixer les idées, des fonctions de deux variables x et y. Soient φ(x,y),ψ(x,y) deux semblables fonctions, l’une et l’autre du degré n−1 par rapport à chacune des variables, et qui deviennent égales entre elles toutes les fois que, en attribuant à la variable x une des valeurs particulières

on attribue en même temps à la variable y l’une des suivantes

φ(x0,y),ψ(x0,y) seront deux fonctions de la seule variable y, qui deviendront égales entre elles pour n valeurs particulières de cette variable. Par suite (en vertu du théorème III, § I), ces deux fonctions seront constamment égales, quel que soit y. On aura donc identiquement

On trouvera de même

D’ailleurs, les premiers membres des n équations précédentes sont autant de valeurs particulières de la fonction φ(x,y) dans le cas où l’on y considère x seul comme variable, et les seconds membres représentent les valeurs particulières correspondantes de la fonction ψ(x,y). Les deux fonctions

lorsqu’on y attribue à y une valeur constante choisie arbitrairement, deviennent donc égales pour n valeurs particulières de x; et, comme elles sont toutes deux du degré n−1 par rapport à x, il en résulte qu’elles resteront égales, non seulement pour une valeur quelconque attribuée à la variable y, mais encore pour une valeur quelconque de x. On serait assuré, a fortiori, de l’égalité absolue des deux fonctions \varphi(x,y),\psi(x,y), si l’on savait qu’elles deviennent égales toutes les fois que les valeurs des variables x et y sont respectivement prises dans deux suites composées chacune de plus de n termes différents. On peut donc énoncer la proposition suivante :

Théorème I. — Si deux fonctions entières des variables x et y deviennent égales toutes les fois que les valeurs de ces deux variables sont respectivement prises dans deux suites qui renferment l’une et l’autre un nombre de termes supérieur aux exposants les plus élevés de x et de y dans ces mêmes fonctions, elles seront identiquement égales.

On en déduit, comme corollaire, cet autre théorème :

Théorème II. — Deux fonctions entières des variables x et y sont identiquement égales, toutes les fois qu’elles deviennent égales pour des valeurs entières quelconques de ces variables, ou même pour toutes les valeurs entières qui surpassent une limite donnée.

Dans ce cas, en effet, le nombre des valeurs de x et de y pour lesquelles les deux fonctions deviennent égales est indéfini.

Il suit du théorème I que, si la fonction φ(x,y) est supposée entière et du degré n−1 par rapport à chacune des variables x et y, cette fonction sera complètement déterminée dès que l’on connaîtra les valeurs particulières qu’elle reçoit, lorsque, en prenant pour valeur de x l’une des quantités

on prend en même temps pour valeur de y l’une des suivantes

Dans la même hypothèse, la valeur générale de la fonction pourra être facilement déduite de la formule (1) du paragraphe précédent. En effet, si l’on remplace dans cette formule u par φ(x,y), on en tirera

et l’on aura, de plus, en désignant par m un des nombres entiers 1,2,3,…,n−1,

On conclura immédiatement des deux équations qui précèdent la valeur générale de φ(x,y). On trouvera, par exemple, en supposant n=2,

Si l’on considérait des fonctions de trois ou d’un plus grand nombre de variables, on obtiendrait des résultats entièrement semblables à ceux auxquels on vient de parvenir pour des fonctions de deux variables seulement. On trouverait, par exemple, à la place du théorème II, la proposition suivante :

Théorème III. — Deux fonctions entières de plusieurs variables x,y,z,… sont identiquement égales toutes les fois qu’elles deviennent égales pour des valeurs entières quelconques de ces variables, ou même pour toutes les valeurs entières qui surpassent une limite donnée.

Pour appliquer les principes établis dans les paragraphes précédents, considérons en particulier des produits formés par la multiplication de facteurs successifs dont chacun surpasse le suivant d’une unité, le premier facteur étant l’une des variables x,y,z,…, et cherchons à exprimer, au moyen de ces sortes de produits, le produit tout semblable qu’on obtiendrait en prenant pour premier facteur la somme des variables données, savoir

Si l’on réduit toutes les variables à deux, le problème qu’il s’agit de résoudre pourra s’énoncer comme il suit :

Problème I. — Exprimer le produit

dans lequel n désigne un nombre entier quelconque, par le moyen des produits suivants

et de tous ceux qu’on peut en déduire, en changeant seulement la valeur de n.

Solution. — Pour résoudre plus facilement la question précédente, supposons d’abord que x et y soient des nombres entiers égaux ou supérieurs à n. Alors le produit (1) ne sera autre chose que le numérateur de la fraction qui exprime le nombre des combinaisons possibles de x+y lettres prises n à n, puisque ce nombre est précisément

Cela posé, concevons que les lettres

étant en nombre égal à x+y, on les divise en deux groupes, de telle manière que les lettres a,b,c,… du premier groupe soient en nombre égal à x, et les lettres p,q,r,… du second groupe en nombre égal à y. Parmi les combinaisons formées avec ces différentes lettres, les unes renfermeront seulement des lettres prises dans le premier groupe. Le nombre des combinaisons de cette espèce sera

D’autres renfermeront n−1 lettres prises dans le premier groupe, et une lettre prise dans le second. On déterminera facilement le nombre des combinaisons de cette seconde espèce, et l’on verra qu’il est égal à

On trouvera de même pour le nombre des combinaisons qui renferment n−2 lettres prises dans le premier groupe, et deux lettres prises dans le second,

etc.; enfin, pour le nombre des combinaisons qui renferment seulement des lettres prises dans le dernier groupe,

La somme des nombres des combinaisons de chaque espèce devant reproduire le nombre total des combinaisons des x+y lettres données prises n à n, on en conclura

L’équation précédente, étant ainsi démontrée pour le cas où les variables x et y obtiennent des valeurs entières supérieures à n, subsistera, en vertu du théorème II (§ II), pour des valeurs quelconques de ces variables, et la valeur du produit (1) tirée de la même équation sera

Corollaire I. — Si dans l’équation (2) on remplace x par −x et y par −y, on obtiendra la suivante :

Corollaire II. — Si dans l’équation (2) on remplace x par x2 et y par y2, on trouvera

Corollaire III. — En développant les deux membres de l’équation (2), et ne conservant, de part et d’autre, que les termes dans lesquels la somme des exposants des variables est égale à n, on obtiendra la formule

La valeur de (x+y)n tirée de cette dernière formule est précisément celle que fournit le binôme de Newton.

Les formules qu’on vient d’obtenir peuvent être facilement étendues au cas où l’on considère plus de deux variables ; et la méthode qui nous a conduits à la solution du problème I se trouve également applicable à la question suivante :

Problème II. — x,y,z,… désignant des variables en nombres quelconques, exprimer le produit

en fonction des suivants

et de tous ceux qu’on peut en déduire en changeant la valeur de n.

On commencera par résoudre le problème dans le cas où x,y,z,… désignent des nombres entiers supérieurs à n, en partant de ce principe que la fraction

est égale au nombre des combinaisons que l’on peut former avec x+y+z+… lettres prises n à n; puis on passera au cas où les variables x,y,z,… deviennent des quantités quelconques, en s’appuyant sur le théorème III du § II. Lorsque l’on aura ainsi démontré la formule qui résout la question proposée, on en déduira sans peine la valeur de la puissance

On y parviendra, en effet, en développant les deux membres de la formule trouvée, et ne conservant de part et d’autre que les termes dans lesquels les exposants réunis des variables x,y,z,… forment une somme égale à n.

‌

## Chapitre V

#### CHAPITRE V.

Lorsque, au lieu de fonctions entières, on conçoit des fonctions quelconques, dont on laisse la forme entièrement arbitraire, on ne peut plus réussir à les déterminer d’après un certain nombre de valeurs particulières, quelque grand que soit ce même nombre ; mais on y parvient quelquefois dans le cas où l’on suppose connues certaines propriétés générales de ces fonctions. Par exemple, une fonction continue de x, représentée par φ(x), peut être complètement déterminée lorsqu’elle est assujettie à vérifier, pour toutes les valeurs possibles des variables x et y, l’une des équations

ou bien, pour toutes les valeurs réelles et positives des mêmes variables, l’une des équations suivantes :

La résolution de ces quatre équations présente quatre problèmes différents que nous allons traiter l’un après l’autre.

Problème I. — Déterminer la fonction φ(x) de manière qu’elle reste continue entre deux limites réelles quelconques de la variable x, et que l’on ait pour toutes les valeurs réelles des variables x et y

Solution. — Si dans l’équation (1) on remplace successivement y par y+z, z par z+u,…, on en tirera

quel que soit le nombre des variables x,y,z,u,…; si, de plus, on désigne par m ce même nombre, par α une constante positive, et que l’on fasse

la formule que l’on vient de trouver deviendra

Pour étendre cette dernière équation au cas où le nombre entier m se trouve remplacé par un nombre fractionnaire mn, ou même par un nombre quelconque μ, on fera, en premier lieu,

m et n désignant deux nombres entiers, et l’on en conclura

puis, en supposant que la fraction mn varie de manière à converger vers un nombre quelconque μ, et passant aux limites, on trouvera

et, par suite, en faisant converger μ vers la limite zéro,

D’ailleurs, si dans l’équation (1) on pose x=μ, y=−μ, on en tirera

L’équation (5) subsistera donc lorsqu’on y changera μ en −μ. En d’autres termes, on aura, pour des valeurs quelconques positives ou négatives de la variable x,

Il suit de la formule (6) que toute fonction φ(x) qui, demeurant continue entre des limites quelconques de la variable, vérifie l’équation (1), est nécessairement de la forme

a désignant une quantité constante. J’ajoute que la fonction ax jouira des propriétés énoncées, quelle que soit la valeur de la constante a. En effet, le produit ax est, entre des limites quelconques de la variable x, fonction continue de la variable, et, de plus, la supposition φ(x)=ax change l’équation (1) en cette autre

laquelle est évidemment toujours identique. La formule (7) fournit donc une solution de la question proposée, quelle que soit la valeur attribuée à la constante a. La faculté que l’on a de choisir arbitrairement cette constante lui a fait donner le nom de constante arbitraire.

Problème II. — Déterminer la fonction φ(x) de manière qu’elle reste continue entre deux limites réelles quelconques de la variable x, et que l’on ait pour toutes les valeurs réelles des variables x et y

Solution. — Il est d’abord facile de s’assurer que la fonction φ(x), assujettie à vérifier l’équation (2), n’admet que des valeurs positives ; et, en effet, si dans l’équation (2) on fait y=x, on trouvera

puis on en conclura, en écrivant 12x au lieu de x,

La fonction φ(x) est donc toujours équivalente à un carré, par conséquent toujours positive. Cela posé, concevons que dans l’équation (2) on remplace successivement y par y+z, z par z+u,…, on en tirera

quel que soit le nombre des variables x,y,z,u,…. Si, de plus, on désigne par m ce même nombre, par α une constante positive, et que l’on fasse

la formule que l’on vient de trouver deviendra

Pour étendre cette dernière formule au cas où le nombre entier m se trouve remplacé par un nombre fractionnaire mn, ou même par un nombre quelconque μ, on fera, en premier lieu,

m et n désignant deux nombres entiers, et l’on en conclura

Si maintenant on prend α=1, on aura pour toutes les valeurs positives de μ

et, par suite, en faisant converger μ vers la limite zéro,

D’ailleurs, si dans l’équation (2) on pose x=μ, y=−μ, on en conclura

L’équation (8) subsistera donc lorsqu’on y changera μ en −μ. En d’autres termes, on aura pour des valeurs quelconques positives ou négatives de la variable x

Il suit de l’équation (9) que toute fonction φ(x) propre à résoudre le second problème est nécessairement de la forme

A désignant une constante positive. J’ajoute qu’on peut attribuer à cette constante une valeur quelconque entre les limites 0 et ∞. En effet, pour toute valeur positive de A, la fonction Ax reste continue depuis x=−∞ jusqu’à x=+∞, et l’équation

est identique. La quantité A est donc une constante arbitraire qui n’adinet que des valeurs positives.

Nota. — On pourrait arriver très simplement à l’équation (9) de la manière suivante.

Si l’on prend les logarithmes des deux membres de l’équation (2) dans un système quelconque, on trouvera

et l’on en conclura (voir le problème I)

puis, en repassant des logarithmes aux nombres

Problème III. — Déterminer la fonction φ(x) de manière qu’elle reste continue entre deux limites positives quelconques de la variable x, et que l’on ait pour toutes les valeurs positives des variables x et y

Solution. — Il serait facile d’appliquer à la solution du problème III une méthode semblable à celle que nous avons employée pour résoudre le premier ; mais on arrive plus promptement à la solution cherchée en mettant l’équation (3), ainsi qu’on va le faire, sous une forme analogue à celle de l’équation (1).

Si l’on désigne par A un nombre quelconque et par L la caractéristique des logarithmes dans le système dont la base est A, on aura, pour toutes les valeurs positives des variables x et y,

en sorte que l’équation (3) deviendra

Comme, dans cette dernière formule, les quantités variables L⁡x,L⁡y admettent des valeurs quelconques positives ou négatives, il en résulte qu’on aura, pour toutes les valeurs réelles possibles des variables x et y,

On en conclura [voir le problème I, équat. (6)]

et, par suite,

ou, ce qui revient au même,

Il suit de la formule (11) que toute fonction φ(x), propre à résoudre le problème III, est nécessairement de la forme

a désignant une constante. Il est d’ailleurs aisé de s’assurer : 1o que la constante a demeure entièrement arbitraire, 2o que, en choisissant convenablement le nombre A, qui est lui-même arbitraire, on peut la réduire à l’unité.

Problème IV. — Déterminer la fonction φ(x) de manière qu’elle reste continue entre deux limites positives quelconques de la variable x et que l’on ait, pour toutes les valeurs positives des variables x et y,

Solution. — Il serait facile d’appliquer à la solution du problème IV une méthode semblable à celle que nous avons employée pour résoudre le second. Mais on arrivera plus promptement à la solution cherchée, si l’on observe que, en désignant par L la caractéristique des logarithmes dans le système dont la base est A, on peut mettre l’équation (4) sous la forme

Comme, dans cette dernière équation, les quantités variables L⁡(x), L⁡(y) admettront des valeurs quelconques positives ou négatives, il en résulte qu’on aura, pour toutes les valeurs réelles possibles des variables x et y,

On en conclura [voir le problème II, équat. (9)]

et, par suite,

ou, ce qui revient au même,

Il résulte de l’équation (13) que toute fonction φ(x), propre à résoudre le problème IV, est nécessairement de la forme

a désignant une constante. Il est d’ailleurs aisé de s’assurer que cette constante doit demeurer entièrement arbitraire.

Les quatre valeurs de φ(x) qui satisfont respectivement aux équations (1), (2), (3), (4), savoir

ont cela de commun, que chacune d’elles renferme une constante arbitraire a ou A. On doit en conclure qu’il y a une grande différence entre les questions où il s’agit de calculer les valeurs inconnues de certaines quantités et les questions dans lesquelles on se propose de découvrir la nature inconnue de certaines fonctions d’après des propriétés données. En effet, dans le premier cas, les valeurs des quantités inconnues se trouvent finalement exprimées par le moyen d’autres quantités connues et déterminées, tandis que dans le second cas les fonctions inconnues peuvent, comme on le voit ici, admettre dans leur expression des constantes arbitraires.

Dans chacun des problèmes du paragraphe précédent, l’équation à résoudre renfermait, avec la fonction inconnue φ(x), deux autres fonctions semblables, savoir, φ(y) et φ(x+y) ou φ(xy). Nous allons maintenant nous proposer un nouveau problème du même genre, mais dans lequel l’équation de condition, que la fonction φ(x) doit vérifier, renferme quatre fonctions semblables au lieu de trois. Voici en quoi il consiste :

Problème. — Déterminer la fonction φ(x) de manière qu’elle reste continue entre deux limites réelles quelconques de la variable x, et que l’on ait, pour toutes les valeurs réelles des variables x et y,

Solution. — Si dans l’équation (1) on fait x=0, on en tirera

La fonction φ(x) se réduit donc à l’unité, pour la valeur particulière x=0, et, puisqu’on la suppose continue entre des limites quelconques, il est clair qu’elle sera, dans le voisinage de cette valeur particulière, très peu différente de l’unité, par conséquent positive. On pourra donc, en désignant par a un nombre très petit, choisir ce nombre de telle manière que la fonction φ(x) reste constamment positive entre les limites

Cela posé, il arrivera de deux choses l’une ou la valeur positive de φ(x) sera comprise entre les limites 0 et 1, ou cette valeur sera supérieure à l’unité. Nous allons examiner successivement ces deux hypothèses.

Concevons d’abord que φ(α) ait une valeur comprise entre les limites 0 et 1. On pourra représenter cette valeur par le cosinus d’un certain arc θ renfermé entre les limites 0,π2, et poser en conséquence

De plus, si, dans l’équation (1) mise sous la forme

on fait successivement

on en déduira l’une après l’autre les formules

et en général, m désignant un nombre entier quelconque,

J’ajoute que la formule

subsistera encore, si l’on y remplace le nombre entier m par une fraction ou même par un nombre quelconque μ. C’est ce que l’on prouvera facilement, ainsi qu’il suit.

Si dans l’équation (1) on fait x=12α,y=12α, on en tirera

puis, en extrayant les racines positives des deux membres et observant que les deux fonctions φ(x), cos⁡x restent positives, la première entre les limites x=0,x=α, la seconde entre les limites x=0,x=θ, on trouvera

De même, si dans l’équation (1) on fait

on en tirera

puis, en extrayant de part et d’autre les racines positives,

Par des raisonnements semblables, on obtiendra successivement les formules

et en général, n désignant un nombre entier quelconque,

Si l’on opère sur la valeur précédente de φ(12nα) pour en déduire celle de φ(m2nα), comme on a opéré sur la valeur de φ(α) pour en déduire celle de φ(mα), on trouvera

puis, en supposant que la fraction m2n varie de manière à s’approcher indéfiniment du nombre μ, et passant aux limites, on obtiendra l’équation

De plus, si dans la formule (1) on fait

on en conclura

L’équation (2) subsistera donc lorsqu’on y remplacera μ par −μ. En d’autres termes, on aura, pour des valeurs quelconques positives ou négatives de la variable x,

Si dans cette dernière formule on change x en xα, elle donnera

La valeur précédente de φ(x) est relative au cas où la quantité positive φ(α) reste comprise entre les limites 0 et 1. Supposons maintenant cette même quantité supérieure à l’unité. Il est facile de voir que, dans cette seconde hypothèse, on pourra satisfaire par une valeur positive de r à l’équation

Il suffira, en effet, de prendre

Cela posé, si dans l’équation (1) on fait successivement

et en général, m désignant un nombre entier quelconque,

J’ajoute que la formule

subsistera encore, si l’on y remplace le nombre entier m par une fraction, ou même par un nombre quelconque μ. C’est ce que l’on prouvera facilement, ainsi qu’il suit.

Si dans l’équation (1) on fait x=12α, y=12α, on en tirera

puis, en extrayant les racines positives des deux membres, et en observant que la fonction φ(x) reste positive entre les limites x=0, x=α, on trouvera

De même, si dans l’équation (1) on fait

on en tirera

Par des raisonnements semblables, on obtiendra successivement les formules

et en général, n désignant un nombre entier quelconque,

Si l’on opère sur la valeur précédente de φ(12nα), pour en déduire celle de φ(m2nα), comme on a opéré sur la valeur de φ(α), pour en déduire celle φ(mα), on trouvera

puis, en supposant que la fraction m2n varie de manière à s’approcher indéfiniment du nombre μ, et passant aux limites, on obtiendra l’équation

De plus, si dans la formule (1) on fait

on en conclura

Si dans cette dernière formule on change x en xα, elle donnera

Lorsqu’on fait, dans l’équation (4), ±θα=a, et, dans l’équation (7), r±1α=A, ces équations prennent respectivement les formes suivantes :

Si donc l’on désigne par a une quantité constante, et par A un nombre constant, toute fonction φ(x) qui, demeurant continue entre des limites quelconques de la variable, vérifiera l’équation (1), sera nécessairement comprise sous l’une des deux formes qu’on vient de rapporter. Il est d’ailleurs facile de s’assurer que les valeurs de φ(x) fournies par les équations (8) et (9) résolvent la question proposée, quelles que soient les valeurs attribuées à la quantité a et au nombre A. Ce nombre et cette quantité sont donc deux constantes arbitraires, dont l’une ne peut admettre que des valeurs positives.

D’après ce qu’on vient de dire, les deux fonctions

ont la propriété commune de satisfaire à l’équation (1), ce qui établit entre elles une analogie remarquable. L’une et l’autre de ces deux fonctions se réduisent encore à l’unité pour x=0. Mais une différence essentielle entre la première et la seconde, c’est que la valeur numérique de la première est constamment au-dessous de la limite 1, lorsqu’elle n’atteint pas cette limite ; tandis que, dans la même hypothèse, la valeur numérique de la seconde est constamment au-dessus.

‌

## Chapitre VI

#### CHAPITRE VI.

##### § I. — Considérations générales sur les séries.

On appelle série une suite indéfinie de quantités

qui dérivent les unes des autres suivant une loi déterminée. Ces quantités elles-mêmes sont les différents termes de la série que l’on considère. Soit

la somme des n premiers termes, n désignant un nombre entier quelconque. Si, pour des valeurs de n toujours croissantes, la somme sn s’approche indéfiniment d’une certaine limite s, la série sera dite convergente, et la limite en question s’appellera la somme de la série. Au contraire, si, tandis que n croit indéfiniment, la somme s, ne s’approche d’aucune limite fixe, la série sera divergente et n’aura plus de somme. Dans l’un et l’autre cas, le terme qui correspond à l’indice n, savoir un, sera ce qu’on nomme le terme général. Il suffit que l’on donne ce terme général en fonction de l’indice n, pour que la série soit complètement déterminée.

L’une des séries les plus simples est la progression géométrique

qui a pour terme général xn, ", c’est-à-dire la puissance nième de la quantité x. Si dans cette série on fait la somme des n premiers termes, on trouvera

et, comme pour des valeurs croissantes de n, la valeur numérique de la fraction xn1−x converge vers la limite zéro, ou croît au delà de toute limite, suivant qu’on suppose la valeur numérique de x inférieure ou supérieure à l’unité, on doit conclure que, dans la première hypothèse, la progression

est une série convergente qui a pour somme 11−x, tandis que, dans la seconde hypothèse, la même progression est une série divergente qui n’a plus de somme.

D’après les principes ci-dessus établis, pour que la série

soit convergente, il est nécessaire et il suffit que des valeurs croissantes de n fassent converger indéfiniment la somme

vers une limite fixe s; en d’autres termes, il est nécessaire et il suffit que, pour des valeurs infiniment grandes du nombre n, les sommes

différent de la limite s, et par conséquent entre elles, de quantités infiniment petites. D’ailleurs, les différences successives entre la première somme sn et chacune des suivantes sont respectivement déterminées par les équations

Donc, pour que la série (1) soit convergente, il est d’abord nécessaire le terme général un, décroisse indéfiniment, tandis que n augmente ; mais cette condition ne suffit pas, et il faut encore que, pour des valeurs croissantes de n, les différentes sommes

c’est-à-dire les sommes des quantités

prises, à partir de la première, en tel nombre que l’on voudra, finissent par obtenir constamment des valeurs numériques inférieures à toute limite assignable. Réciproquement, lorsque ces diverses conditions sont remplies, la convergence de la série est assurée.

Prenons pour exemple la progression géométrique

Si la valeur numérique de x est supérieure à l’unité, celle du terme général xn croîtra indéfiniment avec n, et cette seule remarque suffira pour constater la divergence de la série. La série sera encore divergente si l’on suppose x=±1, parce qu’alors la valeur numérique du terme général xn, se réduisant à l’unité, ne décroîtra pas indéfiniment pour des valeurs croissantes de n. Mais, si la valeur numérique de x est inférieure à l’unité, les sommes des termes de la série pris à partir de xn en tel nombre que l’on voudra, savoir :

se trouvant toutes comprises entre les limites

Prenons pour second exemple la série numérique

Le terme général de cette série, savoir 1n+1, décroît indéfiniment à mesure que n augmente, et cependant la série n’est pas convergente ; car la somme faite du terme 1n+1 et de ceux qui le suivent jusqu’au terme 12n inclusivement, savoir

reste constamment supérieure, quel que soit n, au produit

et par suite cette somme ne décroît pas indéfiniment pour des valeurs croissantes de n, ainsi que cela aurait lieu si la série était convergente. Ajoutons que, si l’on désigne par sn la somme des n premiers termes de la série (3), et par 2m la plus haute puissance de 2 renfermée dans n+1, on trouvera

et, a fortiori,

On en conclura que la somme sn croît indéfiniment avec le nombre entier m, et par conséquent avec n, ce qui est une nouvelle preuve de la divergence de la série.

Considérons encore la série numérique

Les termes de cette série, qui occupent un rang supérieur à n, savoir

seront respectivement inférieurs aux termes correspondants de la progression géométrique

Par suite, la somme des premiers termes pris en tel nombre que l’on voudra sera toujours inférieure à la somme des termes correspondants de la progression géométrique, qui est une série convergente, et à plus forte raison, à la somme de cette progression, c’est-à-dire à

Comme cette dernière somme décroît indéfiniment à mesure que n augmente, il en résulte que la série (4) est elle-même convergente. On est convenu de désigner par la lettre e la somme de cette série. En ajoutant les n premiers termes, on obtiendra, pour valeur approchée du nombre e,

et, d’après ce qu’on vient de dire, l’erreur commise sera inférieure au produit du nième terme par 1n−1. Ainsi, par exemple, si l’on suppose n=11, on trouvera pour la valeur approchée de e

et l’erreur commise dans cette hypothèse sera inférieure au produit de la fraction 11.2.3.4.5.6.7.8.9.10 par 110, c’est-à-dire à 136288000, sorte qu’elle n’altérera pas la septième décimale.

Le nombre e, déterminé comme on vient de le dire, sera souvent employé dans la sommation des suites et dans le Calcul infinitésimal. Les logarithmes pris dans le système qui a ce nombre pour base s’appellent népériens, du nom de Néper, inventeur des logarithmes, ou hyperboliques, parce qu’ils servent à mesurer les diverses parties de l’aire comprise entre l’hyperbole équilatère et ses asymptotes.

On indique généralement la somme d’une série convergente par la somme de ses premiers termes suivie de points. Ainsi, lorsque la série

est convergente, la somme de cette série est représentée par

En vertu de cette convention, la valeur du nombre e se trouvera déterminée par l’équation

et, si l’on considère la progression géométrique

on aura, pour des valeurs numériques de x inférieures à l’unité,

La série

étant supposée convergente, si l’on désigne sa somme par s, et par sn la somme de ses n premiers termes, on trouvera

et, par suite,

formeront une nouvelle série convergente dont la somme sera équivalente à s−sn. Si l’on représente cette même somme par rn, on aura

et rn sera ce qu’on appelle le reste de la série (1) à partir du nième terme.

Lorsque, les termes de la série (1) renfermant une même variable x, cette série est convergente, et ses différents termes fonctions continues de x, dans le voisinage d’une valeur particulière attribuée à cette variable,

sont encore trois fonctions de la variable x, dont la première est évidemment continue par rapport à x dans le voisinage de la valeur particulière dont il s’agit. Cela posé, considérons les accroissements que reçoivent ces trois fonctions, lorsqu’on fait croître x d’une quantité infiniment petite α. L’accroissement de sn sera, pour toutes les valeurs possibles de n, une quantité infiniment petite ; et celui de rn deviendra insensible en même temps que rn si l’on attribue à n une valeur très considérable. Par suite, l’accroissement de la fonction s ne pourra être qu’une quantité infiniment petite. De cette remarque on déduit immédiatement la proposition suivante :

Théorème I. — Lorsque les différents termes de la série (1) sont des fonctions d’une même variable x, continues par rapport à cette variable dans le voisinage d’une valeur particulière pour laquelle la série est convergente, la somme s de la série est aussi, dans le voisinage de cette valeur particulière, fonction continue de x.

En vertu de ce théorème, la somme de la série (2) devra rester fonction continue de la variable x, entre les limites x=−1, x=1; ce qu’on peut vérifier à l’inspection de la valeur de s donnée par l’équation

Lorsque la série

a tous ses termes positifs, on peut ordinairement décider si elle est convergente ou divergente, à l’aide du théorème suivant :

Théorème I. — Cherchez la limite ou les limites vers lesquelles converge, tandis que n croît indéfiniment, l’expression (un)1n, et désignez par k la plus grande de ces limites, ou, en d’autres termes, la limite des plus grandes valeurs de l’expression dont il s’agit. La série (1) sera convergente si l’on a k<1, et divergente si l’on a k>1.

Démonstration. — Supposons d’abord k<1, et choisissons à volonté entre les deux nombres 1 et k un troisième nombre U, en sorte qu’on ait

n venant à croître au delà de toute limite assignable, les plus grandes valeurs de (un)1n ne pourront s’approcher indéfiniment de la limite k, sans finir par être constamment inférieures à U. Par suite, il sera possible d’attribuer au nombre entier n une valeur assez considérable pour que, n obtenant cette même valeur ou une valeur plus grande encore, on ait constamment

Il en résulte que les termes de la série

et, comme cette progression est convergente (à cause de U<1), on peut, de la remarque précédente, conclure a fortiori la convergence de la série (1).

Supposons, en second lieu, k>1, et plaçons encore entre les deux nombres 1 et k un troisième nombre U, en sorte qu’on ait

Si n vient à croître au delà de toute limite, les plus grandes valeurs de (un)1n, en s’approchant indéfiniment de k, finiront par devenir supérieures à U. On pourra donc satisfaire à la condition

ou, ce qui revient au même, à la suivante

par des valeurs de n aussi considérables que l’on voudra ; et par suite, on trouvera dans la série

un nombre indéfini de termes supérieurs aux termes correspondants de la progression géométrique

Comme cette progression est divergente (à cause de U>1), et qu’en conséquence ses différents termes croissent à l’infini, la remarque que l’on vient de faire suffira pour établir la divergence de la série (1).

Dans un grand nombre de circonstances, on peut déterminer la valeur de la quantité k à l’aide du théorème IV (Chap. II, § III). En effet, en vertu de ce théorème, toutes les fois que le rapport un+1un convergera vers une limite fixe, cette limite sera précisément la valeur de k. On peut donc énoncer la proposition suivante :

Théorème II. — Si, pour des valeurs croissantes de n, le rapport

converge vers une limite fixe k, la série (1) sera convergente toutes les fois que l’on aura k<1, et divergente toutes les fois que l’on aura k>1.

Concevons, par exemple, que l’on considère la série

on trouvera

et par conséquent la série sera convergente, ce que l’on savait déjà.

Le premier des deux théorèmes qu’on vient d’établir ne laisse d’incertitude sur la convergence ou la divergence d’une série dont tous les termes sont positifs, que dans le cas particulier où la quantité représentée par k devient égale à l’unité. Dans ce cas particulier, il n’est pas toujours facile de décider la question. Toutefois, nous allons démontrer ici deux nouvelles propositions à l’aide desquelles on peut souvent y parvenir.

Théorème III. — Lorsque, dans la série (1), chaque terme est inférieur à celui qui le précède, cette série et la suivante

sont en même temps convergentes ou divergentes.

Démonstration. — Supposons d’abord la série (1) convergente, et désignons sa somme par s. On aura

et par suite la somme des termes de la série (2), pris en tel nombre que l’on voudra, sera inférieure à

Il en résulte que la série (2) sera convergente.

Supposons, en second lieu, la série (1) divergente. La somme de ses termes, pris en très grand nombre, finira par surpasser toute limite assignable ; et, comme on aura

on devra conclure que la somme des quantités

prises en très grand nombre, finit elle-même par devenir supérieure à toute quantité donnée. La série (2) sera donc alors divergente, conformément au théorème énoncé.

Corollaire. — Si pour la série (1) on prend la suivante

μ désignant une quantité quelconque, la série (2) deviendra

la première sera convergente et les deux autres divergentes.

Théorème IV. — Supposons que l’on désigne par L la caractéristique des logarithmes dans un système quelconque, et que, pour des valeurs croissantes de n, le rapport

converge vers une limite finie h. La série (1) sera convergente si l’on a h>1, et divergente si l’on a h<1.

Démonstration. — Supposons d’abord h>1, et choisissons à volonté entre les deux quantités 1 et h une troisième quantité a, en sorte qu’on ait

Le rapport L⁡(un)L⁡(1n), ou son égal

finira par être, pour de très grandes valeurs de n, constamment supérieur à la quantité a. En d’autres termes, n venant à croître au delà d’une certaine limite, on aura toujours

ou, ce qui revient au même,

et, par suite,

Il en résulte que les termes de la série (1) finiront par être constamment inférieurs aux termes correspondants de la suivante

et, comme cette dernière sera convergente (à cause de a>1), on pourra de la remarque précédente conclure a fortiori la convergence de la série (1).

Supposons, en second lieu, h<1, et plaçons encore entre les quantités 1 et h une troisième quantité a, en sorte qu’on ait

On finira par avoir constamment, pour de très grandes valeurs de n,

ou, ce qui revient au même,

et, par suite,

Il en résulte que les termes de la série (1) finiront par être constamment supérieurs aux termes correspondants de la suivante

et, comme cette dernière sera divergente (à cause de a<1), on pourra de la remarque qu’on vient de faire conclure a fortiori la divergence de la série (1).

Étant données deux séries convergentes dont tous les termes sont positifs, on peut, en ajoutant ou multipliant ces mêmes termes, former une nouvelle série dont la somme résulte de l’addition ou de la multiplication des sommes des deux premières. Nous établirons à ce sujet les deux théorèmes suivants :

Théorème V. — Soient

deux séries convergentes, qui, uniquement composées de termes positifs, aient respectivement pour sommes s et s′:

sera une nouvelle série convergente, qui aura pour somme s+s′.

Démonstration. — Si l’on fait

sn et s'n convergeront respectivement, pour des valeurs croissantes de n, vers les limites s et s′. Par suite, sn+s'n, c’est-à-dire la somme des n premiers termes de la série (8), convergera vers la limite s+s′, ce qui suffit pour établir le théorème énoncé.

Théorème VI. — Les mêmes choses étant posées que dans le théorème précédent,

sera une nouvelle série convergente, qui aura pour somme ss′.

Démonstration. — Soient toujours sn,s'n les sommes des n premiers termes des deux séries (7), et désignons en outre par s′'n, la somme des n premiers termes de la série (9). Si l’on représente par m le plus grand nombre entier compris dans n−12, c’est-à-dire n−12 lorsque n est impair, et n−22 dans le cas contraire, on aura évidemment

et

ou, en d’autres termes,

Concevons maintenant que l’on fasse croître n au delà de toute limite. Le nombre

croîtra lui-même indéfiniment, et les deux sommes sn,sm+1 convergeront vers la limite s, tandis que s'n et s'm+1 convergeront vers la limite s′. Par suite, les deux produits sns'n, sm+1s'm+1 et la somme s′'n comprise entre ces deux produits convergeront vers la limite ss′, ce qui suffit pour établir le théorème VI.

Supposons que la série

se compose de termes, tantôt positifs, tantôt négatifs, et soient respectivement

La valeur numérique de la somme

ne pouvant jamais surpasser

il en résulte que la convergence de la série (2) entraînera toujours celle de la série (1). On doit ajouter que la série (1) sera divergente, si quelques termes de la série (2) finissent par croître au delà de toute limite assignable. Ce dernier cas se présente lorsque les plus grandes valeurs de (ρn)1n convergent, pour des valeurs croissantes de n, vers une limite supérieure à l’unité. Au contraire, lorsque cette limite devient inférieure à l’unité, la série (2) est toujours convergente. On peut, en conséquence, énoncer le théorème suivant :

Théorème I. — Soit ρn la valeur numérique du terme général un de la série (1), et désignons par k la limite vers laquelle convergent, tandis que n croît indéfiniment, les plus grandes valeurs de l’expression (ρn)1n. La série (1) sera convergente si l’on a k<1, et divergente si l’on a k>1.

Lorsque la fraction ρn+1ρn, c’est-à-dire la valeur numérique du rapport un+1un, convergera vers une limite fixe, cette limite sera, en vertu du théorème IV (Chap. II, § III), la valeur cherchée de k. Cette remarque conduit à la proposition que je vais écrire :

Théorème II. — Si pour des valeurs croissantes de n, la valeur numérique du rapport

converge vers une limite fixe k, la série (1) sera convergente toutes les fois que l’on aura k<1, et divergente toutes les fois que l’on aura k>1.

Par exemple, si l’on considère la série

on trouvera

d’où il résulte que la série sera convergente.

Le premier des deux théorèmes qu’on vient d’établir ne laisse d’incertitude sur la convergence ou la divergence d’une série que dans le cas particulier où la quantité représentée par k devient égale à l’unité. Dans ce cas particulier, on peut quelquefois constater la convergence de la série proposée, soit en s’assurant que les valeurs numériques de ses différents termes forment une série convergente, soit en ayant égard au théorème suivant :

Théorème III. — Si dans la série (1) la valeur numérique du terme général un décroît constamment et indéfiniment, pour des valeurs croissantes de n, si de plus les différents termes sont alternativement positifs et négatifs, la série sera convergente.

Considérons, par exemple, la série

La somme des termes dont le rang surpasse n, si on les suppose pris en nombre égal à m, sera

Or la valeur numérique de cette somme, savoir

décroîtra indéfiniment pour des valeurs croissantes de n, quel que soit m, ce qui suffit pour établir la convergence de la série proposée. Les mêmes raisonnements peuvent évidemment s’appliquer à toutes les séries de ce genre. Je citerai, entre autres, la suivante

laquelle, en vertu du théorème III, restera convergente pour toutes les valeurs positives de μ.

Si dans la série (4) on supprime le signe − devant chacun des termes de rang pair, on obtiendra la série (3) du § II, qui est divergente toutes les fois que l’on suppose μ=1 ou μ<1. Par suite, pour transformer une série convergente en série divergente, ou réciproquement, il suffit quelquefois de changer les signes de certains termes. Au reste, cette remarque est uniquement applicable aux séries pour lesquelles la quantité désignée par k dans le théorème II se réduit à l’unité.

Étant donnée une série convergente dont tous les termes sont positifs, on ne peut qu’augmenter la convergence en diminuant les valeurs numériques de ces mêmes termes, et changeant les signes de quelquesuns. Il est bon d’observer qu’on produira ce double effet si l’on multiplie chaque terme par un sinus ou par un cosinus, et cette observation suffit pour établir la proposition suivante :

Théorème IV. — Lorsque la série

uniquement formée de termes positifs, est convergente, chacune des suivantes

l’est pareillement, quelles que soient les valeurs des arcs θ0,θ1,θ2,…,θn,…

Corollaire. — Si l’on suppose généralement

θ désignant un arc quelconque, les séries (5) deviendront respectivement

Ces deux dernières seront donc toujours convergentes en même temps que la série (2).

Si l’on considère à la fois deux séries dont chacune renferme des termes positifs et des termes négatifs, on démontrera facilement à leur égard les théorèmes V et VI du § II, ainsi qu’on va le voir.

Théorème V. — Soient

deux séries convergentes qui aient respectivement pour sommes s et s′;

sera une nouvelle série convergente, qui aura pour somme s+s′.

Démonstration. — Si l’on fait

sn et s'n convergeront respectivement, pour des valeurs croissantes de n, vers les limites s et s′. Par suite, sn+s'n, c’est-à-dire la somme des n premiers termes de la série (8), convergera vers la limite s+s′, ce qui suffit pour établir le théorème énoncé.

Théorème VI. — Les mêmes choses étant posées que dans le théorème précédent, si chacune des séries (7) reste convergente, lorsqu’on réduit ses différents termes à leurs valeurs numériques,

sera une nouvelle série convergente, qui aura pour somme ss′.

Démonstration. — Soient toujours sn,s'n les sommes des n premiers termes des deux séries (7), et désignons en outre par s′'n, la somme des n premiers termes de la série (9). On trouvera

De plus, le théorème VI ayant été démontré dans le second paragraphe pour le cas où les séries (7) ne renferment que des termes positifs, il en résulte que, dans cette hypothèse, chacune des quantités sns'n, s′'n converge, pour des valeurs croissantes de n, vers la limite ss′, et par suite la différence sns'n−s′'n ou, ce qui revient au même, la somme

vers la limite zéro.

Concevons maintenant que, les termes des séries (7) étant les uns positifs et les autres négatifs, on désigne respectivement par

les valeurs numériques de ces différents termes. Supposons de plus, conformément à l’énoncé du théorème, que les séries (10), composées de ces mêmes valeurs numériques, soient toutes deux convergentes. En vertu de la remarque qu’on vient de faire, la somme

convergera, pour des valeurs croissantes de n, vers la limite zéro ; et, comme la valeur numérique de cette somme sera évidemment supérieure à celle de la suivante

il en résulte que cette dernière ou, ce qui revient au même, la différence sns'n−s′'n convergera elle-même vers la limite zéro. Par suite, ss′, qui est la limite du produit sns'n, sera encore celle de s′'n. En d’autres termes, la série (9) sera convergente et aura pour somme le produit ss′.

Scolie. — Le théorème précédent pourrait ne plus subsister si les séries (7), supposées convergentes, cessaient de l’être après la réduction de chaque terme à sa valeur numérique. Concevons, par exemple, que pour chacune des séries (7) on prenne la suivante

La série (9) deviendra

a une valeur numérique évidemment supérieure à

lorsque n est pair, et à

lorsque n est impair, c’est-à-dire, dans tous les cas possibles, une valeur numérique supérieure à l’unité. Cependant la série (11) est convergente. Mais on doit observer qu’elle cesse de l’être lorsqu’on réduit chaque terme à sa valeur numérique, puisqu’elle se change alors en la série (6) du § II.

Soit

une série ordonnée suivant les puissances entières et ascendantes de la variable x,

désignant des coefficients constants positifs ou négatifs. Soit de plus A ce que devient pour la série (2) la quantité k du paragraphe précédent (voir le § III, théorème II). La même quantité, calculée pour la série (1), sera équivalente à la valeur numérique du produit

Théorème I. — Soit A la limite vers laquelle converge, pour des valeurs croissantes de n, la racine nième des plus grandes valeurs numériques de an. La série (1) sera convergente pour toutes les valeurs de x comprises entre les limites

et divergente pour toutes les valeurs de x situées hors des mêmes limites.

Lorsque la valeur numérique du rapport an+1an converge vers une limite fixe, cette limite est (en vertu du théorème IV, Chap. II, § III) la valeur cherchée de A. Cette remarque conduit à une nouvelle proposition que je vais écrire :

Théorème II. — Si, pour des valeurs croissantes de n, la valeur numérique du rapport

converge vers la limite A, la série (1) sera convergente pour toutes les valeurs de x comprises entre les limites

et divergente pour toutes les valeurs de x situées hors des mêmes limites.

Corollaire I. — Prenons pour exemple la série

Comme on trouvera dans cette hypothèse

on en conclura que la série (3) est convergente pour toutes les valeurs de x renfermées entre les limites

et divergente pour les valeurs de x situées hors de ces limites.

Corollaire II. — Prenons pour second exemple la série

dans laquelle le terme constant est censé réduit à zéro. On trouvera dans cette hypothèse

et, par suite, A=1. La série (4) sera donc encore convergente ou divergente, suivant que la valeur numérique de x sera inférieure ou supérieure à l’unité.

Corollaire III. Si pour la série (1) on prend la suivante

μ désignant une quantité quelconque, on trouvera

et, par suite,

On en conclura que la série (5) est, comme les séries (3) et (4), convergente ou divergente, suivant que l’on attribue à la variable x une valeur numérique inférieure ou supérieure à l’unité.

Corollaire IV. — Considérons encore la série

Comme on aura dans ce cas

et, par suite,

on en conclura que la série est convergente entre les limites

c’est-à-dire pour toutes les valeurs réelles possibles de la variable x.

Corollaire V. — Considérons enfin la série

En lui appliquant le théorème II, on trouvera

et l’on aura par suite

On en conclura que la série (7) est toujours divergente, excepté lorsqu’on suppose x=0, auquel cas elle se réduit à son premier terme 1.

En examinant les résultats qu’on vient d’obtenir, on reconnaît immédiatement que, parmi les séries ordonnées suivant les puissances ascendantes et entières de la variable x, les unes sont tantôt convergentes, tantôt divergentes, selon la valeur attribuée à cette variable, tandis que d’autres restent toujours convergentes, quel que soit x, et d’autres toujours divergentes, excepté pour x=0. On peut ajouter que le théorème I ne laisse d’incertitude sur la convergence d’une semblable série que dans le cas où la valeur numérique de x devient égale à la constante positive représentée par 1A, c’est-à-dire lorsqu’on suppose

Dans ce cas particulier, la série est tantôt convergente, tantôt divergente, et la convergence dépend quelquefois du signe de la variable x. Par exemple, si dans la série (4), pour laquelle A=1, on fait successivement

on obtiendra les deux suivantes

dont la première est divergente (voir dans le § II le corollaire du théorème III) et la seconde convergente, ainsi que cela résulte du théorème III (§ III).

Il est encore essentiel de remarquer que, par suite du théorème I, lorsqu’une série ordonnée suivant les puissances ascendantes et entières d’une variable x sera convergente pour une valeur numérique de x différente de zéro, elle restera convergente, si l’on vient à diminuer cette valeur numérique ou même à la faire décroître indéfiniment.

Lorsque deux séries ordonnées suivant les puissances ascendantes et entières de la variable x sont convergentes pour une même valeur de la variable, on peut leur appliquer les théorèmes V et VI du § III. Cette remarque suffit pour établir les deux propositions que je vais énoncer :

Théorème III. — Supposons que les deux séries

étant à la fois convergentes, lorsqu’on attribue à la variable x une certaine valeur, aient alors pour sommes respectives s et s′,

sera, dans le même cas, une nouvelle série convergente, qui aura pour sommes s+s′.

Corollaire. — On étendra facilement ce théorème à tant de séries que l’on voudra. Par exemple, si les trois séries

sont convergentes pour une même valeur attribuée à la variable x, et que l’on désigne par s,s′,s″ leurs sommes respectives,

sera une nouvelle série convergente, qui aura pour somme s+s′+s″.

Théorème IV. — Les mêmes choses étant posées que dans le théorème précédent, si de plus chacune des séries (10) reste convergente, lorsqu’on réduit ses différents termes à leurs valeurs numériques,

sera une nouvelle série convergente, qui aura pour somme ss′.

Corollaire I. — Le théorème précédent se trouve compris dans la formule

qui subsiste dans le cas où chacune des séries (10) reste convergente lors même qu’on réduit ses différents termes à leurs valeurs numériques, et qui sert à développer dans cette hypothèse le produit des sommes des deux séries en une nouvelle série de même forme.

Corollaire II. — En répétant plusieurs fois de suite l’opération indiquée par l’équation (13), on pourrait multiplier entre elles les sommes de trois ou d’un plus grand nombre de séries semblables aux séries (10), et dont chacune resterait convergente après la réduction de ses différents termes à leurs valeurs numériques. Le produit obtenu serait la somme d’une nouvelle série convergente ordonnée suivant les puissances ascendantes et entières de la variable x.

Corollaire III. — Si dans les deux corollaires précédents on suppose que toutes les séries dont on multiplie les sommes deviennent égales, on obtiendra pour produit une puissance entière de la somme de chacune d’elles, et cette puissance se trouvera encore représentée par la somme d’une série du même genre. Par exemple, si dans l’équation (13) on fait a0=b0, a1=b1, a2=b2,…, on en tirera

Corollaire IV. — Si l’on prend pour termes généraux des séries (10)

et

μ,μ′ désignant deux quantités quelconques, et la variable x étant renfermée entre les limites x=−1, x=+1, chacune des séries (10) restera convergente, même lorsqu’on réduira ses différents termes à leurs valeurs numériques, et le terme général de la série (12) deviendra

Cela posé, si l’on appelle φ(μ) la somme de la première des séries (10) dans l’hypothèse que l’on vient de faire, c’est-à-dire, si l’on pose

les sommes des séries (10) et (12) seront respectivement désignées, dans la même hypothèse, par φ(μ),φ(μ′) et φ(μ+μ′); en sorte que l’équation (13) deviendra

Lorsque dans l’équation (13) on remplace la somme de la série

par un polynôme composé d’un nombre fini de termes, on obtient une formule qui ne cesse jamais d’être exacte, tant que la série

demeure convergente. C’est ce que nous allons prouver directement, en établissant le théorème qui suit :

Théorème V. — Si, la série (1) étant convergente, on multiplie la somme de cette série par le polynôme

dans lequel m désigne un nombre entier, on obtiendra pour produit la somme d’une nouvelle série convergente de même forme, dont le terme général sera

pourvu que l’on considère comme nulles dans les premiers termes celles des quantités

qui se trouveront affectées d’indices négatifs en d’autres termes, on aura

Démonstration. — Pour multiplier la somme de la série (1) par le polynôme (17), il suffira de la multiplier successivement par les différents termes de ce polynôme. On aura donc

Comme on a de plus, pour des valeurs entières quelconques de n,

on en conclura, en faisant croître n indéfiniment, et passant aux limites,

On trouvera de même

Concevons maintenant que dans la série (1) on fasse varier la valeur de x par degrés insensibles. Tant que la série restera convergente, c’est-à-dire tant que la valeur de x demeurera comprise entre les limites

la somme de la série sera (en vertu du théorème I, § I) une fonction continue de la variable x. Soit φ(x) cette fonction continue. L’équation

subsistera pour toutes les valeurs de x renfermées entre les limites −1A,+1A, ce que nous indiquerons en écrivant ces limites à côté de la série, comme on le voit ici :

Lorsque la série est supposée connue, on peut quelquefois en déduire la valeur de la fonction φ(x) sous forme finie, et c’est là ce qu’on appelle sommer la série. Mais le plus souvent la fonction φ(x) est donnée, et l’on se propose de revenir de cette fonction à la série, ou, en d’autres termes, de développer la fonction en série convergente ordonnée suivant les puissances ascendantes et entières de la variable x. Il est facile d’établir à ce sujet la proposition que je vais énoncer :

Théorème VI. — Une fonction continue de la variable x ne peut être développée que d’une seule manière en série convergente ordonnée suivant les puissances ascendantes et entières de cette variable.

Démonstration. — En effet, supposons qu’on ait développé par deux méthodes différentes la fonction φ(x), et soient.

les deux développements, c’est-à-dire deux séries dont chacune, étant convergente pour des valeurs de x différentes de zéro, ait pour somme, tant qu’elle demeure convergente, la fonction φ(x). Ces deux séries étant constamment convergentes pour de très petites valeurs numériques de x, on aura, pour de semblables valeurs,

Comme, en faisant évanouir x, on tire de l’équation précédente

il en résulte qu’on peut la réduire généralement à

ou, ce qui revient au même, à

Si l’on multiplie par 1x les deux membres de cette dernière équation, on obtiendra la suivante

qui devra encore subsister pour de très petites valeurs numériques de la variable x, et de laquelle on conclura, en posant x=0,

En continuant de même, on ferait voir que les constantes a0,a1,a2,… sont respectivement égales aux constantes b0,b1,b2,…, d’où il suit que les deux développements de la fonction φ(x) sont identiques.

Le Calcul différentiel fournit des méthodes très expéditives pour développer les fonctions en séries. Nous exposerons plus tard ces méthodes, et nous nous bornerons pour l’instant à faire connaître, avec le développement de la fonction (1+x)μ, dans laquelle μ désigne une quantité quelconque, deux autres développements que l’on ramène facilement au premier, savoir, ceux des fonctions

A désignant une constante positive, et L la caractéristique des logarithmes dans un système choisi à volonté. En conséquence, nous allons résoudre l’un après l’autre les trois problèmes qui suivent :

Problème I. — Développer, lorsque cela se peut, la fonction

en série convergente ordonnée suivant les puissances ascendantes et entières de la variable x.

Solution. — Si d’abord on suppose μ=m, m désignant un nombre entier quelconque, on aura, par la formule de Newton,

La série dont la somme constitue le second membre de cette formule est toujours composée d’un nombre fini de termes ; mais, si l’on y remplace le nombre entier m par une quantité quelconque μ, la nouvelle série que l’on obtiendra, savoir

se trouvera composée en général d’un nombre indéfini de termes, et sera convergente seulement pour des valeurs numériques de x inférieures à l’unité. Soit, dans cette hypothèse, φ(μ) la somme de la nouvelle série, en sorte qu’on ait

En vertu du théorème I (§ I), φ(μ) sera fonction continue de la variable μ entre des limites quelconques de cette variable, et l’on aura (voir le théorème III, corollaire IV)

Cette dernière équation étant entièrement semblable à l’équation (2) du Chapitre V (§ I) se résoudra de la même manière, et l’on en conclura

La valeur de φ(μ) étant ainsi déterminée, si on la substitue dans la formule (15), on trouvera, pour toutes les valeurs de x comprises entre les limites x=−1, x=+1,

Lorsque la valeur numérique de x devient supérieure à l’unité, la série (5), n’étant plus convergente, cesse d’avoir une somme, en sorte que l’équation (20) ne subsiste plus. Dans la même hypothèse, il devient impossible, ainsi qu’on le prouvera plus tard à l’aide du Calcul infinitésimal, de développer la fonction (1+x)μ en série convergente ordonnée suivant les puissances ascendantes et entières de la variable x.

Corollaire I. — Si dans l’équation (20) on remplace μ par 1α et x par αx, α désignant une quantité infiniment petite, on aura, pour toutes les valeurs de αx renfermées entre les limites −1,+1, ou, ce qui revient au même, pour toutes les valeurs de x renfermées entre les limites −1α,+1α,

Cette dernière équation devant subsister, quelque petite que soit la valeur numérique de α, si l’on désigne à l’ordinaire, par l’abréviation lim placée devant une expression qui renferme la variable α, la limite vers laquelle converge cette expression, tandis que la valeur numérique de α décroît indéfiniment, on trouvera, en passant aux limites,

Il reste à chercher la limite de (1+αx)1α. Or, en premier lieu, on tirera de la formule précédente

ou, en d’autres termes,

e désignant la base des logarithmes népériens [voir le § I, équat. (6)]. On en conclura immédiatement

et, par suite,

Si maintenant on remet la valeur de lim⁡(1+αx)1α dans l’équation (21), on obtiendra la suivante :

On pourrait arriver directement à l’équation (23) en observant que la série

est convergente pour toutes les valeurs possibles de la variable x, et cherchant la fonction de x qui représente la somme de cette même série. En effet, soit φ(x) la somme de la série (6) qui a pour terme général

φ(y) sera la somme de la série qui a pour terme général

et (en vertu du théorème VI, § III) le produit de ces deux sommes sera la somme d’une nouvelle série qui aura pour terme général

Ce produit sera donc égal à φ(x+y), et par suite, si l’on fait

la fonction φ(x) vérifiera l’équation

En résolvant cette équation, on en tirera

c’est-à-dire

Corollaire II. — Si, après avoir retranché l’unité de chaque membre de l’équation (20), on divise les deux membres par μ, l’équation que l’on obtiendra pourra s’écrire ainsi qu’il suit :

De plus, comme en désignant par l la caractéristique des logarithmes népériens pris dans le système dont la base est e, on a évidemment

on en conclura

et, par suite,

Cela posé, la formule (24) deviendra

L’équation précédente subsiste tant que la valeur numérique de x reste inférieure à l’unité ; et, dans ce cas, la série

est convergente, aussi bien que la série (4), qui en diffère seulement par les signes des termes de rang impair. Les mêmes séries devenant divergentes, dès qu’on suppose la valeur numérique de x supérieure à l’unité, l’équation (26) cesse d’avoir lieu dans cette hypothèse.

Dans le cas particulier où l’on prend x=1, la série (27) se réduit à la série (3) du troisième paragraphe, laquelle est convergente, comme on l’a fait voir. L’équation (26) doit donc alors subsister, en sorte qu’on a

Si l’on prenait au contraire x=−1, la série (27) deviendrait divergente et n’aurait plus de somme.

On peut remarquer encore que, si après avoir écrit −x au lieu de x dans la formule (26), on change à la fois les signes des deux membres, on obtiendra la suivante

Problème II. — Développer la fonction

dans laquelle A désigne un nombre quelconque, en série convergente ordonnée suivant les puissances ascendantes et entières de la variable x.

Solution. — Désignons toujours par la caractéristique l les logarithmes népériens pris dans le système dont la base est e. On aura, d’après la définition même des logarithmes,

et l’on en conclura

Par suite, en ayant égard à l’équation (23), on trouvera

Cette dernière formule subsiste pour toutes les valeurs réelles possibles de la variable x.

Probleme III. — La caractéristique L désignant les logarithmes pris dans le système dont la base est A, développer, lorsque cela se peut, la fonction

en série convergente ordonnée suivant les puissances ascendantes et entières de la variable x.

Solution. — Désignons toujours par l la caractéristique des logarithmes népériens. On aura, en vertu des propriétés connues des logarithmes,

et par suite, en ayant égard à l’équation (26), on trouvera, pour toutes les valeurs de x comprises entre les limites −1,+1,

Cette dernière formule subsiste dans le cas même où l’on prend x=1; mais elle cesse d’avoir lieu lorsqu’on suppose x=−1 ou x2>1.

‌

## Chapitre VII

#### CHAPITRE VII.

##### § I. — Considérations générales sur les expressions imaginaires.

En Analyse, on appelle expression symbolique ou symbole toute combinaison de signes algébriques qui ne signifie rien par elle-même ou à laquelle on attribue une valeur différente de celle qu’elle doit naturellement avoir. On nomme de même équations symboliques toutes celles qui, prises à la lettre et interprétées d’après les conventions généralement établies, sont inexactes ou n’ont pas de sens, mais desquelles on peut déduire des résultats exacts, en modifiant et altérant selon des règles fixes, ou ces équations elles-mêmes, ou les symboles qu’elles renferment. L’emploi des expressions ou équations symboliques est souvent un moyen de simplifier les calculs et d’écrire sous une forme abrégée des résultats assez compliqués en apparence. C’est ce qu’on a déjà vu dans le second paragraphe du troisième Chapitre, où la formule (9) fournit une valeur symbolique très simple de l’inconnue x assujettie à vérifier les équations (4). Parmi les expressions ou équations symboliques dont la considération est de quelque importance en Analyse, on doit surtout distinguer celles que l’on a nommées imaginaires. Nous allons montrer comment on peut être conduit à en faire usage.

On sait que les sinus et cosinus de l’arc a+b sont donnés en fonction des sinus et cosinus des arcs a et b par les formules

Supposons que l’on multiplie l’une par l’autre les deux expressions symboliques

en opérant d’après les règles connues de la multiplication algébrique, comme si −1 était une quantité réelle dont le carré fût égal à −1. Le produit obtenu se composera de deux parties : l’une toute réelle, l’autre ayant pour facteur −1; et la partie réelle fournira la valeur de cos⁡(a+b), tandis que le coefficient −1 fournira celle de sin⁡(a+b). Pour constater cette remarque, on écrit la formule

Les trois expressions que renferme l’équation précédente, savoir

sont trois expressions symboliques qui ne peuvent s’interpréter d’après les conventions généralement établies, et ne représentent rien de réel. On les a nommées pour cette raison expressions imaginaires. L’équation (2) elle-même, prise à la lettre, se trouve inexacte et n’a pas de sens. Pour en tirer des résultats exacts, il faut, en premier lieu, développer son second membre par la multiplication algébrique, ce qui réduit cette équation à

Il faut, en second lieu, dans l’équation (3), égaler la partie réelle du premier membre à la partie réelle du second, puis le coefficient de −1 dans le premier membre au coefficient de −1 dans le second. On est ainsi ramené aux équations (1) que l’on doit considérer comme implicitement renfermées l’une et l’autre dans la formule (2).

En général, on appelle expression imaginaire toute expression symbolique de la forme

α,β désignant deux quantités réelles ; et l’on dit que deux expressions imaginaires

sont égales entre elles, lorsqu’il y a égalité de part et d’autre : 1o entre les parties réelles α et γ; 2o entre les coefficients de −1, savoir β et δ. L’égalité de deux expressions imaginaires s’indique, comme celle de deux quantités réelles, par le signe =, et il en résulte ce qu’on appelle une équation imaginaire. Cela posé, toute équation imaginaire n’est que la représentation symbolique de deux équations entre quantités réelles. Par exemple, l’équation symbolique

équivaut seule aux deux équations réelles

Lorsque, dans l’expression imaginaire

le coefficient β de −1 s’évanouit, le terme β−1 est censé réduit à zéro, et l’expression elle-même à la quantité réelle α. En vertu de cette convention, les expressions imaginaires comprennent, comme cas particuliers, les quantités réelles.

Les expressions imaginaires peuvent être soumises, aussi bien que les quantités réelles, aux diverses opérations de l’Algèbre. Si l’on effectue en particulier l’addition, la soustraction ou la multiplication de deux ou de plusieurs expressions imaginaires, en opérant d’après les règles établies pour les quantités réelles, on obtiendra pour résultat une nouvelle expression imaginaire qui sera ce qu’on appelle la somme, la différence ou le produit des expressions données ; et l’on se servira des notations ordinaires pour indiquer cette somme, cette différence ou ce produit. Par exemple, si l’on donne seulement deux expressions imaginaires

on trouvera

Il est bon de remarquer que le produit de deux ou plusieurs expressions imaginaires, comme celui de deux ou plusieurs binômes réels, restera le même, dans quelque ordre qu’on multiplie ses différents facteurs.

Diviser une première expression imaginaire par une seconde, c’est trouver une troisième expression imaginaire qui, multipliée par la seconde, reproduise la première. Le résultat de cette opération est le quotient des deux expressions données. On se sert pour l’indiquer du signe ordinaire de la division. Ainsi, par exemple,

représente le quotient des deux expressions imaginaires

Élever une expression imaginaire à la puissance du degré m (m désignant un nombre entier), c’est former le produit de m facteurs égaux à cette expression. On indique la puissance mième de α+β−1 par la notation

Extraire la racine nième de l’expression imaginaire α+β−1, ou, en d’autres termes, élever cette expression à la puissance du degré 1n (n désignant un nombre entier quelconque), c’est former une nouvelle expression imaginaire dont la puissance nième reproduise α+β−1. Ce problème admettant plusieurs solutions (voir le § IV), il en résulte que l’expression imaginaire α+β−1 a plusieurs racines du degré n. Lorsque nous voudrons désigner indistinctement l’une quelconque d’entre elles, nous emploierons la notation

ou la suivante

Dans le cas particulier où β s’évanouit, α+β−1 se réduit à une quantité réelle α, et parmi les valeurs de l’expression

il peut s’en trouver une ou deux de réelles, comme on le verra ci-après.

Outre les puissances entières et les racines correspondantes des expressions imaginaires, on a souvent à considérer ce qu’on appelle leurs puissances fractionnaires ou négatives. On doit faire à ce sujet les remarques suivantes.

Pour élever l’expression imaginaire α+β−1 à la puissance fractionnaire du degré mn, il faut, en supposant la fraction mn réduite à sa plus simple expression : 1o extraire la racine nième de l’expression donnée ; 2o élever cette racine à la puissance entière du degré m. Le problème pouvant être résolu de plusieurs manières (voir ci-après le § IV), nous désignerons indistinctement l’une quelconque des puissances du degré mn par la notation

Élever l’expression imaginaire α+β−1 à la puissance négative du degré −m, ou −1n, ou −mn c’est diviser l’unité par la puissance du degré m, ou 1n, ou mn de la même expression. Le problème admettant une solution seulement, dans le premier cas, et plusieurs solutions dans chacun des deux autres, on indique la puissance du degré −m par la notation simple

tandis que les deux notations

représentent, la première, une quelconque des puissances du degré −1n, et la seconde une quelconque des puissances du degré −mn.

On dit que deux expressions imaginaires sont conjuguées l’une à l’autre, lorsque ces deux expressions ne different entre elles que par le signe du coefficient de −1. La somme de deux semblables expressions est toujours réelle, ainsi que leur produit. En effet les deux expressions imaginaires conjuguées

donnent pour somme 2α et pour produit α2+β2. La dernière partie de cette observation conduit à un théorème relatif aux nombres, et dont voici l’énoncé :

Théorème I. — Si l’on multiplie l’un par l’autre deux nombres entiers dont chacun soit la somme de deux carrés, le produit sera encore une somme de deux carrés.

Démonstration. — Soient

et, en multipliant celles-ci membre à membre, on obtiendra la suivante

Si l’on échange entre elles dans cette dernière les lettres α′ et β′, on trouvera

Il y a donc en général deux manières de décomposer en deux carrés le produit de deux nombres entiers dont chacun est la somme de deux carrés. Ainsi, par exemple, on tire des équations (7) et (8)

On voit par ces considérations que l’emploi des expressions imaginaires peut être d’une grande utilité, non seulement dans l’Algèbre ordinaire, mais encore dans la Théorie des nombres.

Quelquefois on représente une expression imaginaire par une seule lettre. C’est un artifice qui augmente les ressources de l’Analyse, et dont nous ferons usage dans ce qui va suivre.

Une propriété remarquable de toute expression imaginaire

c’est de pouvoir se mettre sous la forme

ou, ce qui revient au même, les deux équations réelles

on en tirera

et, après avoir ainsi déterminé la valeur du nombre ρ, il ne restera, pour vérifier complètement les équations (2), qu’à trouver un arc θ dont le cosinus et le sinus soient respectivement

Ce dernier problème est toujours soluble, attendu que chacune des quantités αα2+β2,βα2+β2 a une valeur numérique inférieure à l’unité, et que la somme de leurs carrés est égale à 1. De plus, il admet une infinité de solutions différentes, puisque, après avoir calculé une valeur convenable de l’arc θ, on pourra, sans changer ni le sinus ni le cosinus, augmenter ou diminuer cet arc d’un nombre quelconque de circonférences.

Lorsque l’expression imaginaire α+β−1 se trouve ramenée à la forme

la quantité positive ρ est ce qu’on appelle le module de cette expression imaginaire ; et ce qui reste après la suppression du module, c’està-dire le facteur

est ce que nous nommerons l’expression réduite. Comme des quantités α et β supposées connues on ne déduit pour le module ρ qu’une valeur unique déterminée par l’équation (3), il en résulte que le module reste le même pour deux expressions imaginaires égales. On peut donc énoncer le théorème suivant :

Théorème I. — L’égalité de deux expressions imaginaires entraîne toujours l’égalité des modules et, par conséquent, celle des expressions réduites.

Si l’on compare entre elles deux expressions imaginaires conjuguées, on trouvera encore que leurs modules sont égaux. Le carré du module commun à ces deux expressions ne sera autre chose que leur produit.

Lorsque dans l’expression imaginaire α+β−1 le second terme β s’évanouit, cette expression se réduit à une quantité réelle α. Dans la même hypothèse, on tire des équations (3) et (4): 1o quand α est positif,

et, par suite,

k désignant un nombre entier quelconque ; 2o quand α est négatif,

et, par suite,

Ainsi le module d’une quantité réelle α n’est autre chose que sa valeur numérique α2, et l’expression réduite qui correspond à une semblable quantité est toujours +1 ou −1, savoir

lorsqu’il s’agit d’une quantité négative.

Toute expression imaginaire qui a zéro pour module se réduit ellemême à zéro, puisque ses deux termes s’évanouissent. Réciproquement, comme le cosinus et le sinus d’un arc ne deviennent jamais nuls en même temps, il en résulte qu’une expression imaginaire ne peut se réduire à zéro qu’autant que son module s’évanouit.

Toute expression imaginaire qui a l’unité pour module est nécessairement une expression réduite. Ainsi, par exemple,

sont quatre expressions réduites conjuguées deux à deux. Effectivement, pour tirer ces quatre expressions de la formule

il suffira de poser successivement

k désignant un nombre entier quelconque.

Les calculs relatifs aux expressions imaginaires pouvant être simplifiés par la considération des expressions réduites, il importe de faire connaître les principales propriétés de ces dernières. Ces propriétés sont comprises dans les théorèmes que je vais énoncer.

Théorème II. — Pour multiplier l’une par l’autre deux expressions réduites

il suffit d’ajouter les arcs θ et θ′ qui leur correspondent.

Démonstration. — On a, en effet,

Corollaire. — Si dans la formule précédente on fait θ=−θ, on trouvera, comme on devait s’y attendre,

Théorème III. — Pour multiplier les unes par les autres plusieurs expressions réduites

il suffit d’ajouter les arcs θ,θ′,θ″,… qui leur correspondent.

Démonstration. — En effet, on aura successivement

et, en continuant de même, on trouvera généralement, quel que soit le nombre des arcs θ,θ′,θ″,…,

Corollaire. — Si l’on développe par la multiplication immédiate le premier membre de l’équation (7), le développement se composera de deux parties, l’une toute réelle, l’autre ayant pour facteur −1. Cela posé, la partie réelle fournira la valeur de

Supposons, par exemple, que l’on considère seulement trois arcs θ,θ′,θ″,… L’équation (7) deviendra

et, après avoir développé le premier membre de cette dernière par la multiplication algébrique, on en conclura

Théorème IV. — Pour diviser l’expression réduite

par la suivante

il suffit de retrancher l’arc θ′, qui correspond à la seconde, de l’arc θ correspondant à la première.

Démonstration. — Soit x le quotient cherché, en sorte qu’on ait

Ce quotient devra être une nouvelle expression imaginaire tellement choisie, que, en la multipliant par cos⁡θ′+−1sin⁡θ′ on reproduise cos⁡θ+−1sin⁡θ. En d’autres termes, x devra satisfaire à l’équation

Pour tirer de cette équation la valeur de x, il suffira de multiplier les deux membres par

On aura donc en définitive

Corollaire. — Si dans l’équation (8) on fait θ=0, elle donnera

Théorème V. — Pour élever l’expression imaginaire

à la puissance du degré m (m désignant un nombre entier quelconque), il suffit de multiplier dans cette expression l’arc θ par le nombre m.

Démonstration. — En effet, les arcs θ,θ′,θ″,… pouvant être quelconques dans la formule (7), si on les suppose tous égaux à l’arc θ et en nombre m, on trouvera

Corollaire. — Si dans l’équation (10) on fait successivement θ=z, θ=−z, on obtiendra les deux suivantes :

Le premier membre de chacune de ces dernières, étant toujours un produit de m facteurs égaux, pourra être développé par la multiplication immédiate de ces facteurs ou, ce qui revient au même, par la formule de Newton. Si, après avoir effectué le développement dont il s’agit, on égale de part et d’autre dans chaque équation : 1o les parties réelles ; 2o les coefficients de −1, on en conclura

On trouvera, par exemple, en supposant m=2,

en supposant m=3,

Théorème VI. — Pour élever l’expression imaginaire

à la puissance du degré −m (m désignant un nombre entier quelconque), il suffit de multiplier dans cette expression l’arc θ par le degré −m.

Démonstration. — En effet, d’après la définition que nous avons donnée des puissances négatives (voir le § I), on aura

Par suite, en ayant égard à la formule (9), on trouvera

Après avoir établi, comme nous venons de le faire, les principales propriétés des expressions réduites, il devient facile de multiplier ou de diviser l’une par l’autre deux ou plusieurs expressions imaginaires, quels que soient leurs modules, aussi bien que d’élever une expression imaginaire quelconque à la puissance du degré m ou −m (m désignant un nombre entier). On peut, en effet, exécuter simplement ces diverses opérations à l’aide des théorèmes suivants :

Théorème VII. — Pour obtenir le produit de deux ou de plusieurs expressions imaginaires, il suffit de multiplier le produit des expressions réduites qui leur correspondent par le produit des modules.

Démonstration. — Le théorème énoncé se déduit immédiatement de ce principe, que le produit de plusieurs facteurs réels ou imaginaires reste le même dans quelque ordre qu’on les multiplie. Soient effectivement

plusieurs expressions imaginaires, dont ρ,ρ′,ρ″,… désignent les modules. Lorsqu’on voudra multiplier entre elles ces expressions dont chacune est le produit d’un module par une expression réduite, on pourra, en vertu du principe qu’on vient de rappeler, former, d’une part, le produit de tous les modules, de l’autre, celui de toutes les expressions réduites, puis multiplier ces deux derniers produits l’un par l’autre. On trouvera de cette manière pour résultat définitif

Corollaire I. — Le produit de plusieurs expressions imaginaires est une nouvelle expression imaginaire qui a pour module le produit des modules de toutes les autres.

Corollaire II. — Comme une expression imaginaire ne s’évanouit jamais qu’avec son module, et que, pour faire évanouir le produit de plusieurs modules, il faut nécessairement supposer l’un d’eux réduit à zéro, il est clair qu’on peut tirer du théorème VII la conclusion suivante :

Le produit de deux ou de plusieurs expressions imaginaires ne peut s’évanouir qu’autant que l’une d’elles se réduit à zéro.

Théorème VIII. — Pour obtenir le quotient de deux expressions imaginaires, il suffit de multiplier le quotient des expressions réduites qui leur correspondent par le quotient des modules.

Démonstration. — Supposons qu’il s’agisse de diviser l’expression imaginaire

dont le module est ρ, par la suivante

dont le module est ρ′. Si l’on désigne par x le quotient demandé, x devra être une nouvelle expression imaginaire propre à vérifier l’équation

Pour tirer de cette équation la valeur de x, on multipliera les deux membres par le produit des deux facteurs

et l’on trouvera de cette manière, en écrivant ρρ′ au lieu de ρ1ρ′,

On aura donc en dernière analyse

est précisément le quotient des deux expressions réduites

il est clair que, après avoir établi la formule (16), nous devons considérer le théorème VIII comme démontré.

Corollaire. — Si dans l’équation (16) on fait θ=0, elle donnera

Théorème IX. — Pour obtenir la mième puissance d’une expression imaginaire (m désignant un nombre entier quelconque), il suffit de multiplier la mième puissance de l’expression réduite correspondante par la mième puissance du module.

Démonstration. — En effet, si dans le théorème VII on suppose les expressions imaginaires

toutes égales entre elles et en nombre m, leur produit sera équivalent à la puissance mième de la première, c’est-à-dire à

et, comme dans cette hypothèse l’expression (15) deviendra

on aura définitivement

étant égale (en vertu du théorème V) à

il en résulte que, après avoir établi la formule (18), on doit considérer le théorème IX comme démontré.

Théorème X. — Pour élever une expression imaginaire à la puissance du degré −m (m désignant un nombre entier), il suffit de former les puissances semblables du module et de l’expression réduite, puis de multiplier ces deux dernières l’une par l’autre.

Démonstration. — Supposons qu’il s’agisse d’élever à la puissance du degré −m l’expression imaginaire

dont le module est ρ. On aura, en vertu de la définition des puissances négatives,

Par suite, en ayant égard à la formule (17), on trouvera

ou, ce qui revient au même,

Cette dernière formule réunie à l’équation (13) fournit la démonstration complète du théorème X.

Supposons que l’on désigne par m et n deux nombres entiers premiers entre eux. Si l’on fait usage des notations adoptées dans le § I, les racines nièmes de l’unité, ou, ce qui revient au même, ses puissances du degré 1n seront les diverses valeurs de l’expression

et, de même, les puissances fractionnaires de l’unité, positives ou négatives, du degré mn ou −mn, seront les diverses valeurs de

On en conclura que, pour déterminer ces racines et ees puissances, il suffit de résoudre, l’un après l’autre, les trois problèmes suivants.

Problème I. — Trouver les diverses valeurs réelles ou imaginaires de l’expression

Solution. — Soit x l’une de ces valeurs ; et, afin de la présenter sous la forme générale qui comprend à la fois toutes les quantités réelles et toutes les expressions imaginaires, supposons

r désignant une quantité positive, et t un arc réel. On aura, d’après la définition même de l’expression ((1))1n,

ou, ce qui revient au même,

et, par suite,

k représentant un nombre entier quelconque. Les quantités r et t étant ainsi déterminées, les diverses valeurs propres à vérifier l’équation (1) seront évidemment comprises dans la formule

En d’autres termes, les diverses valeurs de ((1))1n seront données par l’équation

Soit maintenant h le nombre entier le plus rapproché du rapport kn. La différence entre les deux nombres h, kn sera tout au plus égale à 12, en sorte qu’on aura

k′n désignant une fraction égale ou inférieure à 12, et, par suite, k′ un nombre entier inférieur ou tout au plus égal à n2. On en conclura

Par conséquent, toutes les valeurs de ((1))1n seront comprises dans la formule

Corollaire I. Lorsque n est pair, les diverses valeurs que le nombre entier k peut recevoir, sans sortir des limites 0,n2, sont respectivement

Pour chacune de ces valeurs de k, la formule (3) fournit en général deux valeurs imaginaires conjuguées de l’expression ((1))1n, c’est-à-dire deux racines imaginaires de l’unité conjuguées et du degré n. Seulement, on trouve, pour k=0, une racine réelle +1, et, pour k=n2, une autre racine réelle −1. En résumé, lorsque n est pair, l’expression

admet deux valeurs réelles, savoir

avec n−2 valeurs imaginaires conjuguées deux à deux, savoir

Le nombre total de ces valeurs réelles ou imaginaires est égal à n.

Supposons, par exemple, n=2. On trouvera qu’il existe deux valeurs de l’expression

et que ces valeurs, toutes deux réelles, sont respectivement

Supposons encore n=4. On trouvera qu’il existe quatre valeurs de l’expression

ou, ce qui revient au même, quatre valeurs de x propres à vérifier l’équation

Parmi ces quatre valeurs, deux sont réelles, savoir

Les deux autres sont imaginaires et respectivement égales, la première à

la seconde à

Corollaire II. — Lorsque n est impair, les diverses valeurs que le nombre entier k peut recevoir, sans sortir des limites 0,n2, sont respectivement

Pour chacune de ces valeurs de k, la formule (3) fournit en général deux valeurs imaginaires conjuguées de l’expression ((1))1n, c’est-à-dire deux racines imaginaires conjuguées et du degré n. Seulement, on trouve, pour k=0, une racine unique et réelle, savoir +1. En résumé, lorsque n est impair, l’expression

n−1 valeurs imaginaires conjuguées deux à deux, savoir

Le nombre total de ces valeurs réelles ou imaginaires est égal à n.

Supposons, par exemple, n=3. On trouvera qu’il existe trois valeurs de l’expression

ou, ce qui revient au même, trois valeurs de x propres à vérifier l’équation

et que ces valeurs, dont une est réelle, sont respectivement

De plus, le côté de l’hexagone étant, comme on sait, égal au rayon, et le supplément de l’arc sous-tendu par ce côté ayant pour mesure 2π3, on obtiendra facilement les équations

en vertu desquelles les valeurs imaginaires de l’expression ((1))12 se réduisent à

Corollaire III. — n désignant un nombre entier quelconque, le nombre des valeurs, soit réelles, soit imaginaires, de l’expression ((1))1n, ou, ce qui revient au même, le nombre des valeurs de x propres à vérifier l’équation xn=1 restera toujours égal à n.

Problème II. — Trouver les diverses valeurs réelles ou imaginaires de l’expression

Solution. — Les nombres m et n étant supposés premiers entre eux, on aura, d’après la définition même de l’expression ((1))mn,

puis, en remettant pour ((1))1n sa valeur générale tirée de l’équation (3), on trouvera

et, par suite,

Pour déduire de cette dernière formule toutes les valeurs de ((1))mn, il ne reste qu’à donner successivement à k toutes les valeurs entières comprises entre 0 et n2. Soient k′,k″ deux de ces valeurs supposées inégales. Je dis que les cosinus

seront nécessairement différents l’un de l’autre. En effet, ces cosinus ne pourraient devenir égaux que dans le cas où les arcs qui leur correspondent seraient liés entre eux par une équation de la forme

h désignant un nombre entier. Or on tire de cette équation

Il faudrait donc, puisque m est premier à n, que ±k′±k″ fut divisible par n, ce qu’on ne saurait admettre, attendu que, les nombres k′,k″ étant inégaux, et chacun d’eux ne pouvant surpasser 12n, leur somme ou leur différence est nécessairement inférieure à n. Ainsi, deux valeurs différentes de k comprises entre les limites 0 et 12n fournissent deux valeurs différentes de

On conclut aisément de cette remarque, que les valeurs réelles ou imaginaires de l’expression ((1))mn données par l’équation (6) sont en même nombre que les valeurs réelles ou imaginaires de ((1))1n déterminées par l’équation (3). De plus, comme on a évidemment

il en résulte que toute valeur de ((1))mn est une expression réelle ou imaginaire dont la puissance n équivaut à l’unité, par conséquent une valeur de ((1))1n. Ces observations conduisent à la formule

dans laquelle le signe = indique seulement que l’une des valeurs du premier membre est toujours égale à l’une des valeurs du second.

Problème III. — Trouver les diverses valeurs réelles ou imaginaires de l’expression

Solution. — On aura, d’après la définition des puissances négatives,

Il suit de cette dernière équation que les diverses valeurs de ((1))−mn sont les mêmes que celles de ((1))mn et par conséquent égales à celles de ((1))1n. On a donc

le signe = devant être interprété comme dans l’équation (7).

Corollaire. — Si l’on fait m=1, la formule (9) donnera

Supposons maintenant que l’on cherche les racines et puissances fractionnaires, non plus de l’unité, mais de la quantité −1. Les racines nième de cette quantité, ou, ce qui revient au même, ses puissances du degré 1n, seront les diverses valeurs de l’expression

et de même, les puissances fractionnaires de −1, positives ou négatives, du degré mn ou −mn, seront les diverses valeurs de

En conséquence, pour déterminer ces racines et ces puissances, il suffira de résoudre l’un après l’autre les trois nouveaux problèmes que je vais énoncer.

Probleme IV. — Trouver les diverses valeurs réelles ou imaginaires de l’expression

Solution. — Soit

l’une de ces valeurs, r désignant une quantité positive, et t un arc réel. On aura, d’après la définition même de l’expression ((−1))1n,

ou, ce qui revient au même,

On tirera de cette dernière équation (à l’aide du théorème I, § II),

et, par suite,

k représentant un nombre entier quelconque. Les quantités r et t étant ainsi déterminées, les diverses valeurs de x propres à vérifier l’équation (11) se trouveront évidemment comprises dans la formule

En d’autres termes, les diverses valeurs de ((−1))1n seront données par l’équation

Soit maintenant h le nombre entier le plus rapproché du rapport 2k+12n. La différence entre les deux nombres h,2k+1n sera évidemment une fraction de numérateur impair, inférieure ou tout au plus égale à 12; en sorte qu’on aura

2k′+1 désignant un nombre impair égal ou inférieur à n. On en conclura

Par conséquent toutes les valeurs de ((−1))1n seront comprises dans la formule

si l’on y suppose 2k′+1 renfermé entre les limites 0,n, ou, ce qui revient au même, dans la formule (13), si l’on y suppose 2k+1 renfermé entre les mêmes limites.

Corollaire I. — Lorsque n est pair, les diverses valeurs que 2k+1 peut recevoir, sans sortir des limites 0,n, sont respectivement

Pour chacune de ces valeurs de 2k+1, la formule (13) fournit toujours deux valeurs imaginaires conjuguées de l’expression ((−1))1n. Par suite, cette expression, dans le cas que nous considérons ici, n’admet point de valeurs réelles, mais seulement n valeurs imaginaires conjuguées deux à deux, savoir :

Supposons, par exemple, n=2. On trouvera qu’il existe deux valeurs de l’expression ((−1))12, ou, ce qui revient au même, deux valeurs de x propres à vérifier l’équation

et que ces valeurs, toutes deux imaginaires, sont respectivement

Supposons encore n=4. On verra qu’il existe quatre valeurs de l’expression ((−1))14, ou, en d’autres termes, quatre valeurs de x propres à vérifier l’équation

et que ces quatre valeurs sont comprises dans les deux formules

ou, ce qui revient au même, dans la seule formule

Comme on a d’ailleurs

on trouvera définitivement

Corollaire II. — Lorsque n est impair, les diverses valeurs que 2k+1 peut recevoir sans sortir des limites 0 et n sont respectivement

n−1 valeurs imaginaires conjuguées deux à deux, savoir

Le nombre total de ces valeurs réelles ou imaginaires est égal à n.

Supposons, par exemple, n=3. On trouvera qu’il existe trois valeurs de l’expression ((−1))13, ou, ce qui revient au même, trois valeurs de x propres à vérifier l’équation

et que ces valeurs, dont une est réelle, sont respectivement

Corollaire III. — n désignant un nombre entier quelconque, le nombre des valeurs, soit réelles, soit imaginaires, de l’expression ((−1))1n, ou, ce qui revient au même, le nombre des valeurs de x propres à vérifier l’équation xn=−1, restera toujours égal à n.

Problème V. — Trouver les diverses valeurs réelles ou imaginaires de l’expression

Solution. — Les nombres m et n étant supposés premiers entre eux, on aura, d’après la définition même de l’expression ((-1))^\frac mn,

puis, en remettant pour ((−1))1n sa valeur générale tirée de l’équation (13), on trouvera

Pour déduire de cette dernière formule toutes les valeurs de ((−1))mn, il ne reste qu’à donner successivement à 2k+1 toutes les valeurs entières et impaires comprises entre 0 et n. Soient 2k′+1,2k″+1 deux de ces valeurs supposées inégales. Je dis que les cosinus

seront nécessairement différents l’un de l’autre. En effet, ces cosinus ne pourraient devenir égaux que dans le cas où les arcs qui leur correspondent seraient liés entre eux par une équation de la forme

h désignant un nombre entier. Or on tire de cette équation

Il faudrait donc, puisque m est premier à n, que le nombre entier

On conclut aisément de cette remarque que les valeurs réelles ou imaginaires de l’expression ((−1))mn données par l’équation (16) sont au nombre de n, comme celles de ((1))1n et de ((−1))1n. De plus, comme on a évidemment

il en résulte que toute valeur de ((−1))mn est une expression réelle ou imaginaire dont la puissance nième équivaut à ±1, par conséquent, une valeur de ((1))1n ou de ((−1))1n. Cette remarque conduit à l’équation

toutes les fois que (−1)m=1, c’est-à-dire toutes les fois que m est un nombre pair, et à la suivante

lorsque (−1)m=−1, c’est-à-dire lorsque m est un nombre impair. Ajoutons que l’on peut comprendre les équations (17) et (18) dans une seule formule, en écrivant

Probleme VI. — Trouver les diverses valeurs réelles ou imaginaires de l’expression

Solution. — On aura, d’après la définition des puissances négatives,

puis, en remettant pour ((−1))mn sa valeur générale tirée de l’équation (16), et ayant égard à la formule (9) du paragraphe précédent,

Il suit de cette dernière équation que les diverses valeurs de ((−1))−mn sont les mêmes que celles de ((1))mn; on aura en conséquence

À la place des deux formules qui précèdent, on peut se contenter d’écrire la suivante :

Corollaire. — Si l’on fait m=1, la formule (23) donnera

En terminant ce paragraphe, nous ferons remarquer que les équations (3), (6), (8), (13), (16) et (20), à l’aide desquelles on détermine les valeurs des expressions

tandis que la valeur de ((−1))a déterminée par l’équation (13), (16) ou (20) sera

Dans les deux formules précédentes, on peut prendre pour k un nombre entier quelconque.

Soit

une expression imaginaire quelconque. On pourra toujours trouver (voir le § II) une valeur positive de ρ et une infinité de valeurs réelles de θ propres à vérifier l’équation

Cela posé, concevons que l’on désigne par m et n deux nombres entiers premiers entre eux. Si l’on fait usage des notations adoptées dans le § I, les racines nièmes de l’expression α+β−1, ou, ce qui revient au même, ses puissances du degré 1n, seront les diverses valeurs de

et, de même, les puissances fractionnaires de α+β−1 positives ou négatives, du degré mn ou, −mn, seront les diverses valeurs de

Problème I. — Trouver les diverses valeurs de l’expression

Solution. — Soit

l’une de ces valeurs, r désignant une quantité positive et t un arc réel.

On aura, d’après la définition même de l’expression ((α+β−1))1n,

ou, ce qui revient au même,

On tirera de cette dernière équation, à l’aide du théorème I, § II,

et, par suite,

k représentant un nombre entier quelconque. Les quantités r et t étant ainsi déterminées, les diverses valeurs de x propres à vérifier l’équation (1) seront évidemment comprises dans la formule

ou, ce qui revient au même, dans la suivante :

Corollaire I. — Supposons n=2; on trouvera qu’il existe deux valeurs de l’expression

ou, ce qui revient au même, deux valeurs de x propres à vérifier l’équation

et que ces deux valeurs sont comprises dans la formule

Corollaire II. — Supposons encore n=3; on trouvera qu’il existe trois valeurs de l’expression

ou, ce qui revient au même, trois valeurs de x propres à vérifier l’équation

et que ces deux valeurs sont respectivement

ou, ce qui revient au même, quatre valeurs de x propres à vérifier l’équation

et que ces quatre valeurs sont comprises dans les deux formules

Problème II. — Trouver les diverses valeurs de l’expression

Solution. — Les nombres m et n étant supposés premiers entre eux, on aura, d’après la définition même de l’expression ((α+β−1))mn,

puis, en remettant pour ((α+β−1))1n sa valeur générale tirée de l’équation (4), on trouvera

Corollaire I. — Si dans l’équation (5) on remet pour ((1))mn sa valeur tirée de la formule (6) (§ III), on obtiendra la suivante :

Problème III. — Trouver les diverses valeurs de l’expression

Solution. — On aura, d’après la définition même des puissances négatives,

puis, en remettant pour ((α+β−1))mn sa valeur tirée de l’équation (6), et ayant égard à la formule (17) du § II, on trouvera

ou, en d’autres termes,

Corollaire I. — Si l’on fait m=1, l’équation (7) donnera

Après avoir fixé, comme on vient de le faire, les diverses valeurs des quatre expressions

on reconnaîtra sans peine que les équations (4), (5), (8) et (7), à l’aide desquelles on détermine ces valeurs, peuvent être remplacées par une seule formule. Si l’on représente par a une quantité positive ou négative dont la valeur numérique soit fractionnaire, la formule dont il s’agit sera

En divisant ces deux dernières l’une par l’autre, on en conclura

Par suite, si l’on nomme ζ le plus petit arc, abstraction faite du signe, qui ait pour tangente βα, ou, en d’autres termes, si l’on fait

on trouvera

Cela posé, il deviendra facile d’introduire au lieu de l’arc θ, dans les diverses formules rapportées plus haut, l’arc ζ, dont la valeur est complètement déterminée. On y parviendra, en effet, par les considérations suivantes.

Les arcs θ et ζ, ayant la même tangente, auront aussi, abstraction faite du signe, le même sinus et le même cosinus ; et, comme d’ailleurs l’équation (13) peut se mettre sous la forme

il est clair que, pour y satisfaire, on devra poser en même temps ou

ou bien

Si d’abord on suppose α positif, les équations (10) pourront être remplacées par les équations (14), et l’on déduira de celles-ci une infinité de valeurs de θ, parmi lesquelles on doit remarquer la suivante :

Lorsqu’on fait usage de cette valeur, les formules (1) et (9) deviennent respectivement

Si l’on suppose en second lieu α négatif, les équations (10) pourront être remplacées par les équations (15), desquelles on déduira, entre autres valeurs de θ,

Par suite, on pourra, dans cette hypothèse, aux formules (1) et (9) substituer celles qui suivent :

Si l’on fait en particulier α+β−1=−1, c’est-à-dire α=−1, β=0, on trouvera

et la formule (21) deviendra

Il en résulte qu’on aura généralement dans l’hypothèse admise

En réunissant aux formules (17), (18), (20) et (23) les équations (25) et (26) du § III, on obtiendra définitivement les conclusions suivantes.

Soient α+β−1 une expression imaginaire quelconque, a une quantité positive ou négative dont la valeur numérique soit fractionnaire, et k un nombre entier choisi arbitrairement. Si l’on fait, de plus,

on aura, pour des valeurs positives de α,

et, pour des valeurs négatives de α,

On doit ajouter que, si l’on désigne par n le dénominateur de la fraction la plus simple qui représente la valeur numérique de a, n sera précisément le nombre des valeurs distinctes de chacune des expressions

et que, pour déduire ces mêmes valeurs des formules (25) et (26), il suffira d’y substituer successivement, au lieu de 2k et de 2k+1, tous les nombres entiers qui ne sortent pas des limites 0 et n.

Si la valeur numérique de a devenait irrationnelle, chacune des expressions réduites

aurait un nombre indéfini de valeurs correspondantes aux diverses valeurs entières de k; et, par suite, on ne pourrait plus admettre dans le calcul les notations

à moins de considérer chacune d’elles comme propre à représenter une infinité d’expressions imaginaires distinctes les unes des autres. Pour éviter cet inconvénient, nous n’emploierons jamais les notations dont il s’agit que dans le cas où la valeur numérique de a sera fractionnaire.

Parmi les diverses valeurs de ((1))a, il en est une toujours réelle et positive, savoir, +1, que l’on indique par la notation (1)a ou 1a, en faisant usage de parenthèses simples, ou même les supprimant entièrement. Si l’on substitue cette valeur particulière de ((1))a dans la seconde des équations (25), on obtiendra une valeur correspondante de

que l’analogie nous porte à indiquer, à l’aide de parenthèses simples, par la notation

C’est ce que nous ferons désormais. Par suite, on aura, en supposant α positif, et les quantités ρ,ζ déterminées par les équations (24),

Cette dernière équation ayant lieu toutes les fois que la valeur numérique de a est entière ou fractionnaire, l’analogie nous conduit encore à la considérer comme vraie dans le cas où cette valeur numérique devient irrationnelle. En conséquence, nous conviendrons de désigner par

le produit ρa(cos⁡aζ+−1sin⁡aζ), dans le cas où a sera positif, quelle que soit la valeur réelle attribuée à la quantité a. En d’autres termes, si l’on désigne par ζ un arc compris entre les limites −π2,+π2, on aura, quel que soit a,

Si dans l’équation précédente on fait ρ=1, elle deviendra

Cette dernière formule est entièrement semblable aux équations (10) et (14) du § II, avec cette seule différence qu’elle subsiste uniquement pour des valeurs de comprises entre les limites −π2,+π2, tandis que les équations dont il s’agit s’étendent à des valeurs quelconques de θ.

Lorsque la quantité α devient négative, on ne voit plus, même en supposant fractionnaire la valeur numérique de a, quelle est celle des valeurs de l’expression ((α+β−1))a que l’on pourrait distinguer des autres et désigner par la notation

Mais alors, −α étant une quantité positive, il est facile d’établir, pour des valeurs quelconques de a, la formule

Nous terminerons ce paragraphe en faisant observer que, dans le cas où la valeur numérique de a devient fractionnaire, les formules (27) et (29) réduisent les équations (18) et (23) à celles qui suivent

Nous allons appliquer les principes établis dans les précédents paragraphes à la résolution de trois problèmes sur les sinus et cosinus.

Probleme I. — Transformer sin⁡mz et cos⁡mz (m désignant un nombre entier quelconque) en un polynôme ordonné suivant les puissances ascendantes et entières de sin⁡z, ou du moins en un produit formé par la multiplication d’un semblable polynôme et de cos⁡z.

Solution. — Lorsque dans les équations (12) du § II on remplace les puissances paires de cos⁡z par des puissances entières de 1−sin2z, ces équations deviennent, pour des valeurs paires de m,

et, pour des valeurs impaires de m,

et, pour les valeurs impaires de m,

Les équations (1) et (2) comprennent évidemment la solution de la question proposée. Il ne reste plus qu’à les présenter sous la forme la plus simple. Pour y parvenir, il suffira d’observer que le coefficient de chaque puissance entière de sin⁡z renferme généralement une somme de fractions à laquelle l’équation (5) du Chapitre IV (§ III) permet de substituer une fraction unique. Par suite de cette réduction, les développements de cos⁡mz et de sin⁡mz deviendront, pour des valeurs paires de m,

et, pour des valeurs impaires de m,

Corollaire I. — Si dans l’équation (3) on fait successivement

on obtiendra les suivantes :

Corollaire II. — Si dans l’équation (6) on fait successivement

on en tirera

Problème II. — Transformer sin⁡mz et cos⁡mz (m désignant un nombre entier quelconque) en un polynôme ordonné suivant les puissances ascendantes et entières de cos⁡z, ou du moins en un produit formé par la multiplication d’un semblable polynôme et de sin⁡z.

Solution. — Pour obtenir les formules qui résolvent la question proposée, il suffit de remplacer, dans les équations W(3), W(4), (5) et (6), z par π2−z, et d’observer en outre qu’on a, pour des valeurs paires de m,

et, pour des valeurs impaires de m,

On trouvera de cette manière, si m est un nombre pair,

et, si m est un nombre impair,

Corollaire I. — Si dans la formule (9) on fait successivement

on obtiendra les suivantes :

Corollaire II. — Si dans l’équation (12) on fait successivement

on en conclura

Problème III. — Exprimer les puissances entières de sin⁡z et de cos⁡z en fonction linéaire des sinus et cosinus des arcs z,2z,3z,….

Solution. — On résout facilement ce problème, en ayant égard aux propriétés des deux expressions imaginaires conjuguées

Si l’on désigne la première par u, et la seconde par v, on aura

En élevant les deux membres de chacune des équations précédentes à la puissance entière du degré m, les divisant ensuite par 2 ou par 2−1, puis effectuant les réductions indiquées par les formules

dont les deux dernières subsistent pour des valeurs entières quelconques de n, on trouvera, si m représente un nombre pair,

et, si m représente un nombre impair,

Corollaire I. — Si dans la formule (15) on fait successivement

On arriverait aux mêmes équations, si l’on cherchait à déduire des formules (13) les valeurs successives de

en fonctions linéaires de

Corollaire II. — Si dans la formule (16) on fait successivement

on obtiendra les équations

que l’on pourrait également déduire des formules (7), par l’élimination des quantités

Corollaire III. — Si dans la formule (17) on fait successivement

on en conclura

en fonctions linéaires de

Corollaire IV. — Si dans la formule (18) on fait successivement

on obtiendra les équations

que l’on pourrait également déduire des formules (8) par l’élimination des quantités

‌

## Chapitre VIII

#### CHAPITRE VIII.

##### § I. — Considérations générales sur les variables et les fonctionsimaginaires.

Lorsqu’on suppose variables les deux quantités réelles u,v, ou au moins l’une d’entre elles, l’expression

est ce qu’on appelle une variable imaginaire. Si, de plus, la variable u converge vers la limite U et la variable v vers la limite V,

sera la limite vers laquelle converge l’expression imaginaire

Lorsque les constantes ou variables comprises dans une fonction donnée, après avoir été considérées comme réelles, sont ensuite supposées imaginaires, la notation à l’aide de laquelle on exprimait la fonction dont il s’agit ne peut être conservée dans le calcul qu’en vertu de conventions nouvelles propres à fixer le sens de cette notation dans la dernière hypothèse. Ainsi, par exemple, en vertu des conventions établies dans le Chapitre précédent, les valeurs des notations

se trouvent complètement déterminées dans le cas où la constante a et la variable x deviennent imaginaires. Supposons, pour fixer les idées, que, la constante a restant réelle, la variable x reçoive la valeur imaginaire

α,β exprimant deux quantités réelles qui peuvent être remplacées par le module ρ et l’arc réel θ. On conclura du Chapitre VII (§§ I et II) que les quatre notations

désignent respectivement les quatre expressions imaginaires

ou, en d’autres termes, les suivantes :

En général, on fixera sans difficulté, par le moyen des principes établis dans le Chapitre VII, les valeurs des expressions algébriques dans lesquelles plusieurs variables ou constantes imaginaires seraient liées entre elles par les signes de l’addition, de la soustraction, de la multiplication ou de la division ; et l’on reconnaitra sans peine que ces expressions conservent toutes les propriétés dont elles jouiraient si les variables et constantes qui s’y trouvent comprises étaient réelles. Par exemple, si l’on désigne par

plusieurs variables soit réelles, soit imaginaires, on aura, dans tous les cas possibles,

Considérons maintenant la notation

dans le cas où, la constante a restant réelle, la variable x obtient la valeur imaginaire

Si l’on prend pour a une quantité dont la valeur numérique soit un nombre entier m, cette même notation, savoir

aura, pour des valeurs réelles quelconques de α et de β, une signification précise. Elle représentera l’expression imaginaire

si a=+m, et la suivante

si a=−m [(voir le Chapitre VII, § II, équations (18) et (19)]. Mais, toutes les fois que la constante a recevra une valeur numérique fractionnaire ou irrationnelle, la notation

n’aura plus de valeur précise et déterminée, à moins que la partie réelle α de l’expression imaginaire x ne soit positive. Si dans ce cas particulier on fait

l’arc ζ restera compris entre les limites −π2,+π2; et, en écrivant x au lieu de α+β−1 dans le § IV du Chapitre VII [(équations (17) et (27)], on trouvera

en sorte que la notation xa désignera l’expression imaginaire

Il suit encore des conventions et des principes ci-dessus établis (Chap. VII, §§ III et IV), que, pour une valeur numérique fractionnaire de la constante a, la notation

représente à la fois plusieurs expressions imaginaires, dont les valeurs sont données par les deux formules

lorsque la partie réelle α de l’expression imaginaire x est positive, et par les deux suivantes

lorsque la quantité α devient négative [(voir, à ce sujet, dans le § IV du Chapitre VII, les équations (25) et (26)]. La même notation ne peut plus être employée dans le cas où la valeur numérique de a devient irrationnelle.

Les expressions de la forme

conservent les mêmes propriétés pour des valeurs réelles et pour des valeurs imaginaires de la variable, tant que l’exposant a pour valeur numérique un nombre entier ; mais ces propriétés ne subsistent plus que sous certaines conditions dans le cas contraire. Soient, par exemple,

plusieurs expressions imaginaires, qui se réduiront à des quantités réelles si β,β′,β″ s’évanouissent. Désignons, en outre, par a,b,c,… des quantités réelles quelconques, dont les valeurs numériques soient fractionnaires ou irrationnelles, et par m,m′,m″,… plusieurs nombres entiers. On aura constamment, en vertu des principes établis dans le Chapitre VII,

chacun des nombres m,m′,m″,… devant être affecté du même signe dans les deux membres ;

On trouvera, au contraire, que des trois formules

la première subsiste uniquement toutes les fois que la partie réelle α de l’expression imaginaire x est positive ; la seconde, toutes les fois que, α,α′,α″,… étant positifs, la somme

reste comprise entre les limites −π2,+π2; et la dernière, toutes les fois que, α étant positif, le produit

est compris entre ces mêmes limites.

Les conventions faites dans le Chapitre VII ne suffisent pas encore pour fixer d’une manière précise le sens des notations

dans le cas où la variable x devient imaginaire. Le moyen le plus simple d’y parvenir étant la considération des séries imaginaires, nous renvoyons ce sujet au Chapitre IX.

D’après ce qui a été dit ci-dessus, toute notation algébrique qui renfermerait, avec les variables x,y,z,… supposées réelles, des constantes imaginaires, ne peut être employée dans le calcul que dans le cas où, en vertu des conventions établies, elle aurait pour valeur une certaine expression imaginaire. Une semblable expression, dans laquelle la partie réelle et le coefficient de −1 sont nécessairement des fonctions réelles des variables x,y,z,…, est ce qu’on appelle une fonction imaginaire de ces mêmes variables. Ainsi, par exemple, si l’on désigne par φ(x) et χ(x) deux fonctions réelles de x, une fonction imaginaire de cette variable sera

Quelquefois nous indiquerons une semblable fonction à l’aide d’une seule caractéristique ϖ, et nous écrirons, en conséquence,

sera une fonction imaginaire de ces diverses variables.

La fonction imaginaire

prend le nom de fonction algébrique, ou exponentielle, ou logarithmique, ou circulaire, etc., et, dans le premier cas, le nom de fonction rationnelle ou irrationnelle, entière ou fractionnaire, etc., toutes les fois que les fonctions réelles φ(x,y,z,…),χ(x,y,z,…) jouissent l’une et l’autre des propriétés que suppose le nom dont il s’agit. Ainsi, en particulier, la forme générale d’une fonction imaginaire et linéaire des variables x,y,z,… sera

ou, ce qui revient au même,

a,b,c,d,…, a′,b′,c′,d′,… désignant des constantes réelles.

On doit distinguer encore parmi les fonctions imaginaires, comme parmi les fonctions réelles, celles qu’on nomme explicites, et qui sont immédiatement exprimées au moyen des variables, de celles qu’on nomme implicites, et dont les valeurs déterminées par certaines équations ne peuvent être explicitement connues qu’après la résolution des équations dont il s’agit. Soit

une fonction imaginaire implicite déterminée par une seule équation. On pourra représenter cette fonction par u+v−1, u,v désignant deux quantités réelles ; et, si dans l’équation imaginaire qu’elle doit vérifier, on écrit, au lieu de ϖ(x) ou de ϖ(x,y,z,…),

après avoir développé les deux membres, puis égalé de part et d’autre les parties réelles et les coefficients de −1, on obtiendra deux équations réelles entre les fonctions inconnues u et v. La résolution de ces dernières équations, lorsqu’elle pourra s’effectuer, fera connaître les valeurs explicites de u et de v, et, par suite, la valeur explicite de l’expression imaginaire

Pour qu’une fonction imaginaire d’une seule variable soit complètement déterminée, il est nécessaire et il suffit que de chaque valeur particulière attribuée à la variable on puisse déduire la valeur correspondante de la fonction. Quelquefois, pour chaque valeur de la variable, la fonction donnée en obtient plusieurs différentes les unes des autres. Conformément aux conventions précédemment admises, nous désignerons ordinairement ces valeurs multiples d’une fonction imaginaire par des notations dans lesquelles nous ferons usage de doubles traits ou de doubles parenthèses. Ainsi, par exemple,

ou

indiquera l’une quelconque des racines du degré n de l’expression imaginaire

Une expression imaginaire est appelée infiniment petite, lorsqu’elle converge vers la limite zéro, ce qui suppose que, dans l’expression donnée, la partie réelle et le coefficient de −1 convergent en même temps vers cette limite. Cela posé, représentons par

une expression imaginaire variable, α,β désignant deux quantités réelles auxquelles on peut substituer le module ρ et l’arc réel θ. Pour que cette expression soit infiniment petite, il sera évidemment nécessaire et suffisant que son module

soit lui-même infiniment petit.

Une fonction imaginaire de la variable x supposée réelle est appelée continue entre deux limites données de cette variable lorsque, entre ces limites, un accroissement infiniment petit de la variable produit toujours un accroissement infiniment petit de la fonction elle-même. Il en résulte que la fonction imaginaire

sera continue entre deux limites de x si les fonctions réelles φ(x) et χ(x) restent continues entre ces limites.

On dit qu’une fonction imaginaire de la variable x est, dans le voisinage d’une valeur particulière de x, fonction continue de cette variable toutes les fois qu’elle reste continue entre deux limites même très rapprochées qui renferment la valeur dont il s’agit.

Enfin, lorsqu’une fonction imaginaire de la variable x cesse d’être continue dans le voisinage d’une valeur particulière de cette variable, on dit qu’elle devient alors discontinue, et qu’il y a pour cette valeur particulière solution de continuité.

En partant des notions qu’on vient d’établir relativement à la continuité des fonctions imaginaires, on reconnaitra facilement que les théorèmes I, II et III du Chapitre II (§ II) subsistent dans le cas même où l’on remplace les fonctions réelles

On peut, en conséquence, énoncer les propositions suivantes :

Théorème I. — Si les variables réelles x,y,z,… ont pour limites les quantités fixes et déterminées X,Y,Z, et que la fonction imaginaire

soit continue par rapport à chacune des variables x,y,z,… dans le voisinage du système des valeurs particulières

φ(x,y,z,…)+χ(x,y,z,…)−1 aura pour limite

ou, si l’on fait, pour abréger,

ϖ(x,y,z,…) aura pour limite

Théorème II. — Désignons par x,y,z,… plusieurs fonctions réelles de la variable t, qui soient continues par rapport à cette variable dans le voisinage de la valeur réelle t=T. Soient de plus X,Y,Z,… les valeurs particulières de x,y,z,… correspondantes à t=T, et supposons que, dans le voisinage de ces valeurs particulières, la fonction imaginaire

soit en même temps continue par rapport à x, par rapport à y, par rapport à z, etc.; ϖ(x,y,z,…), considérée comme une fonction imaginaire de t, sera encore continue par rapport à t, dans le voisinage de la valeur particulière t=T.

Si, dans le théorème précédent, on réduit les variables x,y,z,… à une seule, on obtiendra l’énoncé suivant :

Théorème III. — Supposons que dans l’expression

la variable x soit fonction réelle d’une autre variable t. Concevons de plus que la variable x soit fonction continue de t dans le voisinage de la valeur particulière t=T, et ϖ(x) fonction continue de x dans le voisinage de la valeur particulière x=X, correspondante à t=T. L’expression imaginaire ϖ(x), considérée comme une fonction de t, sera encore continue par rapport à cette variable dans le voisinage de la valeur particulière t=T.

En étendant aux fonctions imaginaires les définitions que nous avons données (Chapitre III) des fonctions symétriques, ou alternées, ou homogènes de plusieurs variables x,y,z,…, on reconnait immédiatement que

est une fonction symétrique, ou alternée, ou homogène du degré a par rapport aux variables x,y,z,…, lorsque les fonctions réelles

sont l’une et l’autre symétriques, ou alternées, ou homogènes du degré a par rapport à ces mêmes variables.

En vertu de ce qui a été dit ci-dessus (§ I),

et

sont des fonctions réelles et entières de ces mêmes variables. Par suite, si ϖ(x) représente une fonction imaginaire et entière de la variable x, la valeur de ϖ(x) sera déterminée par une équation de la forme

a0,a1,a2,…, b0,b1,b2,… désignant des constantes réelles. On conclura de cette équation, en réunissant les coefficients des puissances semblables de x,

Pour que la fonction ϖ(x), déterminée par la formule précédente, s’évanouisse avec x, il faut que l’on ait

c’est-à-dire a0=0 et b=0, auquel cas la valeur de ϖ(x) se réduit à

Ainsi, toute fonction imaginaire et entière de la variable x, lorsqu’elle s’évanouit avec cette variable, est le produit du facteur x par une seconde fonction de la même espèce ou, en d’autres termes, est divisible par x. En partant de cette remarque, on étendra facilement les théorèmes I et II du Chapitre IV (§ I) au cas où les fonctions entières qui s’y trouvent mentionnées sont en même temps imaginaires. J’ajoute que ces deux théorèmes subsisteront encore si l’on y remplace les valeurs particulières et réelles attribuées à la variable x, telles que

Pour démontrer cette assertion, il suffit d’établir les deux propositions suivantes :

Théorème I. — Si une fonction imaginaire et entière de la variable x s’évanouit pour une valeur particulière de cette variable, par exemple pour

cette fonction sera divisible algébriquement par

Démonstration. — En effet, soit

la fonction imaginaire dont il s’agit. Si l’on y fait

z désignant une nouvelle variable, on obtiendra évidemment pour résultat de la substitution une fonction imaginaire et entière de z, savoir

et, comme cette fonction de z devra s’évanouir pour z=0, on en conclura que

est divisible par

Corollaire I. — La proposition précédente subsiste dans le cas même où la fonction χ(x) s’évanouit, c’est-à-dire dans le cas où ϖ(x) se réduit à une fonction réelle φ(x).

Corollaire II. — Le théorème précédent subsiste encore lorsqu’on suppose β=0, et par conséquent lorsque la valeur particulière attribuée à la variable x est réelle.

Théorème II. — Si une fonction imaginaire et entière de la variable x s’évanouit pour chacune des valeurs particulières de x comprises dans la suite

n désignant un nombre entier quelconque, cette fonction sera équivalente au produit des facteurs

par une nouvelle fonction imaginaire et entière de la variable x.

Démonstration. — Soit

la fonction proposée. Comme elle doit s’évanouir pour

elle sera, en vertu du théorème I, algébriquement divisible par

et l’on aura, en conséquence,

Q0 désignant une nouvelle fonction imaginaire et entière de la variable x. La fonction ϖ(x) devant s’évanouir encore lorsqu’on suppose

cette supposition réduira nécessairement à zéro le second membre de l’équation (2), et, par conséquent, l’un des deux facteurs qui le composent (voir le Chapitre VII, § II, théorème VII, corollaire II). De plus, comme le premier facteur

ne peut devenir nul pour

tant que les valeurs particulières

sont distinctes l’une de l’autre, il est clair qu’en attribuant à x la seconde de ces deux valeurs, on devra réduire à zéro la fonction entière Q0, et, par suite, que cette fonction entière sera divisible algébriquement par

On aura donc

Q1 désignant une nouvelle fonction imaginaire et entière de la variable x; en sorte que l’équation (2) pourra se mettre sous la forme

En raisonnant comme on vient de le faire, on trouvera : 1o que, la fonction ϖ(x) devant s’évanouir en vertu de la supposition

cette supposition réduit nécessairement à zéro le second membre de l’équation (3), et, par conséquent, l’un de ses trois facteurs ; 2o que le facteur réduit à zéro ne peut être que la fonction entière Q1, tant que les trois valeurs particulières de x, désignées par

sont distinctes l’une de l’autre ; 3o que la fonction entière Q1, devant s’évanouir pour

On aura, par conséquent,

et, par suite,

Q2 désignant encore une fonction imaginaire et entière de la variable x. En continuant de la même manière, on finira par reconnaître que, dans le cas où la fonction entière ϖ(x) s’évanouit pour n valeurs différentes de x, respectivement désignées par

on a nécessairement

Q désignant une nouvelle fonction entière de la variable x.

Il est à peu près inutile d’observer que le théorème précédent subsiste lorsqu’on suppose

ou bien

c’est-à-dire lorsque la fonction ϖ(x) ou les valeurs particulières attribuées à la variable x deviennent réelles.

À l’aide des principes établis dans ce paragraphe, on démontrera sans difficulté que, dans le Chapitre IV (§ I), les théorèmes III et IV, avec la formule (1), peuvent être étendus au cas où les fonctions et les variables deviennent imaginaires, ainsi que les valeurs particulières attribuées aux unes et aux autres. On prouvera de même que les propositions I, II et III, avec les formules (1) et (2), dans le § II du Chapitre IV, et les formules (2), (3), (4), (5), (6) dans le § III du même Chapitre, subsistent quelles que soient les valeurs réelles ou imaginaires des variables, des fonctions et des constantes. Ainsi, par exemple, on reconnaitra, en particulier, que l’équation (6) du § III, savoir

a lieu pour des valeurs imaginaires quelconques des variables x et y.

Soit

une fonction imaginaire continue de la variable x, φ(x) et χ(x) désignant deux fonctions continues, mais réelles. La fonction imaginaire ϖ(x) sera complètement déterminée, si elle est assujettie à vérifier, pour toutes les valeurs réelles possibles des variables x et y, l’une des équations

ou bien, pour toutes les valeurs réelles et positives des mêmes variables, l’une des équations suivantes :

Nous allons résoudre successivement ces quatre équations, ce qui nous fournira quatre problèmes analogues à ceux que nous avons déjà traités dans le § I du Chapitre V.

Problème I. — Déterminer la fonction imaginaire ϖ(x) de manière qu’elle reste continue entre deux limites réelles quelconques de la variable x, et que l’on ait, pour toutes les valeurs réelles des variables x et y,

Solution. — Si, à l’aide de la formule

on remplace dans l’équation (1) la fonction imaginaire par les fonctions réelles φ et χ, cette équation deviendra

puis l’on en conclura, en égalant de part et d’autre les parties réelles et les coefficients de −1,

On tirera de ces dernières formules (voir le Chapitre V, § I, problème I)

et, par suite,

ou, ce qui revient au même,

Il suit de l’équation (5) que toute valeur de ϖ(x) propre à résoudre la question proposée est nécessairement de la forme

a,b désignant deux quantités constantes. Il est d’ailleurs facile de s’assurer qu’une semblable valeur de ϖ(x) vérifie l’équation (1), quelles que soient les deux quantités a et b. Ces quantités sont donc deux constantes arbitraires.

On peut remarquer que, pour obtenir la valeur précédente de ϖ(x), il suffit de remplacer, dans la valeur de φ(x) que fournit l’équation (7) du Chapitre V (§ I), la constante arbitraire et réelle a par la constante arbitraire, mais imaginaire,

Problème II. — Déterminer la fonction imaginaire ϖ(x) de manière qu’elle reste continue entre deux limites réelles quelconques de la variable x, et que l’on ait, pour toutes les valeurs réelles des variables x et y,

Solution. — Si dans l’équation (2) on fait x=0, on en tirera

ou, ce qui revient au même, à cause de la formule

et, par suite,

La fonction φ(x) se réduira donc à l’unité pour la valeur particulière 0 attribuée à la variable x; et, puisqu’on la suppose continue entre des limites quelconques, il est clair qu’elle sera, dans le voisinage de cette valeur particulière, très peu différente de l’unité, par conséquent positive. On pourra donc, en désignant par α un nombre très petit, choisir ce nombre de manière que la fonction φ(x) reste constamment positive entre les limites

Cette condition étant remplie, comme la quantité φ(α) sera elle-même positive, si l’on fait

on en conclura

Concevons maintenant que dans l’équation (2) on remplace successivement y par y+z, puis z par z+u,…, on en déduira

quel que soit le nombre des variables x,y,z,…; si, de plus, on désigne par m ce même nombre, et que l’on fasse

l’équation que l’on vient de trouver donnera

J’ajoute que la formule

subsistera encore si l’on y remplace le nombre entier m par une fraction ou même par un nombre quelconque μ. C’est ce que l’on prouvera facilement ainsi qu’il suit.

Si dans l’équation (2) on fait

on en tirera

puis, en extrayant les racines carrées des deux membres, de manière que les parties réelles soient positives, et observant que les deux fonctions φ(x),cos⁡x restent positives, la première entre les limites x=0, x=α, la seconde entre les limites x=0, x=ζ, on trouvera

De même, si dans l’équation (2) on fait

puis, en extrayant les racines carrées des deux membres, de manière à obtenir des parties réelles positives,

Par des raisonnements semblables, on établira successivement les formules

et, en général, n désignant un nombre entier quelconque,

Si l’on opère sur la valeur précédente de ϖ(12nα) pour en déduire celle de ϖ(m2nα), comme on a opéré sur la valeur de ϖ(α) pour en déduire celle de ϖ(mα), on trouvera

ou, ce qui revient au même,

et, par suite,

desquelles on conclura

De plus, si dans l’équation (2) on pose

on en tirera

La formule (8) subsistera donc lorsqu’on y remplacera μ par −μ. En d’autres termes, on aura, pour des valeurs réelles quelconques positives ou négatives de la variable x,

Si dans cette dernière formule on écrit xα au lieu de x, elle deviendra

et si l’on fait ensuite, pour abréger,

on trouvera

Ainsi toute valeur de ϖ(x), propre à résoudre la question proposée, sera nécessairement de la forme

A,b désignant deux constantes réelles, dont la première ne pourra être que positive. Il est d’ailleurs facile de s’assurer qu’une semblable valeur de ϖ(x) vérifie l’équation (2), quelles que soient la valeur du nombre A et celle de la quantité b. Ce nombre et cette quantité sont donc des constantes arbitraires.

Corollaire. — Dans le cas particulier où la fonction φ(x) doit rester positive entre les limites x=0, x=1, on peut, au lieu de supposer très petit, prendre α=1; et l’on conclut alors immédiatement des équations (9) et (10)

Problème III. — Déterminer la fonction imaginaire ϖ(x) de manière qu’elle reste continue entre deux limites positives quelconques de la variable x, et que l’on ait, pour toutes les valeurs positives des variables x et y,

Solution. — Si, à l’aide de la formule

on remplace dans l’équation (3) la fonction imaginaire ϖ par les fonctions réelles φ et χ, puis, que l’on égale de part et d’autre les parties réelles et les coefficients de −1, on trouvera

Si, de plus, on désigne par A un nombre quelconque et par L la caractéristique des logarithmes dans le système dont la base est A, on tirera des équations précédentes (voir le Chapitre V, § I, problème III)

et l’on en conclura

Il suit de la formule (14) que toute valeur ϖ(x) propre à résoudre la question proposée est nécessairement de la forme

a,b désignant deux quantités constantes. Il est d’ailleurs facile de s’assurer qu’une semblable valeur de ϖ(x) vérifie l’équation (3), quelles que soient les quantités a et b. Ces quantités sont donc deux constantes arbitraires.

On peut remarquer que, pour obtenir la valeur précédente de ϖ(x), il suffit de remplacer, dans la valeur de φ(x) que fournit l’équation (12) du Chapitre V (§ I), la constante arbitraire et réelle a par la constante arbitraire, mais imaginaire,

Nota. — On pourrait arriver très simplement à l’équation (15) de la manière suivante.

En vertu des formules identiques

l’équation (3) devient

Comme, dans cette dernière, les quantités variables L⁡x,L⁡y, admettent des valeurs réelles quelconques positives ou négatives, il en résulte qu’on aura, pour toutes les valeurs réelles possibles des variables x et y,

On en conclura [voir le problème I, équation (6)]

et, par suite,

Problème IV. — Déterminer la fonction imaginaire ϖ(x) de manière qu’elle reste continue entre deux limites positives quelconques de la variable x, et que l’on ait, pour toutes les valeurs positives des variables x et y,

Solution. — Il serait facile d’appliquer à la solution de ce problème une méthode semblable à celle que nous avons employée pour résoudre le second ; mais on arrivera plus promptement à la solution cherchée, si l’on observe que, en désignant par L la caractéristique des logarithmes dans le système dont la base est A, on peut mettre l’équation (4) sous la forme

Comme, dans cette dernière équation, les quantités variables L⁡x,L⁡y, admettent des valeurs réelles quelconques positives ou négatives, il en résulte qu’on aura, pour toutes les valeurs réelles possibles des variables x et y,

On en conclura, en représentant par α un nombre très petit et en remplaçant dans l’équation (10) du second problème ϖ(x) par ϖ(Ax),

On trouvera par suite

ou, ce qui revient au même,

Il est essentiel d’observer que la fonction imaginaire ϖ(Ax), et par conséquent sa partie réelle φ(Ax), se réduisent à l’unité pour x=0, ou, en d’autres termes, que la fonction imaginaire ϖ(x) et sa partie réelle φ(x) se réduisent à l’unité pour x=1. C’est ce que l’on peut démontrer directement, en prenant dans l’équation (4),

Quant au nombre α, il doit seulement être assez petit pour que la partie réelle de la fonction imaginaire ϖ(Ax) reste constamment positive entre les limites x=0, x=α. Cette condition étant remplie, la partie réelle de l’expression imaginaire

sera elle-même positive ; et par suite, si l’on fait

on aura

Cela posé, l’équation (17) deviendra

En vertu de cette dernière équation, toute valeur de ϖ(x) propre à résoudre la question proposée sera nécessairement de la forme

a,b désignant deux quantités constantes. Il est aisé, de plus, de s’assurer que ces deux quantités constantes doivent demeurer entièrement arbitraires.

‌

## Chapitre IX

#### CHAPITRE IX.

##### § I. — Considérations générales sur les séries imaginaires.

Soient respectivement

deux séries réelles. La suite des expressions imaginaires

formera ce qu’on appelle une série imaginaire. Soit, de plus,

la somme des n premiers termes de cette série. Selon que, pour des valeurs croissantes de n, sn convergera ou non vers une limite fixe, on dira que la série (3) est convergente et qu’elle a pour somme cette limite, ou bien qu’elle est divergente et n’a pas de somme. Le premier cas aura évidemment lieu si les deux sommes

convergent elles-mêmes, pour des valeurs croissantes de n, vers des limites fixes, et le second, dans la supposition contraire. En d’autres termes, la série (3) sera toujours convergente en même temps que les séries réelles (1) et (2). Si ces dernières, ou l’une d’elles seulement, deviennent divergentes, la série (3) le sera également.

Dans tous les cas possibles, le terme de la série (3) qui correspond à l’indice n, savoir

est ce qu’on nomme son terme général.

L’une des séries imaginaires les plus simples est celle qu’on obtient en attribuant à la variable x, dans la progression géométrique

une valeur imaginaire. Concevons, pour fixer les idées, que l’on fasse

z désignant une nouvelle variable supposée réelle, et θ un arc réel. La progression géométrique dont il s’agit deviendra

Pour obtenir l’équation qui détermine la somme des n premiers termes de la série précédente, il suffit de remplacer x par z(cos⁡θ+−1sin⁡θ) dans la formule

On trouve de cette manière

et, comme, pour des valeurs croissantes de n, le module de l’expression imaginaire

savoir

converge vers la limite zéro ou croît au delà de toute limite, suivant qu’on suppose la valeur numérique de z inférieure ou supérieure à l’unité, on doit conclure de l’équation (6) que la série (5) est, dans la première hypothèse, une série convergente qui a pour somme

et, dans la seconde hypothèse, une série divergente qui n’a plus de somme.

La somme d’une série imaginaire convergente s’indique, comme si la série était réelle, par la somme de ses premiers termes, suivie de points….

Cela posé, si l’on appelle s la somme de la série (3) supposée convergente, et que, dans la formule (4), on fasse croître n indéfiniment, on trouvera, en passant aux limites,

De même, lorsqu’on supposera la valeur numérique de z inférieure à l’unité, on tirera de l’équation (6), en faisant croître n au delà de toute limite assignable,

En vertu de la formule (7), le premier membre de l’équation (8) peut être présenté sous la forme suivante :

On aura donc, pour des valeurs numériques de z inférieures à l’unité,

On en conclura

Ainsi la substitution d’une valeur imaginaire de x dans la progression géométrique

suffit pour conduire à la sommation des deux séries

toutes les fois que la variable z reste comprise entre les limites

c’est-à-dire toutes les fois que ces deux séries sont convergentes.

Les premiers membres des équations (10) étant (en vertu du théorème I, Chapitre VI, § I) fonctions continues de la variable z, dans le voisinage de toute valeur particulière comprise entre les limites

le premier membre de l’équation (9) sera lui-même, dans le voisinage d’une semblable valeur, fonction continue de z. Or, ce premier membre n’est autre chose que la somme de la série (5), dont les différents termes restent fonctions continues de entre des limites quelconques. En généralisant la remarque qu’on vient de faire, on obtient la proposition suivante :

Théorème I. — Lorsque les différents termes de la série (3) sont des fonctions d’une même variable z, continues par rapport à cette variable dans le voisinage d’une valeur particulière pour laquelle cette série est convergente, la somme s de la série est aussi, dans le voisinage de cette valeur particulière, fonction continue de z.

Démonstration. — En effet, dans le voisinage de la valeur particulière attribuée à la variable 5, la série (3) ne peut être convergente et avoir pour ses différents termes des fonctions continues de z, qu’autant que les séries réelles (1) et (2) jouissent l’une et l’autre des mêmes propriétés : or, dans cette hypothèse, chacune des sommes

étant (en vertu du théorème I, Chapitre VI, § I) fonction continue de la variable z, il en résulte que la somme de la série (3), savoir

sera aussi fonction continue de cette variable.

Supposons maintenant que l’on désigne par

les modules des différents termes de la série (3), et par

les expressions réduites correspondantes, en sorte qu’on ait généralement

et l’on pourra ordinairement décider si cette série est convergente ou divergente, à l’aide du théorème que je vais énoncer.

Théorème II. — Cherchez la limite ou les limites vers lesquelles converge, tandis que n croît indéfiniment, l’expression (ρn)1n. Suivant que la plus grande de ces limites sera inférieure ou supérieure à l’unité, la série (3) sera convergente ou divergente.

Démonstration. — Considérons d’abord le cas où les plus grandes valeurs de l’expression (ρn)1n convergent, tandis que n croit indéfiniment, vers une limite inférieure à l’unité. Dans ce cas, la série

étant convergente (Chapitre VI, § II, théorème I), les séries

le seront également (Chapitre VI, § III, théorème IV), et la convergence de ces dernières entraînera celle de la série (12), qui n’est que la série (3) présentée sous une autre forme.

Supposons en second lieu que, pour des valeurs croissantes de n, les plus grandes valeurs de (ρn)1n convergent vers une limite supérieure à l’unité. Dans cette hypothèse, on prouvera, par un raisonnement semblable à celui que nous avons employé dans le Chapitre VI (§ II, théorème I), que les plus grandes valeurs du module

Scolie I. — Le théorème qu’on vient d’établir ne laisse d’incertitude sur la convergence ou la divergence d’une série imaginaire que dans le cas particulier où la limite des plus grandes valeurs de (ρn)1n devient égale à l’unité. Dans ce cas particulier, il n’est pas toujours facile de décider la question. Toutefois on peut affirmer que, si la série (13) est convergente, les séries (14), et par suite la série (12), le seront pareillement. La réciproque n’est pas vraie, et il pourrait arriver que, la série (12) restant convergente, la série (13) fût divergente. Ainsi, par exemple, si l’on suppose

on obtiendra, à la place des séries (12) et (13), les deux suivantes

dont la seconde est divergente, tandis que la première reste convergente et a pour somme

l désignant la caractéristique des logarithmes népériens.

Scolie II. — Lorsque, pour des valeurs croissantes de n, le rapport

s’approche indéfiniment d’une limite fixe, cette limite est également celle vers laquelle convergent les plus grandes valeurs de l’expression (ρn)1n.

Le théorème V du § III (Chapitre VI) est évidemment applicable aux séries imaginaires aussi bien qu’aux séries réelles. Quant au théorème VI du même paragraphe, on doit, lorsqu’il est question des séries imaginaires, le remplacer par le suivant :

Théorème III. — Soient

deux séries convergentes, mais imaginaires, qui aient respectivement pour sommes s et s′. Si chacune de ces séries reste convergente lorsqu’on réduu ses différents termes à leurs modules respectifs,

sera une nouvelle série convergente imaginaire, qui aura pour somme ss′.

Démonstration. — Désignons respectivement par sn,s'n les sommes des n premiers termes des deux séries (15), et par s′'n la somme des n premiers termes de la série (16). On trouvera

Désignons encore par ρn et ρ'n les modules des expressions imaginaires un et vn, en sorte que ces expressions soient déterminées par des équations de la forme

Les séries réelles

converge, pour des valeurs croissantes de n, vers la limite zéro. Il en sera de même a fortiori des deux sommes

et

dont la première représente évidemment la partie réelle de l’expression imaginaire

tandis que la seconde représente le coefficient de −1 dans cette expression. Par suite, sns'n−s′'n convergera aussi, pour des valeurs croissantes de n, vers la limite zéro ; et, comme sns'n s’approche indéfiniment de la limite ss′, il faudra de toute nécessité que l’expression s′'n, c’est-à-dire la somme des n premiers termes de la série (16), s’approche elle-même indéfiniment de cette dernière limite. Il en résulte 1o que la série (16) est convergente ; 2o que cette série convergente a pour somme ss′.

Soit x une variable imaginaire. Toute série imaginaire ordonnée suivant les puissances ascendantes et entières de la variable x sera de la forme

a0,a1,a2,…,an,…, b0,b1,b2,…,bn,…, dots désignant deux suites de quantités constantes. Dans le cas où les constantes de la seconde suite s’évanouissent, la série précédente se réduit à

Nous considérerons en particulier dans ce paragraphe les séries de cette dernière espèce. Si, pour plus de commodité, on pose

z désignant une variable réelle et θ un arc réel, la série (1) deviendra

Soit maintenant, comme dans le Chapitre VI (§ IV), A la plus grande des limites vers lesquelles converge, tandis que n croit indéfiniment, la racine nième de la valeur numérique de an. La plus grande des limites vers lesquelles convergera dans la même hypothèse la racine nième du module de l’expression imaginaire

sera équivalente à la valeur numérique du produit

et en conséquence (voir ci-dessus le § I, théorème II) la série (3) sera convergente ou divergente suivant que le produit Az aura une valeur numérique inférieure ou supérieure à l’unité. On déduit immédiatement de cette remarque la proposition suivante :

Théorème I. — La série (3) est convergente pour toutes les valeurs de z comprises entre les limites

et divergente pour toutes les valeurs de z situées hors des mêmes limites. En d’autres termes, la série (1) est convergente ou divergente suivant que le module de l’expression imaginaire x est inférieur ou supérieur à 1A.

Scolie. — Lorsque la valeur numérique du rapport an+1an converge, pour des valeurs croissantes de n, vers une limite fixe, cette limite est précisément la valeur de la quantité positive désignée par A.

Corollaire I. — En comparant le théorème précédent au théorème du Chapitre VI (§ IV), on reconnaîtra que, si la série (1) est convergente pour une certaine valeur réelle de la variable, elle demeurera convergente pour toute valeur imaginaire dont cette valeur réelle serait, au signe près, le module. Par suite, si la série (1) est convergente pour toutes les valeurs réelles de la variable x, elle restera convergente, quelle que soit la valeur imaginaire que l’on attribue à cette variable.

Corollaire II. — Pour appliquer le théorème I et le précédent corollaire, considérons les quatre séries

et la troisième pour des valeurs réelles quelconques de la variable x. Mais si, au lieu d’attribuer à x une valeur réelle, on suppose

à la place de ces quatre séries, on obtiendra les suivantes

dont les deux premières et la dernière resteront convergentes pour toutes les valeurs de z comprises entre les limites

tandis que l’avant-dernière sera toujours convergente, quelle que soit la valeur réelle de z.

Après avoir fixé les limites entre lesquelles il faut renfermer z pour rendre la série (3) convergente, nous ferons remarquer que, en vertu des principes établis dans le paragraphe précédent, les théorèmes III, IV et V du Chapitre VI (§ IV), avec leurs corollaires, peuvent être étendus au cas où la variable x devient imaginaire. On devra seulement admettre, dans l’énoncé du théorème IV, que chacune des séries

reste convergente lorsqu’on réduit ses différents termes non plus à leurs valeurs numériques, mais à leurs modules respectifs. Cela posé, si l’on désigne par ϖ(μ) ce que devient le second membre de l’équation (15) (Chapitre VI, § IV), lorsqu’on attribue à x la valeur imaginaire

ou, en d’autres termes, si l’on fait

on trouvera, au lieu de la formule (16) (Chapitre VI, § IV), la suivante :

Il est essentiel de remarquer que cette dernière formule subsistera uniquement pour les valeurs de z comprises entre les limites z=−1, z=+1, et qu’entre ces limites la fonction imaginaire ϖ(μ), c’est-à-dire la somme de la série (9), sera en même temps continue par rapport à z et par rapport à μ (voir ci-dessus le § I, théorème I).

Concevons à présent qu’au lieu de la série (9) on considère généralement la série (3), et que dans cette dernière on fasse varier la valeur de z par degrés insensibles. Tant que la série (3) sera convergente, c’est-à-dire tant que la valeur de z restera comprise entre les limites

la somme de la série sera une fonction imaginaire continue de la variable z. Soit ϖ(z) cette fonction continue. L’équation

subsistera pour toutes les valeurs de z renfermées entre les limites −1A,+1A, ce que nous indiquerons en écrivant ces limites à côté de la série, comme on le voit ici :

On doit observer que l’équation précédente équivaut toujours à deux équations réelles. En effet, si l’on pose

φ(z) et χ(z) désignant deux fonctions réelles, on tirera de l’équation (14)

Lorsque la série (3) est donnée, on peut quelquefois en déduire la valeur de la fonction ϖ(x) sous forme finie, et c’est là ce qu’on appelle sommer la série. Nous avons déjà, dans le § I, résolu cette question pour la série (8). Nous allons maintenant chercher à la résoudre pour les séries (9), (10), (11); et, en conséquence, nous traiterons l’un après l’autre les trois problèmes qui suivent.

Probleme I. — Trouver la somme de la série

dans le cas où l’on attribue à la variable z une valeur comprise entre les limites

Solution. — Soit ϖ(μ) la somme cherchée. En désignant par μ′ une quantité réelle différente de μ, on trouvera

L’équation précédente, étant semblable à l’équation (2) du Chapitre VIII (§ V), se résoudra de la même manière ; et l’on en conclura

le module r et l’angle t étant deux quantités constantes par rapport à μ, mais qui dépendent nécessairement de z et de θ. On aura donc, entre les limites z=−1, z=+1,

Pour déterminer les valeurs inconnues de r et de t, on fera, dans l’équation (17), μ=1, et l’on en tirera

ou, ce qui revient au même,

On trouvera par suite

puis, en observant que cos⁡t=1+zcos⁡θr reste positif pour toute valeur numérique de z inférieure à l’unité, et désignant par k un nombre entier quelconque,

Cela posé, si l’on fait, pour abréger,

la valeur de t étant déterminée par la formule

dans laquelle le nombre entier k ne peut dépendre que des quantités z et θ.

Remarquons à présent que le premier membre de l’équation (19) est, entre les limites z=−1, z=+1, une fonction continue de z, qui varie avec z par degrés insensibles, quelle que soit la valeur de μ. Le second membre de l’équation devra donc jouir de la même propriété, ou, en d’autres termes, les quantités

et, par conséquent, les suivantes

devront varier avec z par degrés insensibles, pour toutes les valeurs possibles de μ. Or cette condition ne peut être remplie que dans le cas où t lui-même varie avec z par degrés insensibles. En effet, si un accroissement infiniment petit de z produisait un accroissement fini de t, de manière à changer t en t+a, a désignant une quantité finie, les cosinus et sinus des deux arcs

ne pourraient demeurer sensiblement égaux, qu’autant que la valeur numérique du produit μa serait à très peu près un multiple de la circonférence, ce qui ne peut être vrai que pour des valeurs particulières du coefficient μ, et non pas généralement pour des valeurs finies quelconques de ce coefficient. On doit donc conclure que l’arc t=s±2kπ est fonction continue de z; et, comme des deux quantités s,k, la première, déterminée par l’équation (18), varie avec z d’une manière continue entre les limites z=−1, z=+1, tandis que la seconde, assujettie à rester toujours entière, n’admet que des variations finies d’une ou de plusieurs unités, il est clair que, pour satisfaire à la condition énoncée, la quantité s devra varier toute seule, et la quantité k demeurer constante. Cette dernière quantité sera donc indépendante de z, et, pour en connaître la valeur dans tous les cas possibles, il suffira de la chercher en supposant z=0. Comme on a, dans cette hypothèse, s=0, t=±2kπ, on tirera de l’équation (19)

quelle que soit la valeur de μ, et par suite

Cela posé, la formule (20) donnera généralement

et l’équation (19) se trouvera réduite à

De plus, si l’on a égard à la formule (27) du Chapitre VII (§ IV), on reconnaîtra facilement que le second membre de l’équation (21) peut être représenté par la notation

On aura donc, en supposant toujours la valeur de z comprise entre les limites −1 et +1,

En d’autres termes, l’équation (20) du Chapitre VI (§ IV), savoir

subsistera, non seulement si l’on attribue à la variable x des valeurs réelles comprises entre les limites −1,+1, mais encore si l’on fait

la valeur numérique de z étant inférieure à l’unité.

Corollaire I. — La formule (21), comme toutes les équations imaginaires, équivaut à deux équations réelles, qu’on obtient en égalant de part et d’autre les parties réelles et les coefficients de −1. On trouvera de cette manière

la valeur de s étant toujours déterminée par l’équation (18).

Corollaire II. — Si dans les formules (22) et (23) on pose μ=−1, et que l’on y remplace z par −z, on obtiendra les équations (8) et (10) du § I.

Corollaire III. — Si l’on pose θ=π2 ou, ce qui revient au même,

et restera comprise entre les limites −π4,+π4 pour toute valeur numérique de z inférieure à l’unité. Dans la même hypothèse, on aura évidemment

et l’on tirera des équations (23), mais seulement pour les valeurs de s comprises entre les limites dont il s’agit,

Par conséquent, si dans les formules (12) du Chapitre VII (§ II) on remplace le nombre entier m par une quantité quelconque μ, ces formules, qui avaient lieu pour toutes les valeurs réelles possibles de l’arc z, ne seront plus vraies généralement que pour des valeurs numériques de cet arc inférieures à π4.

Problème II. — Trouver la somme de la série

quelle que soit la valeur numérique de z.

Solution. — Si dans les équations (18) et (21) on remplace z par αz et μ par 1α, α désignant une quantité infiniment petite, on trouvera, pour toutes les valeurs de αz comprises entre les limites −1,+1, ou, ce qui revient au même, pour toutes les valeurs de z comprises entre les limites −1α,+1α,

l’arc s étant déterminé par la formule

Si maintenant on fait décroitre indéfiniment dans l’équation (25) la valeur numérique de α, on trouvera, en passant aux limites,

Il reste à chercher la limite du produit

et, par conséquent, celle de chacune des quantités

Or, en premier lieu, si l’on fait

et, par suite,

De plus, la valeur de s donnée par l’équation (26) étant infiniment petite, le rapport

aura pour limite l’unité ; et, comme on tire de l’équation (26)

on trouvera, en passant aux limites,

Cela posé, il est clair que le second membre de l’équation (25) aura pour limite l’expression imaginaire

en sorte que la formule (27) deviendra

la valeur de la variable réelle z étant complètement arbitraire, puisqu’elle peut être choisie à volonté entre les valeurs extrêmes z=−∞, z=+∞.

Corollaire I. — Si, en comparant les deux membres de l’équation (28), on égale de part et d’autre : 1o les parties réelles ; 2o les coefficients de −1 on obtiendra les deux équations réelles

Corollaire II. - Si l’on suppose θ=π2 o ou, ce qui revient au même,

les équations (29) deviendront

Ces dernières subsistant, aussi bien que les équations (29), pour des valeurs réelles quelconques de z, il en résulte que les fonctions sin⁡z et cos⁡z sont toujours développables en séries ordonnées suivant les puissances ascendantes de la variable qu’elles renferment. Comme cette proposition mérite d’être remarquée, je vais la démontrer ici directement.

La série

étant convergente pour toutes les valeurs réelles possibles de la variable x, restera convergente (en vertu du théorème I, corollaire I) pour des valeurs imaginaires quelconques de cette même variable. Si l’on multiplie la somme de cette série par la somme de la série semblable y

en ayant égard à la fois au théorème III du § I et à la formule (6) du Chapitre VIII (§ IV), on trouvera, pour toutes les valeurs possibles réelles ou imaginaires attribuées à x et à y,

Lorsque, dans l’équation qui précède, on remplace x par x−1 et y par y−1, on obtient la suivante

dans laquelle on pourra, si l’on veut, supposer réelles les variables x et y. Faisons, dans cette hypothèse,

L’équation (32) deviendra

et l’on en conclura [voir le Chapitre VIII, § V, équation (12)]

ou, ce qui revient au même,

Pour déterminer les constantes inconnues A et b, il suffira d’observer :

1o que les formules (34) doivent subsister lorsqu’on y change x en −x, et que, pour remplir cette condition, il faut nécessairement supposer

par conséquent

2o que, si, après avoir divisé par x les deux membres de la seconde des formules (34), on fait converger la variable x vers la limite zéro, le premier membre convergera vers la limite 1, et le second membre, savoir

vers la limite b; d’où résulte l’équation

Cela posé, les formules (33) et (34) deviendront respectivement

Il est essentiel d’observer que l’équation (35), lorsqu’on y suppose x=zsin⁡θ, fournit le développement de

suivant les puissances ascendantes de z. Si l’on multiplie ce développement par celui de

en ayant égard à la formule (31), qui subsiste pour toutes les valeurs réelles et imaginaires des variables qu’elle renferme, on obtiendra précisément l’équation (28).

Problème III. — Trouver la somme de la série

dans le cas où l’on attribue à la variable z une valeur comprise entre les limites

Solution. — Si l’on prend à l’ordinaire la lettre l pour la caractéristique des logarithmes népériens, on aura

et par suite l’équation (21) pourra être mise sous la forme

Enfin, si, après avoir retranché l’unité de chaque membre, puis divisé les deux membres par μ, on fait converger la quantité μ vers la limite zéro, on obtiendra l’équation

Corollaire I. — Si l’on égale, dans les deux membres de l’équation (37) : 1o les parties réelles ; 2o les coefficients de −1, et que l’on remette pour s sa valeur déterminée par la formule (18), on obtiendra les deux équations réelles

Corollaire II. — Si l’on suppose \theta=\frac\pi2 ou, ce qui revient au même,

la seconde des équations (38) deviendra

La série qui forme le premier membre de cette dernière équation étant convergente, non seulement pour toute valeur numérique de z inférieure à l’unité, mais aussi lorsqu’on suppose z=1 (voir le Chapitre VI, § III, théorème III), il en résulte que l’équation subsistera dans cette dernière hypothèse ; et, comme on a d’ailleurs

on en conclura

La formule (40) peut servir à calculer par approximation la valeur de π, c’est-à-dire le rapport de la circonférence au diamètre.

Considérons les six notations

Si l’on attribue à la variable x une valeur réelle, ces six notations représenteront, comme l’on sait, autant de fonctions réelles de x, qui, prises deux à deux, seront inverses l’une de l’autre, c’est-à-dire données par des opérations inverses, pourvu toutefois que, A désignant un nombre, L exprime la caractéristique des logarithmes dans le système dont la base est A. Il reste à fixer le sens de ces mêmes notations, dans le cas où la variable x devient imaginaire. C’est ce que nous ferons ici, en commençant par les trois premières.

On a prouvé que, dans le cas où la variable x est supposée réelle, les trois fonctions représentées par

sont toujours développables en séries convergentes ordonnées suivant les puissances ascendantes et entières de cette variable. On aura, en effet, dans cette hypothèse,

la caractéristique l désignant un logarithme népérien. De plus, comme (en vertu du théorème I, corollaire I, § II) les séries qu’on vient de rappeler restent convergentes pour toutes les valeurs réelles ou imaginaires de la variable x, on est convenu d’étendre les équations (1) à tous les cas possibles, et de les considérer comme pouvant servir à fixer, lors même que la variable devient imaginaire, le sens des trois notations

Observons maintenant que, si dans la première des équations (1) on fait

e désignant la base des logarithmes népériens, on en tirera

On aura par suite

la variable x pouvant toujours être ou réelle, ou imaginaire. De plus, l’équation (31) (§ II) donnera, quels que soient x et y,

Cela posé, il deviendra facile d’obtenir sous forme finie les valeurs de Ax,sin⁡x et cos⁡x correspondantes à des valeurs imaginaires de la variable x. En effet, si l’on suppose

α,β représentant des quantités réelles, on conclura des deux premières équations (4) jointes à l’équation (5)

et des deux dernières équations (4)

puis, en remettant pour x sa valeur α+β−1, et développant les seconds membres,

Ainsi, dans l’hypothèse admise, les trois notations

désignent respectivement les trois expressions imaginaires

Dans la même hypothèse, si l’on fait

l’équation (7) fournira pour la notation

la valeur suivante :

Les valeurs des trois fonctions

se trouvant fixées par ce qui précède, dans le cas où la variable x devient imaginaire, nous avons encore à chercher quelles définitions on doit donner, dans le même cas, des fonctions inverses

Supposons toujours

α,β désignant deux quantités réelles qui peuvent être remplacées par le module ρ et l’arc réel θ. Toute expression imaginaire u+v−1 propre à vérifier l’équation

sera ce qu’on appelle un logarithme imaginaire de x pris dans le système dont la base est A. Comme l’équation (10) fournit, ainsi qu’on le verra ci-après, plusieurs valeurs de u+v−1, dans le cas même où β se réduit à zéro, il en résulte que toute expression, soit imaginaire, soit réelle, a plusieurs logarithmes imaginaires. Lorsque l’on voudra désigner indistinctement un quelconque de ces logarithmes (parmi lesquels on doit comprendre le logarithme réel, s’il y en a), on emploiera la caractéristique L ou l suivie de doubles parenthèses, en ayant soin d’énoncer dans le discours la base du système. Nous choisirons de préférence la caractéristique l, lorsqu’il s’agira de logarithmes népériens pris dans le système dont la base est e. En vertu de ces conventions, les divers logarithmes des quantités réelles ou expressions imaginaires

se trouveront respectivement désignés, dans le système dont la base est A, par

et, dans le système népérien dont la base est e, par

Cela posé, pour déterminer ces divers logarithmes, il suffira de résoudre les problèmes suivants.

Problème I. — Trouver les diverses valeurs réelles ou imaginaires de l’expression

Solution. — Soit u+v−1 l’une de ces valeurs, u,v désignant deux quantités réelles. On aura, d’après la définition même de l’expression l((1)),

ou, ce qui revient au même,

On tirera de cette dernière équation

et, par suite,

k représentant un nombre entier quelconque. Les quantités u et v étant ainsi déterminées, les diverses valeurs de u+v−1 propres à vérifier l’équation (11) seront évidemment comprises dans la formule

En d’autres termes, les diverses valeurs de l((1)) seront données par l’équation

Parmi ces valeurs une seule est réelle, savoir, celle qu’on obtient en posant k=0, et qui se réduit elle-même à zéro. C’est pour représenter cette valeur réelle qu’on emploie communément la notation simple

Quant aux valeurs imaginaires de l((1)), elles sont évidemment en nombre infini.

Problème II. — Trouver les diverses valeurs de l’expression

Solution. — Soit u+v−1 l’une de ces valeurs, u,v désignant deux quantités réelles. On aura, d’après la définition même de l’expression l((−1)),

ou, ce qui revient au même,

On tirera de cette dernière équation

et, par suite,

k représentant un nombre entier quelconque. Les quantités u,v étant ainsi déterminées, les diverses valeurs de u+v−1 propres à vérifier l’équation (13) se trouveront évidemment comprises dans la formule

En d’autres termes, les diverses valeurs de l((−1)) seront données par l’équation

Par conséquent ces valeurs seront toutes imaginaires et en nombre infini.

Problème III. — Trouver les diverses valeurs de l’expression

Solution. — Soit u+v−1 l’une de ces valeurs. On aura, d’après la définition même de l’expression l((α+β−1)),

ou, ce qui revient au même,

ρ désignant le module de α+β−1. On tirera de l’équation précédente

et, par suite,

k représentant un nombre entier quelconque. Les quantités u,v étant ainsi déterminées, les diverses valeurs de u+v−1 se trouveront comprises dans la formule

En d’autres termes, les diverses valeurs de

seront données par l’équation

Il est bon d’observer que dans cette dernière équation la valeur de ρ est complètement déterminée et égale à

tandis que l’arc θ peut être l’un quelconque de ceux qui ont pour cosinus αα2+β2, et pour sinus βα2+β2.

Corollaire I. — Si l’on fait, pour plus de commodité,

il sera facile d’introduire dans la formule (16) l’arc ζ au lieu de l’arc θ. En effet, on pourra supposer

si α est positif, et

si α est négatif. On trouvera, dans la première hypothèse,

et, dans la seconde,

Si dans cette dernière équation on fait, en particulier,

et, par suite,

on obtiendra la suivante

Il en résulte qu’on aura généralement, pour des valeurs négatives de α,

Supposons maintenant que dans les formules (18) et (21) on substitue à la place de ρ et de ζ leurs valeurs

On trouvera, pour les diverses valeurs de

2o Si α est négatif,

Corollaire II. — Si, dans les équations (22) et (23), on suppose β=0, elles donneront respectivement, pour des valeurs positives de α,

et, pour des valeurs négatives de α,

k devant toujours être un nombre entier. Il suit de ces dernières formules qu’une quantité réelle α a une infinité de logarithmes imaginaires, parmi lesquels se trouve un seul logarithme réel, dans le cas où α est positif. On obtient ce logarithme réel, désigné par la notation simple l(α) ou lα, en posant, dans l’équation (24), k=0.

Scolie I. — Parmi les diverses valeurs de l((1)), ainsi qu’on l’a déjà remarqué, il en est une égale à zéro, que l’on indique par la notation l(1) ou l1, en faisant usage de parenthèses simples, ou même les supprimant tout à fait. Si l’on substitue cette valeur particulière dans l’équation (22), on obtiendra une valeur correspondante de

que l’analogie nous porte à indiquer, à l’aide de parenthèses simples, par la notation

C’est ce que nous ferons désormais. Par suite, on aura, en supposant α positif,

ou, ce qui revient au même,

En faisant usage des notations précédentes, on réduira les équations (22) et (23) à celles qui suivent

la première se rapportant à des valeurs positives de α, et la seconde à des valeurs négatives de la même quantité. En d’autres termes, suivant que la partie réelle d’une expression imaginaire représentée par x sera positive ou négative, on aura

ou bien

En résumant ce qu’on vient de dire, on voit que la notation

a une signification précise déterminée par l’équation (26), dans le cas seulement où la partie réelle de l’expression imaginaire représentée par x est positive, tandis que la notation

a, dans tous les cas possibles, une infinité de valeurs déterminées par l’une des équations (28) et (29).

Problème IV. — Trouver les diverses valeurs de l’expression

la caractéristique L indiquant un logarithme pris dans le système dont la base est A.

Solution. — Soit toujours u+v−1 l’une des valeurs de l’expresque l’on considère. On aura, d’après la définition même de cette expression,

ou, ce qui revient au même,

l étant la caractéristique relative aux logarithmes népériens. On en conclura

et, par suite,

ou, en d’autres termes,

Cette dernière équation subsiste dans le cas même où β s’évanouit, c’est-à-dire lorsque l’expression imaginaire α+β−1 se réduit à une quantité réelle.

Scolie. — Si l’on suppose la quantité α positive, à la valeur particulière de l((α+β−1)) représentée par l(α+β−1) correspondra une valeur particulière de L⁡((α+β−1)), que l’analogie nous porte à désigner à l’aide de parenthèses simples par la notation

De plus, si dans l’équation (33) on substitue pour l((α+β−1)) sa valeur tirée successivement des formules (28) et (29), on trouvera, pour des valeurs positives de la quantité α,

et, pour des valeurs négatives de la même quantité,

En d’autres termes, suivant que la partie réelle d’une expression imaginaire représentée par x sera positive ou négative, on aura

ou bien

k désignant un nombre entier quelconque. On peut ajouter que des deux formules précédentes la première subsiste pour toutes les valeurs réelles positives x, et la seconde pour toutes les valeurs réelles négatives de la même variable.

Après avoir calculé les divers logarithmes de l’expression imaginaire

proposons-nous de trouver les arcs imaginaires dont le cosinus est égal à x. Si l’on désigne par

ou, ce qui revient au même, la suivante

laquelle se divise en deux autres, savoir

À ces dernières on peut substituer le système équivalent des deux formules

De plus, si l’on élimine v entre les formules (41), on en tirera successivement

puis, en observant que sin2u est nécessairement une quantité positive,

On aura, par suite,

et, comme [en vertu de la première des équations (40)] cos⁡u et α doivent être de même signe, on trouvera, en extrayant les racines carrées,

Cela posé, si l’on fait, pour plus de commodité,

on conclura des équations (41) et (42)

k désignant un nombre entier quelconque, et les deux lettres U,V devant être affectées du même signe ; en sorte qu’on aura définitivement

Parmi les diverses valeurs de arccos⁡((x)) que fournit l’équation précédente, la plus simple est celle qu’on obtient en posant k=0 dans le premier terme du second membre, et prenant l’autre terme avec le signe +. Nous la désignerons à l’aide de parenthèses simples, et nous écrirons en conséquence

ou même, en supprimant tout à fait les parenthèses,

Dans le cas particulier où, β étant nul, la quantité α reste comprise entre les limites −1,+1, la formule (46) se réduit, comme on devait s’y attendre, à l’équation identique

D’autre part, si l’on observe que ±2kπ représente un quelconque des arcs qui ont l’unité pour cosinus, on reconnaîtra que l’équation (45) peut être mise sous la forme

Il est encore essentiel de remarquer que, dans le cas où l’on suppose β=0 et la valeur numérique de α supérieure à l’unité, l’expression

obtient toujours une valeur imaginaire. Cette valeur sera donnée par l’équation

si α est positif, et par la suivante

si α devient négatif.

Considérons maintenant les arcs imaginaires dont le sinus est x=α+β−1. Si l’on désigne un quelconque de ces arcs par

on trouvera, en ayant égard à la seconde des équations (9),

et l’on en conclura

Si, dans la formule précédente, on substitue les diverses valeurs de arccos⁡((x)), dont l’une a été désignée par la notation arccos⁡(x) ou arccos⁡x on obtiendra les diverses valeurs de arcsin⁡((x)), dont l’une

À l’aide des principes que nous venons d’établir, il est aisé de reconnaître les propriétés les plus essentielles dont jouissent les fonctions de la variable imaginaire x représentées par les notations

Pour obtenir ces propriétés, il suffit d’étendre les formules que ces fonctions vérifient dans le cas où la variable x est réelle, au cas où la variable devient imaginaire. Cette extension s’effectue d’ordinaire sans difficulté pour chacune des trois fonctions

Ainsi, par exemple, A,B,C,… désignant plusieurs nombres, on prouvera facilement que les équations

subsistent également pour des valeurs réelles et pour des valeurs imaginaires quelconques des variables x,y,z,…. Mais, si l’on considère des formules dans lesquelles entrent les fonctions inverses

on trouvera le plus souvent que ces formules, étendues au cas où les variables deviennent imaginaires, ne subsistent plus qu’avec des restrictions considérables, et pour certaines valeurs des variables dont il s’agit. Par exemple, si l’on fait

subsiste seulement dans le cas où, α,α′,α″,… étant positifs, la somme

reste comprise entre les limites −π2,+π2; et la formule

dans le cas où, α étant positif, le produit

reste compris entre les mêmes limites.

‌

## Chapitre X

#### CHAPITRE X.

Considérons une équation algébrique dont le premier membre soit une fonction rationnelle et entière de la variable x. Si n représente le degré de cette équation, elle pourra se mettre sous la forme

a0,a1,a2,…,an−1,an étant des coefficients constants réels ou imaginaires. On appelle racine de cette même équation toute expression réelle ou imaginaire qui, substituée à la place de l’inconnue x, rend le premier membre égal à zéro. Supposons d’abord, pour fixer les idées, que les constantes a0,a1,a2,…,an se réduisent à des quantités réelles. Alors, si deux valeurs réelles de x substituées dans le premier membre de l’équation (1) fournissent deux résultats entre lesquels zéro se trouve compris, c’est-à-dire deux résultats de signes contraires, on conclura du Chapitre II (§ II, théorème IV) que l’équation (1) admet une ou plusieurs racines réelles comprises entre ces valeurs. Il en résulte que toute équation de degré impair aura au moins une racine réelle. En effet, si n est un nombre impair, le premier membre de l’équation (1) changera de signe, avec son premier terme a0xn, toutes les fois qu’en attribuant à la variable x des valeurs numériques très considérables on fera passer cette variable du positif au négatif (voir le théorème VIII du Chapitre II, § I).

Lorsque n devient un nombre pair, la quantité xn demeurant positive tant que la variable x est réelle, le premier membre de l’équation (1) finit par être, pour de très grandes valeurs numériques de x, constamment de même signe que a0. Si, dans la même hypothèse, an et a0 sont de signes contraires, le premier membre changera évidemment de signe, lorsqu’on passera d’une très grande valeur numérique de x à une très petite, en laissant la variable toujours positive ou toujours négative. L’équation (1) aura donc alors deux racines réelles : l’une positive et l’autre négative.

Lorsque, n étant un nombre pair, a0 et an sont de même signe, il peut arriver que le premier membre de l’équation (1) reste, pour toutes les valeurs réelles de x, de même signe que a0, sans jamais s’évanouir. C’est ce qui a lieu, par exemple, pour chacune des équations binômes

Dans un cas semblable, l’équation (1) n’aura plus de racines réelles ; mais on y satisfera en prenant pour x une expression imaginaire

u,v désignant deux quantités réelles et finies. Cette proposition et celles que nous venons d’établir se trouvent renfermées dans le théorème suivant :

Théorème I. — Quelles que soient les valeurs réelles ou les valeurs imaginaires des constantes a0,a1,…,an−1,an, l’équation

dans laquelle n désigne un nombre entier égal ou supérieur à l’unité, a toujours des racines réelles ou imaginaires.

Démonstration. — Désignons, pour abréger, par f(x) le premier membre de l’équation (1): f(x) sera une fonction réelle ou imaginaire, mais toujours entière, de la variable x; et, puisque toute expression réelle u se trouve comprise comme cas particulier dans une expression imaginaire u+v−1, il suffira, pour établir le théorème énoncé, de démontrer généralement qu’on peut satisfaire à l’équation

en prenant

puis attribuant aux nouvelles variables u et v des valeurs réelles. Or, si l’on substitue la valeur précédente de x dans la fonction f(x), le résultat sera de la forme

φ(u,v),χ(u,v) désignant deux fonctions réelles et entières des variables u et v. Cela posé, l’équation (1) deviendra

et, pour y satisfaire, il suffira de vérifier les deux équations réelles

ou, ce qui revient au même, l’équation unique

Donc, si l’on pose, pour plus de commodité,

il restera seulement à montrer que l’on peut obtenir des valeurs réelles de u et de v propres à faire évanouir la fonction

On y parviendra sans peine à l’aide des considérations suivantes.

D’abord, pour déterminer la valeur générale de la fonction F⁡(u,v), on représentera chacune des constantes réelles ou imaginaires a0,a1,…, an−1,an, ainsi que la variable imaginaire u+v−1, par le produit d’un module et d’une expression réduite ; et l’on écrira, en conséquence,

On aura, par suite,

et l’on en déduira

Il résulte de cette dernière formule que la fonction F⁡(u,v), toujours évidemment positive, est le produit de deux facteurs, dont l’un, savoir

croîtra indéfiniment si l’on attribue aux variables u,v, ou à l’une d’elles seulement, des valeurs numériques de plus en plus grandes, tandis que l’autre facteur convergera dans la même hypothèse vers la limite ρ02, c’est-à-dire vers une limite finie différente de zéro. On en conclura que la fonction F⁡(u,v) ne peut conserver une valeur finie qu’autant que les deux quantités u,v reçoivent elles-mêmes des valeurs de cette espèce, et devient infiniment grande dès que l’une des deux quantités croît indéfiniment. De plus, comme l’équation (4) donne pour F⁡(u,v) une fonction entière, et par conséquent une fonction continue des variables u et v, il est clair que F⁡(u,v), variant avec elles par degrés insensibles, et ne pouvant s’abaisser au-dessous de zéro, atteindra une ou plusieurs fois une certaine limite inférieure qu’elle ne dépassera jamais. Représentons par A cette limite, et par u0,v0 un des systèmes de valeurs finies de u et de v, pour lesquels F⁡(u,v) se réduit à A, en sorte qu’on ait identiquement

La différence F⁡(u,v)−F⁡(u0,v0) ne s’abaissera jamais au-dessous de zéro ; par conséquent, si l’on fait

α désignant une quantité infiniment petite, et h,k deux quantités finies, l’expression

ne sera jamais négative. En partant de ce principe, il sera facile de déterminer la valeur de la constante A, ainsi qu’on va le faire voir.

Si dans l’expression imaginaire f(u+v−1) on substitue pour u et v leurs valeurs données par les formules (11), cette expression, devenant alors une fonction imaginaire et entière du produit

pourra être développée suivant les puissances entières et ascendantes de ce même produit. En désignant par

les coefficients imaginaires de ces puissances dont quelques-uns peuvent se réduire à zéro, et faisant, pour plus de commodité,

on obtiendra l’équation

dans laquelle les termes du second membre, et par conséquent les modules

ne sauraient s’évanouir tous en même temps. Comme on aura d’ailleurs

on conclura de l’équation (13)

Si dans cette dernière formule on pose α=0, on en tirera

Donc R2=A, R=A12. Si maintenant on développe le second membre de l’équation (16) suivant les puissances descendantes de R, et que l’on y remplace ensuite R par A12, cette équation deviendra

et, si l’on fait passer dans le premier membre la quantité A=F⁡(u0,v0), on trouvera définitivement

Cela posé, puisque la différence

ne doit jamais s’abaisser au-dessous de la limite zéro, il faudra de toute nécessité que, pour de très petites valeurs numériques de α, le second membre de l’équation précédente, et par suite le premier terme de ce second membre, c’est-à-dire le terme qui renferme la plus petite puissance de α, ne puisse devenir négatif. Or, en désignant par Rm la première des quantités

si A n’est pas nul, et

dans l’hypothèse contraire. De plus, comme, la valeur de l’arc étant tout à fait indéterminée, on peut en disposer de manière à donner au facteur

et par conséquent au produit

tel signe que l’on voudra, il est clair que la seconde hypothèse reste seule admissible. On aura donc nécessairement

ce qui réduira l’équation (10) à

Il en résulte que la fonction F⁡(u,v) s’évanouira si l’on attribue aux variables u,v les valeurs réelles u0,v0; et, par suite, que l’on vérifiera l’équation

en prenant

En d’autres termes, u0+v0−1 sera une racine de l’équation

La démonstration précédente du théorème I, quoique différente en plusieurs points de celle qu’en a donnée M. Legendre (Théorie des Nombres, Ire Partie, § XIV), est fondée sur les mêmes principes.

Corollaire. — Le polynôme

s’évanouissant, ainsi qu’on vient de le dire, pour

sera, en vertu du théorème I (Chapitre VIII, § IV), algébriquement divisible par le facteur

Le quotient, ne pouvant être qu’un nouveau polynome du degré n−1 par rapport à x, sera encore nécessairement divisible par un nouveau facteur de même forme que le précédent, c’est-à-dire du premier degré par rapport à x. Désignons par

ce nouveau facteur. Le polynôme f(x) sera équivalent au produit des deux facteurs

par un troisième polynome du degré n−2. On prouvera que ce troisième polynôme est divisible par un troisième facteur semblable aux deux autres ; et, en continuant à opérer de la même manière, on finira par obtenir n facteurs linéaires du polynôme f(x). Soient respectivement

ces mêmes facteurs. n divisant le polynôme f(x) par leur produit, on trouvera pour quotient une constante évidemment égale au coefficient a0 de la plus haute puissance de x dans f(x). On aura, en conséquence,

Cette dernière équation renferme un théorème que l’on peut énoncer ainsi qu’il suit :

Théorème II. — Quelles que soient les valeurs réelles ou imaginaires des constantes a0,a1,…,an−1,an, le polynôme

sera équivalent au produit de la constante a0 par n facteurs linéaires de la forme

Déterminer les facteurs dont il est ici question, c’est ce qu’on appelle décomposer le polynôme f(x) en ses facteurs linéaires. Il n’y a qu’une seule manière d’effectuer cette décomposition. Pour le démontrer, supposons que deux méthodes différentes aient fourni les deux équations

On en tirera

Le dernier membre de la formule précédente s’évanouissant lorsqu’on attribue à la variable x la valeur particulière u0+v0−1, il faudra de toute nécessité que, pour cette même valeur de x, le premier membre, et par conséquent l’un de ses facteurs (voir le Chapitre VII, § II, théorème VII, corollaire II), se réduise à zéro. Soit

le facteur dont il s’agit. On aura identiquement

et, par suite,

Le second membre de celle-ci s’évanouissant lorsqu’on suppose

l’un des facteurs du premier membre, par exemple,

devra s’évanouir dans la même hypothèse, ce qui entraînera deux nouvelles équations identiques de la forme

En répétant plusieurs fois le même raisonnement, on prouvera que les différents facteurs linéaires dont se composent les seconds membres des équations (22) sont absolument les mêmes dans l’une et l’autre équation. Il est essentiel d’ajouter que chaque facteur imaginaire de la forme

se change en un facteur réel x−α, toutes les fois que la quantité β se réduit à zéro.

Le premier membre de l’équation (1), étant, d’après ce qu’on vient de dire, décomposable d’une seule manière en facteurs linéaires, ne peut s’évanouir qu’avec l’un de ces facteurs. Si donc on les égale successivement à zéro, on obtiendra toutes les valeurs possibles de x propres à vérifier l’équation (1), c’est-à-dire toutes les racines de cette équation. Le nombre de ces racines, comme celui des facteurs linéaires, sera égal à n. De plus, à chaque facteur réel de la forme x−α correspondra une racine réelle α, et à chaque facteur imaginaire de la forme

Ces remarques suffisent pour établir la proposition suivante :

Théorème III. — Quelles que soient les valeurs réelles ou les valeurs imaginaires des constantes a0,a1,…,an−1,an, l’équation

a toujours n racines réelles ou imaginaires, et n’en saurait avoir un plus grand nombre.

Il peut arriver que plusieurs des racines de l’équation (1) soient égales entre elles. Dans ce cas, le nombre des valeurs différentes de la variable propres à vérifier cette même équation devient nécessairement inférieur à n. Ainsi, par exemple, l’équation du second degré

ayant ses deux racines égales, on ne pourra y satisfaire que par une seule valeur de x, savoir

Lorsque les constantes a0,a1,…,an−1,an sont toutes réelles, l’expression imaginaire

ne peut évidemment être une racine de l’équation (1), sans que l’expression conjuguée

soit une autre racine de la même équation. Par conséquent, dans cette hypothèse, les facteurs imaginaires et linéaires du polynome qui forme le premier membre de l’équation (1) sont deux à deux conjugués et de la forme

Le produit de deux semblables facteurs étant un polynôme réel du second degré, savoir

Théorème IV. — Lorsque a0,a1,…,an−1,an désignent des constantes réelles, le polynôme

est décomposable en facteurs réels du premier ou du second degré.

Dans ce qui précède, nous avons présenté les racines imaginaires de l’équation (1) sous la forme

Alors, pour le polynôme (24), un facteur réel du second degré correspondant à deux racines imaginaires conjuguées

était de la forme

Si l’on fait, pour plus de commodité,

(ρ désignant une quantité positive et θ un angle que l’on pourra supposer compris entre les limites 0,π), le même facteur réel du second degré deviendra

Il est facile de construire géométriquement cette dernière expression dans le cas où l’on attribue à la variable x une valeur réelle. En effet, si l’on trace un triangle dans lequel un angle soit égal à θ, les deux côtés adjacents étant respectivement représentés l’un par la valeur numérique de x, l’autre par le module ρ, le carré du troisième côté sera (d’après un théorème connu de Trigonométrie) la valeur du trinôme

Le troisième côté du triangle dont il est ici question ne peut s’évanouir que dans le cas où les deux premiers côtés tombent sur une même droite, et où leurs extrémités coïncident, ce qui exige : 1o que l’angle se réduise à zéro ou à π; 2o que la valeur numérique de x soit égale à ρ. Par suite, le facteur

ne pourra devenir nul pour une valeur réelle de x, à moins que l’on ne suppose

et la seule valeur de x propre à faire évanouir ce facteur sera, dans la première hypothèse,

dans la seconde,

On arriverait directement au même but en observant que l’équation

a deux racines

qui ne peuvent cesser d’être imaginaires sans devenir égales, et que les seules valeurs de θ capables de produire cet effet sont celles qui vérifient la formule

de laquelle on tire

et, par conséquent,

pour la valeur commune des deux racines.

Jusqu’à présent, nous nous sommes bornés à déterminer le nombre des racines de l’équation (1), avec la forme de ces mêmes racines et celle des facteurs qui leur correspondent. Nous allons, dans les paragraphes suivants, passer en revue quelques cas particuliers dans lesquels on est parvenu à résoudre de semblables équations, sans être obligé de concevoir leurs coefficients convertis en nombres, et à exprimer les racines en fonctions algébriques ou trigonométriques de ces coefficients. Nous observerons ici à ce sujet que, dans toute équation algébrique dont le premier membre est une fonction rationnelle et entière de la variable x, on peut réduire par la division le coefficient de la plus haute puissance de x à l’unité, et celui de la puissance immédiatement inférieure à zéro par un changement de variable. En effet, si dans l’équation

a0 n’est pas égal à 1, il suffira de diviser l’équation par a0 pour réduire le coefficient de xn à l’unité ; et, si dans une équation mise sous la forme

a1 n’est pas nul, il suffira de poser

pour obtenir une transformée en z du degré n, qui n’ait plus de second terme, c’est-à-dire une transformée dans laquelle le coefficient de zn−1 s’évanouisse.

Considérons l’équation binôme

p désignant une quantité constante. On en tirera

On aura donc à résoudre l’équation

si −p est positif, et la suivante

si −p est négatif. On satisfait à la première en prenant

et à la seconde en prenant

Quant aux diverses valeurs de chacune des deux expressions ((1))1n, ((−1))1n, elles sont toujours en nombre égal à n (voir le Chapitre VII, § III), et se déduisent des deux formules

dans lesquelles il suffit d’attribuer successivement à k toutes les valeurs entières qui ne surpassent pas n2. Lorsque n est un nombre pair, la première des équations (6) fournit deux valeurs réelles de ((1))1n, savoir +1 et −1, correspondantes l’une à k=0, l’autre à k=n2. Dans la même hypothèse, toutes les valeurs de ((−1))1n sont imaginaires. Lorsque n devient un nombre impair, l’expression ((1))1n a une seule valeur réelle +1 correspondante à k=0, et l’expression ((−1))1n une seule valeur réelle −1 correspondante à k=n−12. Par suite, l’équation (1) admet deux racines réelles, ou n’en admet aucune, lorsque n est un nombre pair, et la même équation admet une seule racine réelle dans le cas contraire. De plus, on reconnaît immédiatement à l’inspection des formules (6) que les racines imaginaires sont conjuguées deux à deux, ainsi qu’on devait s’y attendre.

Considérons maintenant l’équation trinôme

p,q désignant deux quantités constantes choisies à volonté. On en tirera

et, par suite,

Si p24−q est positif, l’équation qui précède entraînera l’une des deux suivantes :

en sorte que xn admettra deux valeurs réelles comprises dans la formule

Lorsque le nombre n se réduit à l’unité, la formule (9) fournit immédiatement les deux racines réelles de l’équation trinôme du second degré

Dans le cas contraire, en substituant la formule dont il s’agit à l’équation (7), on n’a plus à résoudre que deux équations binômes semblables à celles que nous avons traitées ci-dessus.

Supposons maintenant la quantité p24−q négative. L’équation (8) entraînera l’une des deux suivantes :

en sorte que xn admettra deux valeurs imaginaires comprises dans la formule

Si le nombre n se réduit à l’unité, ces valeurs seront les racines imaginaires de l’équation (10). Mais, si l’on suppose n>1, il restera encore à déduire des valeurs connues de xn les valeurs de x. Désignons par ρ, dans cette hypothèse, le module de l’expression imaginaire qui sert de second membre à la formule (11). On aura évidemment

Faisons en outre, pour plus de commodité,

Lorsque p sera négatif, les deux valeurs de xn données par la formule (11) deviendront

et l’on en conclura

et, par suite,

Dans le cas particulier où l’on a

ζ devient nul ; en sorte que les équations (15) et (17) prennent la forme des équations (4) et (5).

Si l’on désigne, pour abréger, ρ1n par r, on tirera des équations (12) et (13), en supposant la quantité p négative,

Dans la même hypothèse, la formule (15) donnera

k représentant un nombre entier, et l’on en conclura que le trinôme

est décomposable en facteurs réels du second degré de la forme

Si l’on suppose au contraire la quantité p positive, le trinôme

deviendra

Dans l’une et l’autre hypothèse, on pourra construire géométriquement les facteurs réels du second degré par la méthode ci-dessus indiquée (voir le § I), toutes les fois que l’on attribuera des valeurs réelles à la variable x. Si l’on prend la valeur numérique de cette variable pour base commune de tous les triangles qui correspondent aux différents facteurs, et que dans chaque triangle on fasse aboutir constamment à une même extrémité de cette base le côté connu, représenté par r, on trouvera que les sommets des divers triangles coïncident avec les points de division d’une circonférence décrite du rayon r en parties égales. Il en résulte que, si l’on multiplie entre eux les carrés des lignes menées de la seconde extrémité de la base aux points dont il s’agit, le produit de ces carrés sera la valeur du trinôme

Dans le cas particulier où ζ=0 le produit des lignes elles-mêmes représente la valeur numérique du binôme

laquelle se confond avec la racine carrée positive du trinôme

Des deux propositions qu’on vient d’énoncer, la première est le théorème de Moivre, et la seconde celui de Cotes.

Considérons l’équation générale du troisième degré. On pourra toujours, en faisant disparaître le second terme de cette équation. la ramener à la forme

p,q désignant deux quantités constantes. D’ailleurs, si l’on pose

u,v étant deux nouvelles variables, on en conclura

Pour rendre l’équation (2) identique avec la proposée, il suffira d’assujettir les inconnues u et v aux deux conditions

La résolution de l’équation (1) se trouve ainsi réduite à la résolution simultanée des équations (3) et (4).

Cherchons d’abord les valeurs de u3 et de v3. Si l’on fait

on aura, en vertu des équations (3) et (4),

et, par suite, en nommant z une nouvelle variable,

Il en résulte que z1,z2 seront les deux racines de l’équation

Ces deux racines étant connues, on déduira des formules (5) trois valeurs de u et trois valeurs de v, qui se correspondront deux à deux de manière à vérifier la formule (4). Soit U l’une quelconque des trois valeurs de u, et V la valeur correspondante de v, en sorte qu’on ait

Désignons en outre par α l’expression imaginaire

les trois valeurs de l’expression ((1))13 seront respectivement

et les trois valeurs de u, évidemment comprises dans la formule générale ((1))13U, deviendront

On trouvera, pour les valeurs correspondantes de v,

ou, ce qui revient au même,

Par conséquent, si l’on nomme x0,x1,x2 les trois racines de l’équation (1), on aura

Il est essentiel d’observer que, U,αU,α2U étant les trois valeurs de u=((z))13, et V,α2V,αV les valeurs correspondantes de v=− p 3((z1))13, les racines x0,x1,x2, déterminées par les équations (7), seront respectivement égales aux trois valeurs de x données par la formule

Lorsque l’équation (6) a ses racines réelles, les formules (5) fournissent un système de valeurs réelles de u et de v qui se correspondent de manière à vérifier l’équation (4). Si l’on prend ces mêmes valeurs pour U et V, on reconnaîtra immédiatement que des trois racines x0,x1,x2, la première est nécessairement réelle, et les deux autres réelles ou imaginaires, suivant que la quantité

est nulle ou positive, c’est-à-dire suivant que l’équation (6) a ses racines égales ou inégales. Dans le premier cas, on trouve

Lorsque les racines de l’équation (6) deviennent imaginaires, on peut les présenter sous la forme

le module ρ étant déterminé par l’équation

Comme on a, dans cette hypothèse,

la formule (8) se trouve réduite à

on conclura des équations (7)

Ces trois dernières valeurs de x sont toutes réelles, et coïncident avec celles que fournit la formule (9).

Dans les calculs précédents, l’équation (6), dont la solution entraîne celle de l’équation (1), est ce qu’on appelle la réduite. Ses racines z1,z2 équivalent nécessairement à certaines fonctions des racines cherchées x0,x1,x2. Pour déterminer ces fonctions, il suffira d’observer que, U et V désignant des valeurs particulières de u et v, on aura, en vertu des formules (5),

On tire d’ailleurs des équations (7)

On trouvera donc, par suite,

Il en résulte que z1,z2 sont respectivement égales (à un coefficient numérique près) aux deux seules valeurs distinctes que présente le cube de la fonction linéaire

Considérons maintenant l’équation générale du quatrième degré. On pourra, en faisant disparaître le second terme, la ramener à la forme

p,q,r désignant des quantités constantes. Si l’on pose, en outre,

u,v,w étant trois nouvelles variables, on en conclura

et, par suite,

ou, ce qui revient au même,

Pour rendre cette dernière équation identique avec la proposée, il suffira d’assujettir les inconnues u,v,w aux conditions

La résolution de l’équation (12) se trouve ainsi réduite à la résolution simultanée des équations (14).

Cherchons d’abord les valeurs de 4u2,4v2,4w2. Si l’on fait

et, par suite, en nommant z une nouvelle variable,

Il en résulte que z1,z2,z3 seront les trois racines de l’équation

et, puisque ces trois racines doivent vérifier la formule z1z2z3=q2, on peut assurer que l’une d’elles sera positive, les deux autres étant toutes deux à la fois positives, ou négatives, ou imaginaires. Lorsqu’on aura déterminé ces mêmes racines, les deux premières des équations (15) fourniront pour chacune des variables u et v deux valeurs égales, au signe près. Soient

les valeurs réelles ou imaginaires dont il s’agit ; et W une quantité réelle ou une expression imaginaire déterminée par l’équation

Si dans la seconde des formules (14) on suppose

ou bien

on en tirera

Si l’on y fait, au contraire,

ou bien

on trouvera

De cette manière on obtiendra pour les variables u,v,w quatre systèmes de valeurs propres à vérifier les équations (14) ; et, si l’on représente par x0,x1,x2,x3, les quatre valeurs correspondantes de l’inconnue

on aura

Il est aisé de reconnaître que ces quatre valeurs de x seront toutes réelles, si l’équation (16) a ses trois racines positives, et toutes imaginaires, si l’équation (16) a deux racines négatives inégales, tandis que deux valeurs seront réelles, et deux imaginaires, si l’équation (16) a deux racines négatives égales, ou deux racines imaginaires.

Par la méthode qu’on vient d’exposer, la résolution de l’équation (12) se trouve ramenée à celle de l’équation (16). Cette dernière, qu’on nomme la réduite, a nécessairement pour racines certaines fonctions des racines de la proposée. Si l’on veut déterminer ces fonctions, c’est-à-dire exprimer z1,z2,z3 par le moyen de x0,x1,x2,x3, il suffira d’observer que, U,V,W étant des valeurs particulières de u,v,w, on a, en vertu des formules (15),

On tire d’ailleurs des équations (17)

On trouvera, en conséquence,

lorsque dans cette fonction on échange entre elles les racines x0,x1, x2,x3 de toutes les manières possibles. Cette même fonction linéaire, pouvant s’écrire ainsi qu’il suit

n’est évidemment qu’un cas particulier de la formule générale

lorsqu’on désigne par α une des valeurs de l’expression ((1))14.

‌

## Chapitre XI

#### CHAPITRE XI.

##### § I. — Décomposition d’une fraction rationnelle en deux autres fractionsde même espèce.

Prenons pour f(x) et F⁡(x) deux fonctions entières de la variable x.

sera ce qu’on appelle une fraction rationnelle. Si l’on désigne par m le degré de son dénominateur F⁡(x), l’équation

admettra m racines réelles ou imaginaires, égales ou inégales ; et si, en les supposant d’abord toutes inégales, on les représente par

les facteurs linéaires du polynôme F⁡(x) seront respectivement

Cela posé, faisons

et

s’évanouira pour x=x0. Par suite, il en sera de même du polynome

et ce polynôme sera divisible algébriquement par x−x0; en sorte qu’on aura

χ(x) désignant une nouvelle fonction entière de la variable x. Si l’on divise par F⁡(x) les deux membres de cette dernière équation, en ayant égard à la formule (2), on en conclura

Donc, si l’on partage le polynôme F⁡(x) en deux facteurs dont l’un soit linéaire, on pourra décomposer la fraction rationnelle f(x)F⁡(x) en deux autres qui aient pour dénominateurs respectifs les deux facteurs dont il s’agit, et dont la plus simple ait un numérateur constant.

Concevons maintenant que l’on partage la fonction F⁡(x) en deux facteurs dont le premier, au lieu d’être linéaire, corresponde à plusieurs racines de l’équation F⁡(x)=0. Prenons, par exemple, pour ce premier facteur le facteur du second degré

et posons, en conséquence,

La fraction f(x)φ(x) conservera une valeur finie, non seulement pour x=x0, mais encore pour x=x1; et, si l’on désigne par u un polynôme du premier degré qui, dans l’une et l’autre hypothèse, devienne égal à f(x)φ(x), on trouvera (Chapitre IV, § I)

Le polynôme u étant déterminé, comme on vient de le dire, l’équation

ou

comptera parmi ses racines x0 et x1; et par suite le polynôme

sera divisible par le produit

On aura donc

χ(x) désignant une nouvelle fonction entière de la variable x. Si l’on divise la dernière équation par F⁡(x), en ayant égard à la formule (6), on en conclura

On prouverait de même qu’il suffit de poser

et

etc.

Ainsi généralement, lorsque l’équation F⁡(x)=0 n’a pas de racines égales, si l’on partage le polynôme F⁡(x) en deux facteurs dont le premier soit le produit de plusieurs facteurs linéaires, la fraction rationnelle f(x)F⁡(x) sera décomposable en deux’autres fractions de même espèce qui recevront pour dénominateurs respectifs les deux facteurs cidessus mentionnés, et dont la première aura un numérateur d’un degré moins élevé que son dénominateur.

Je passe au cas où l’on suppose que l’équation F⁡(x)=0 a des racines égales. Soient, dans cette seconde hypothèse,

les diverses racines de cette même équation, et désignons par m′ le nombre des racines égales à a; par m″ le nombre des racines égales à b; par m‴ le nombre des racines égales à c, etc. La fonction F⁡(x) sera équivalente au produit

ou à ce produit multiplié par un coefficient constant, et l’on aura

Cela posé, faisons

et

φ(a) n’étant pas nul, la constante A restera finie, et la différence

est divisible par x−a, et l’on aura, par suite,

χ(x) désignant une nouvelle fonction entière de la variable x. Enfin, si l’on divise par F⁡(x) les deux membres de l’équation (15) en ayant égard à la formule (13), on trouvera

On démontrerait, en raisonnant de la même manière, qu’il suffit de poser

et

pour obtenir une équation de la forme

Soit

la fraction rationnelle que l’on considère ; m le degré de la fonction F⁡(x), et

supposées inégales. On aura, en désignant par k un coefficient constant,

et, en vertu des principes établis dans le paragraphe qui précède, la fraction rationnelle f(x)F⁡(x) pourra être décomposée en deux autres, dont la première sera de la forme

A0 représentant une constante, tandis que la seconde aura pour dénominateur

En décomposant cette seconde fraction rationnelle par la même méthode, on obtiendra :

1o Une nouvelle fraction simple de la forme

2o Une fraction qui aura pour dénominateur

En continuant ainsi, on fera disparaître successivement du polynome

tous les facteurs linéaires qu’il renferme ; en sorte qu’on réduira définitivement ce polynôme à la constante k. Donc, lorsque, par une suite de décompositions partielles semblables à celles que nous venons d’indiquer, on aura extrait de la fraction f(x)F⁡(x) une suite de fractions simples de la forme

le reste ne pourra être qu’une fraction rationnelle à dénominateur constant, c’est-à-dire une fonction entière de la variable x. En désignant par R cette fonction entière, on trouvera

Il reste maintenant à savoir quelles sont les valeurs des constantes

Ces valeurs se déduiraient sans difficulté de la méthode de décomposition indiquée dans le § I. Mais on parvient plus directement à leur détermination à l’aide des considérations suivantes :

Si l’on multiplie par F⁡(x) les deux membres de l’équation (3), on en tirera

Si dans les deux membres de cette dernière formule on fait

la somme

qui est évidemment un polynôme en x divisible par x−x0, prendra la forme

Z désignant une fonction entière de z, et l’on aura, par suite,

On en déduira

et l’équation (5) deviendra

Lorsqu’on fait dans cette dernière z=0, elle se réduit à

et l’on en conclut

On trouverait, par un calcul entièrement semblable,

Les valeurs qu’on vient d’obtenir pour

sont évidemment indépendantes du mode employé pour la décomposition de la fraction rationnelle f(x)F⁡(x); d’où il résulte que cette fraction ne peut être décomposée que d’une seule manière en fractions simples qui aient pour dénominateurs les facteurs linéaires du polynome F⁡(x) avec des numérateurs constants.

Il est aisé de voir comment l’équation (7) et la formule (3) du paragraphe précédent s’accordent entre elles. En effet, F1(x0) est ce que devient le polynôme

lorsqu’on y fait z=0 ou x=x0; et par suite, si l’on pose

on aura

Pour montrer une application des formules ci-dessus établies, supposons qu’il s’agisse de décomposer en fractions simples la fraction rationnelle

n désignant un nombre entier inférieur à m. On aura, dans ce cas particulier,

et, si l’on représente par h un nombre entier qui ne surpasse pas m2, les diverses racines de l’équation F⁡(x)=0, toutes inégales entre elles, seront comprises dans la formule

Soit a l’une de ces racines, et cherchons le numérateur A de la fraction simple qui a pour dénominateur x−a. Ce numérateur sera

la valeur de F1⁡(a) étant déterminée par l’équation

Comme on a d’ailleurs

on conclura de ce qui précède, en faisant, pour abréger,

On trouverait, en raisonnant de la même manière,

Il est essentiel d’observer que la dernière des fractions simples comprises dans le second membre de l’équation (12) ou (13) sera, pour des valeurs paires de m, s’il s’agit de l’équation (12), et pour des valeurs impaires de m, s’il s’agit de l’équation (13),

Ainsi, par exemple, on aura

On peut remarquer encore que, si dans les seconds membres des équations (12) ou (13) on réunit par l’addition deux fractions simples correspondantes à deux facteurs linéaires conjugués du binôme xm±1, la somme sera une nouvelle fraction qui aura pour dénominateur un facteur réel du second degré, et pour numérateur une fonction réelle et linéaire de la variable x. On trouvera, par exemple, en prenant n=0, m=3,

Il est facile de généraliser cette remarque ainsi qu’il suit.

Supposons que, les fonctions entières f(x),F⁡(x) étant réelles, on désigne par

deux racines imaginaires conjuguées de l’équation (1), et prenons pour A et B deux quantités réelles propres à vérifier la formule

F1⁡(x) représentant toujours le coefficient de z dans le développement de F⁡(x+z). On aura nécessairement

et par suite, si l’on décompose la fraction rationnelle f(x)F⁡(x), les deux fractions simples correspondantes aux facteurs linéaires conjugués

seront respectivement

En ajoutant ces deux fractions, on obtiendra la suivante :

Cette dernière, qui a pour numérateur une fonction réelle et linéaire de la variable x et pour dénominateur un facteur réel du second degré du polynôme F⁡(x), ne diffère pas de la fraction

que renferme la formule (9) du paragraphe I, dans le cas où l’on suppose

Soient

la fraction rationnelle que l’on considère, m le degré du polynome F⁡(x), et

les diverses racines de l’équation

On aura, en désignant par k un coefficient constant, et par m,m′,m″,… plusieurs nombres entiers dont la somme sera égale à m,

Cela posé, si l’on fait usage de la méthode exposée dans le paragraphe I, on décomposera la fraction rationnelle f(x)F⁡(x) en deux autres dont la première sera de la forme

tandis que la seconde aura pour dénominateur

En décomposant cette seconde fraction rationnelle par la même méthode, on obtiendra : 1o une nouvelle fraction simple

En continuant ainsi, on fera disparaître successivement du polynôme F⁡(x) les différents facteurs linéaires dont se compose la puissance (x−a)m′; et, lorsqu’on aura extrait de f(x)F⁡(x) une suite de fractions simples de la forme

le reste sera une nouvelle fraction rationnelle dont le dénominateur se trouvera réduit à

Si de ce reste on extrait une seconde suite de fractions simples de la forme

on obtiendra un second reste dont le dénominateur sera

Enfin, si l’on prolonge ces opérations jusqu’à ce que le polynôme F⁡(x) se trouve réduit à la constante k, le dernier de tous les restes sera une fonction rationnelle à dénominateur constant, c’est-à-dire une fonction entière de la variable x. Appelons R cette fonction entière. On aura définitivement pour la valeur de f(x)F⁡(x) décomposée en fractions simples

(4) Faisons, pour plus de commodité,

Q sera une nouvelle fonction entière de la variable x, et l’équation (3) deviendra

Si l’on multiplie les deux membres de cette dernière par

on en conclura

et par suite, en faisant

on trouvera

Z désignant la valeur du polynome kQ exprimée en fonction de z. Supposons maintenant que la substitution de x+z, au lieu de x, dans les fonctions f(x) et F⁡(x), donne généralement

doit être divisible par (x−a)m′=zm′,

Cela posé, la formule (6) se trouvera réduite à

et l’on en tirera, en égalant dans les deux membres les coefficients des puissances semblables de z,

On trouvera par un calcul entièrement semblable

Ces diverses équations suffiront pour fixer complètement les valeurs des constantes A,A1,A2,…, B,B1,B2,…, C,C1,C2,…, Elles donneront, par exemple,

Il est aisé de voir que la première des équations (13) s’accorde avec la formule (14) du paragraphe I. En effet, la quantité Fm′(a) est ce que devient le polynôme

lorsqu’on y fait z=0 ou x=a; et par suite, si l’on pose

on aura

Dans le cas où, les fonctions f(x) et F⁡(x) étant réelles l’une et l’autre, l’équation F⁡(x)=0 admet m′ racines égales à α+β−1, la même équation admet encore m′ racines égales conjuguées aux premières, et par conséquent représentées par

Dans cette hypothèse, si, après la décomposition de la fraction rationnelle

on réunit deux à deux les fractions simples qui ont pour dénominateurs

les différentes sommes obtenues seront des fractions réelles et rationnelles qui auront pour dénominateurs respectifs

et dont le système pourra être remplacé par une suite d’autres fractions qui, avec les mêmes dénominateurs, auraient pour numérateurs des fonctions réelles et linéaires de la variable x. Au reste, il est facile de calculer directement cette nouvelle suite de fractions, en commençant par celles qui correspondent aux plus hautes puissances de (x−α)2+β2. Cherchons, par exemple, celle qui a pour dénominateur

D’après les principes établis dans le paragraphe I, elle sera

pourvu que l’on fasse

et

Ajoutons que, si dans la formule précédente, on pose successivement

et, par suite,

‌

## Chapitre XII

#### CHAPITRE XII.

##### § I. — Considérations générales sur les séries récurrentes.

Une série

ordonnée suivant les puissances ascendantes et entières de la variable x, est appelée récurrente, lorsque dans cette série, considérée à partir d’un terme donné, le coefficient d’une puissance quelconque de la variable s’exprime en fonction linéaire des coefficients des puissances inférieures pris en nombre fixe, en sorte qu’il suffise de recourir aux valeurs de ces derniers coefficients pour en déduire celui que l’on cherche. Ainsi, par exemple, la série

est récurrente, attendu que, si l’on fait

on aura constamment, pour des valeurs de n supérieures à l’unité,

En général, la série (1) sera récurrente, si, pour toutes les valeurs de n supérieures à une certaine limite, les coefficients

de plusieurs puissances consécutives de x se trouvent liés entre eux par une équation du premier degré. Soit

l’équation dont il s’agit, k,l,…,p,q désignant des constantes déterminées. La suite de ces constantes formera ce qu’on appelle l’échelle de relation de la série, échelle dont les constantes elles-mêmes seront les différents termes.

Dans la série (1), supposée récurrente, la variable x et les coefficients a0,a1,a2,…,an, peuvent être ou des quantités réelles, ou des expressions imaginaires. Cela posé, représentons par ρn le module de l’expression an, et par conséquent la valeur numérique de cette expression, lorsqu’elle est réelle. On conclura immédiatement des principes établis dans les Chapitres VI et LX que la série (1) sera tantôt convergente, tantôt divergente, suivant que le module ou la valeur numérique de x sera inférieur ou supérieur à la plus petite des limites vers lesquelles converge, tandis que n croît indéfiniment, l’expression (ρn)−1n.

Toutes les fois qu’une fraction rationnelle peut se développer en série convergente ordonnée suivant les puissances ascendantes et entières de la variable, cette série est en même temps récurrente, ainsi qu’on va le faire voir.

Considérons d’abord la fraction rationnelle

dans laquelle a,A désignent deux constantes réelles ou imaginaires, et m un nombre entier. Elle pourra se mettre sous la forme

en série convergente ordonnée suivant les puissances ascendantes et entières de la variable x, si la valeur numérique du rapport xa supposé réel, ou le module du même rapport supposé imaginaire, est une quantité comprise entre les limites 0 et 1. Cette condition sera remplie, si le module de la variable x, module qui se réduit à la valeur numérique de la même variable quand celle-ci devient imaginaire, est inférieur au module de la constante a ; et l’on aura, dans cette hypothèse,

On trouvera par suite

et si l’on fait, pour abréger,

on obtiendra l’équation

ou, ce qui revient au même,

Cette dernière formule devant subsister toutes les fois que le module de la variable x est inférieur au module de la constante a, par conséquent toutes les fois que l’on attribue à x une valeur réelle peu différente de zéro, on en conclura, par des raisonnements semblables à ceux que nous avons employés pour démontrer le théorème VI du Chapitre VI (§ IV),

Il est essentiel de remarquer que l’équation (9) a lieu seulement pour des valeurs entières de n égales ou supérieures à m, et qu’elle doit être remplacée, lorsqu’on suppose n<m, par l’une des formules (8). De plus, comme l’équation (9), étant linéaire par rapport aux constantes

donnera pour la première de ces constantes une fonction linéaire de toutes les autres, il en résulte que, dans la série

considérée à partir du terme amxm, le coefficient d’une puissance quelconque de x s’exprimera en fonction linéaire des coefficients des puissances inférieures pris consécutivement et en nombre égal à m. Cette série sera donc l’une de celles que nous avons nommées récurrentes.

Parmi les diverses formules particulières qu’on peut déduire de l’équation (3), il est bon de remarquer celles qui correspondent aux deux suppositions m=1, m=2. On trouve, dans la première hypothèse.

et, dans la seconde,

Les deux formules précédentes, dont la première détermine la somme d’une progression géométrique, subsistent, ainsi que l’équation (3), toutes les fois que le module de x est inférieur au module de a.

on obtient la suivante

qui a pour second membre la somme de la série (2) (§ 1), et suppose le module de x inférieur à l’unité.

Considérons maintenant une fraction rationnelle quelconque

f(x),F⁡(x) étant deux fonctions entières de la variable x. Représentons par a,b,c,… les diverses racines de l’équation

par m′ le nombre des racines égales à a, par m″ le nombre des racines égales à b, par m‴ le nombre des racines égales à c,…, et par k le coefficient de la plus haute puissance de x dans le polynôme F⁡(x), en sorte qu’on ait

La méthode exposée dans le Chapitre précédent fournira, pour la décomposition de la fraction rationnelle f(x)F⁡(x) en fractions simples, une équation de la forme

A,A1,…,B,B1,…,C,C1,…, etc., désignant des constantes déterminées, et R une fonction entière de x qui s’évanouira lorsque le degré du polynôme f(x) sera inférieur à celui du polynôme F⁡(x). Cela posé, concevons que le module de la variable x soit inférieur aux modules des diverses racines a,b,c,…, et par conséquent au plus petit de ces modules. On pourra développer chacune des fractions simples que renferme le second membre de l’équation (17) en une série convergente ordonnée suivant les puissances ascendantes de la variable x; puis, en ajoutant les développements ainsi formés au polynôme R, on obtiendra une nouvelle série convergente toujours ordonnée suivant les puissances ascendantes de x, et dont la somme sera équivalente à la fraction rationnelle f(x)F⁡(x). Soit

la nouvelle série dont il est ici question. La formule

subsistera toutes les fois que cette nouvelle série sera convergente, c’est-à-dire toutes les fois que le module de la variable x sera inférieur au plus petit des nombres qui servent de modules aux racines de l’équation (15). J’ajoute que la série (18) sera toujours une série récurrente. C’est ce que l’on prouvera aisément ainsi qu’il suit.

Désignons par m la somme des nombres entiers m′,m″,m‴,…, ou, ce qui revient au même, le degré du polynôme F⁡(x), et faisons, en conséquence,

k,l,ldots,p,q représentant des constantes réelles ou imaginaires. L’équation (19) deviendra

Après l’avoir mise sous la forme

Cette dernière formule devant subsister tant que le module de la variable x est inférieur aux modules des constantes a,b,c,…, on démontrera, par des raisonnements semblables à ceux dont nous avons fait usage pour établir le théorème VI du Chapitre VI (§ IV), que les coefficients des puissances semblables de x dans les deux membres sont nécessairement égaux entre eux. Il en résulte : 1o que les coefficients des diverses puissances de x dans les différents termes du polynôme f(x) sont respectivement égaux aux coefficients des mêmes puissances dans la série dont la somme constitue le second membre de l’équation (23) ; 2o que dans cette série les coefficients des puissances dont l’exposant surpasse le degré du polynôme f(x) se réduisent à zéro. D’ailleurs, si l’on considère un terme de la série dans lequel l’exposant n de la variable x surpasse le degré du polynôme f(x), et soit en même temps égal ou supérieur à m, ce terme sera de la forme

Donc, toutes les fois que la valeur de n, étant supérieure au degré du polynôme f(x), sera de plus égale ou supérieure au degré m du polynôme F⁡(x), les coefficients

se trouveront assujettis à l’équation linéaire

et par suite, pour une semblable valeur de n, le coefficient an de la puissance xn s’exprimera en fonction linéaire de ceux des puissances inférieures prises consécutivement au nombre de m. La série (18) sera donc l’une de celles que l’on nomme récurrentes. Son échelle de relation se composera des constantes

respectivement égales aux coefficients des diverses puissances de x dans le polynôme F⁡(x).

Parmi les séries qui représentent les développements des fractions renfermées dans le second membre de la formule (17), et qui sont toutes convergentes dans le cas où le module de la variable x reste inférieur aux modules des diverses racines de l’équation (15), l’une au moins deviendrait divergente si le module de la variable venait à surpasser celui de quelque racine. Par suite, la série (18), toujours convergente dans le premier cas, sera divergente dans le second. D’autre part, si l’on fait croître indéfiniment le nombre entier n, et si l’on désigne par ρn le module du coefficient an dans la série (18), cette série sera convergente ou divergente (voir le § I) suivant que le module de x sera inférieur ou supérieur à la plus petite des limites de (ρn)−1n. Comme les deux règles de convergence que nous venons d’énoncer doivent nécessairement s’accorder entre elles, on peut conclure que le plus petit des modules qui correspondent aux racines de l’équation (15) est précisément égal à la plus petite des limites de l’expression (ρn)−1n.

Lorsque les deux fonctions f(x),F⁡(x) sont réelles, le coefficient an l’est aussi, et son module ρn ne diffère pas de sa valeur numérique. Si dans la même hypothèse l’équation F⁡(x)=0 n’a que des racines réelles, la racine qui aura la plus petite valeur numérique sera, d’après ce qu’on vient de dire, égale (au signe près) à la plus petite des limites de (ρn)−1n. Enfin, si le rapport ρnρn+1 converge vers une limite fixe, on pourra la substituer (Chap. II, § III, théorème II) à la limite cherchée de l’expression (ρ)−1n. Cette remarque conduit à la règle qu’a donnée Daniel Bernoulli pour déterminer numériquement la plus petite (abstraction faite du signe) de toutes les quantités qui représentent les racines supposées réelles d’une équation algébrique.

Lorsqu’une série ordonnée suivant les puissances ascendantes de la variable x est à la fois convergente et récurrente, elle a toujours pour somme une fraction rationnelle. En effet, soit

une semblable série, et supposons que, pour des valeurs de n supérieures à une certaine limite, le coefficient an de la puissance xn soit déterminé, en fonction linéaire des coefficients des puissances inférieures pris en nombre égal à n, par une équation de la forme

en sorte que les constantes

forment l’échelle de relation de la série. Si l’on multiplie la somme de cette série, savoir

par le polynome

le produit obtenu sera la somme d’une nouvelle série dans laquelle le coefficient de xn, calculé comme dans le Chapitre VI (§ IV, théorème V), s’évanouira pour des valeurs de n supérieures à la limite assignée. En d’autres termes, le produit dont il est question sera un nouveau polynòme d’un degré marqué par cette limite. Si l’on désigne ce nouveau polynome par f(x), on aura

Donc toute série qui, ordonnée suivant les puissances ascendantes et entières de la variable x, est à la fois convergente et récurrente, a pour somme une fraction rationnelle, dont le dénominateur est un polynome dans lequel les puissances successives de x ont pour coefficients les différents termes de l’échelle de relation de la série.

Lorsque pour faire connaître une série récurrente on donne seulement ses premiers termes et l’échelle de relation qui sert à déduire des premiers termes tous ceux qui les suivent, on détermine sans peine, à l’aide de la méthode que nous venons d’indiquer, la fraction rationnelle qui représente la somme de la série dans le cas où elle demeure convergente. Cette fraction rationnelle étant calculée, on pourra lui substituer une somme de fractions simples augmentée, s’il y a lieu, d’une fonction entière de la variable x; et, si l’on cherche ensuite les séries récurrentes qui, pour des valeurs de x convenablement choisies, expriment les développements des fractions simples dont il s’agit, on obtiendra, en ajoutant les termes généraux de ces mêmes séries, le terme général de la série proposée.

‌

## Note I

### NOTES.

#### NOTE I. SUR LA THÉORIE DES QUANTITÉS POSITIVES ET NÉGATIVES.

On a beaucoup disputé sur la nature des quantités positives ou négatives, et l’on a donné à ce sujet diverses théories. Celle que nous avons adoptée (voir les Préliminaires, pages 2 et 3) nous paraît la plus propre à éclaircir toutes les difficultés. Nous allons d’abord la rappeler en peu de mots. Nous montrerons ensuite comment l’on en déduit la règle des signes.

De même qu’on voit l’idée de nombre naître de la mesure des grandeurs, de même on acquiert l’idée de quantité (positive ou négative) lorsque l’on considère chaque grandeur d’une espèce donnée comme devant servir à l’accroissement ou à la diminution d’une autre grandeur fixe de même espèce. Pour indiquer cette destination, on représente les grandeurs qui doivent servir d’accroissements par des nombres précédés du signe +, et les grandeurs qui doivent servir de diminutions par des nombres précédés du signe −. Cela posé, les signes + ou − placés devant les nombres peuvent être comparés, suivant la remarque qui en a été faite, à des adjectifs placés auprès de leurs substantifs. On désigne les nombres précédés du signe + sous le nom de quantités positives, et les nombres précédés du signe − sous le nom de quantités négatives. Enfin, l’on est convenu de ranger les nombres absolus qui ne sont précédés d’aucun signe dans la classe des quantités positives ; et c’est pour cette raison qu’on se dispense quelquefois d’écrire le signe + devant les nombres qui doivent représenter des quantités de cette espèce.

En Arithmétique, on opère toujours sur des nombres dont la valeur particulière est connue, et qui sont par conséquent donnés en chiffres ; tandis que dans l’Algèbre, où l’on considère les propriétés générales des nombres,

on représente ordinairement ces mêmes nombres par des lettres. Une quantité se trouve alors exprimée par une lettre précédée du signe + ou −. Au reste, rien n’empêche de représenter les quantités par de simples lettres aussi bien que les nombres. C’est un artifice qui augmente les ressources de l’Analyse ; mais, lorsqu’on veut en faire usage, il est nécessaire d’avoir égard aux conventions suivantes.

Comme, dans le cas où la lettre A représente un nombre, on peut, d’après ce qui a été dit ci-dessus, désigner la quantité positive dont la valeur numérique est égale à A, soit par +A, soit par A seulement, tandis que −A désigne la quantité opposée, c’est-à-dire la quantité négative dont A est la valeur numérique : ainsi, dans le cas où la lettre a représente une quantité, on regarde comme synonymes les deux expressions a et +a, et l’on désigne par −a la quantité opposée.

D’après ces conventions, si l’on représente par A soit un nombre, soit une quantité quelconque, et que l’on fasse a=+A,b=−A, on aura

Si dans les quatre dernières équations on remet pour a et b leurs valeurs entre parenthèses, on obtiendra les formules

Théorème I. — Le produit de deux signes semblables est toujours +, et le produit de deux signes opposés est toujours −.

Il suit encore des mêmes équations que le produit de deux signes, lorsque l’un des deux est +, reste égal à l’autre. Si donc on a plusieurs signes à multiplier entre eux, on pourra faire abstraction de tous les signes +. De cette remarque on déduit facilement les propositions suivantes :

Théorème II. — Si l'on multiplie plusieurs signes les uns par les autres Théorèmedans un ordre quelconque, le produit sera toujours +, lorsque les signes − seront en nombre pair, et le produit sera −, dans le cas contraire.

Théorème III. — Le produit de tant de signes que l’on voudra reste le même, dans quelque ordre qu’on les multiplie.

Une conséquence immédiate des définitions qui précèdent, c’est que la multiplication des signes n’a aucun rapport avec la multiplication des nombres. Mais on n’en sera point étonné, si l’on observe que la notion du produit de deux signes se présente dès les premiers pas que l’on fait en Analyse, puisque dans l’addition ou la soustraction d’un monôme on multiplie réellement le signe de ce monôme par le signe + ou −.

En partant des principes que nous venons d’établir, on lèvera facilement toutes les difficultés que peut offrir l’emploi des signes + et − dans les opérations de l’Algèbre et de la Trigonométrie. Seulement il faudra distinguer avec soin les opérations relatives aux nombres de celles qui se rapportent aux quantités positives ou négatives. On devra surtout s’attacher à fixer d’une manière précise le but des unes et des autres, à définir leurs résultats et à en montrer les propriétés principales. C’est ce que nous allons essayer de faire en peu de mots, pour les diverses opérations que l’on a coutume d’exécuter.

##### ADDITION ET SOUSTRACTION.

Sommes et différences des nombres. — Ajouter au nombre A le nombre B ou, en d’autres termes, faire subir au nombre A l’accroissement +B, c’est ce qu’on appelle faire une addition arithmétique. Le résultat de cette opération s’appelle somme. On l’indique en plaçant à la suite du nombre A son accroissement +B, ainsi qu’il suit : A+B On ne démontre pas, mais on admet comme évident que la somme de plusieurs nombres reste la même dans quelque ordre qu’on les ajoute. C’est un axiome fondamental sur lequel reposent l’Arithmétique, l’Algèbre et toutes les sciences de calcul.

La soustraction arithmétique est l’inverse de l’addition. Elle consiste à retrancher d’un premier nombre A un second nombre B, c’est-à-dire à chercher un troisième nombre C qui, ajouté au second, reproduise le premier. C’est là aussi ce qu’on appelle faire subir au nombre A la diminution −A. Le résultat de cette opération se nomme différence. On l’indique en plaçant à la suite du nombre A la diminution −B, ainsi qu’il suit : A−B Quelquefois on désigne la différence A−B sous le nom d’excès, ou de reste, ou de rapport arithmétique entre les deux nombres A et B.

Sommes et différences des quantités. — Nous avons expliqué dans les préliminaires ce que c’est qu’ajouter deux quantités entre elles. En ajoutant plusieurs quantités les unes aux autres, on obtient ce qu’on appelle leur somme. Il est facile de démontrer, en s’appuyant sur l’axiome relatif à l’addition des nombres, la proposition suivante :

Théorème IV. — La somme de plusieurs quantités reste la même, dans quelque ordre qu’on les ajoute.

On indique la somme unique de plusieurs quantités par la simple juxtaposition des lettres qui représentent soit leurs valeurs numériques, soit les quantités elles-mêmes, chaque lettre étant précédée du signe qu’elle doit avoir pour rester ou devenir propre à exprimer la quantité correspondante. Les différentes lettres peuvent d’ailleurs être disposées dans un ordre quelconque, et il est permis de supprimer le signe + devant la première lettre. Considérons, par exemple, les quantités a,b,c,…,−f,−g,,−h,…. Leur somme pourra être représentée par l’expression a−f−g+b−h+c+⋯. Dans une semblable expression, chacune des quantités a,b,c,…,−f,−g,,−h,…. est ce qu’on appelle un monôme. L’expression elle-même est un polynôme dont les monômes en question sont les différents termes.

Lorsqu’un polynôme renferme seulement deux, trois, quatre, ... termes, il prend le nom de binôme, trinôme, quadrinôme, ....

On prouve aisément que deux polynômes dont tous les termes sont égaux et de signes contraires représentent deux quantités opposées.

La différence entre une première quantité et une seconde, c’est une troisième quantité qui, ajoutée à la seconde, reproduit la première. En parlant de cette définition, on démontre que, pour soustraire d’une première quan- tité a une seconde quantité b, il suffit d’ajouter à la première la quantité opposée à b, c’est-à-dire −b. On en conclut que la différence des deux quantités a et b doit être représentée par a−b,

Nota. — La soustraction étant l’inverse de l’addition peut toujours s’indiquer de deux manières. Ainsi, par exemple, pour exprimer que la quantité c est la différence des deux quantités a et b, on peut écrire indifféremment a−b=coua=b+c.

Produits et quotients des nombres. — Multiplier le nombre A par le nombre B, c’est opérer sur le nombre A précisément comme on opère sur l’unité pour obtenir B. Le résultat de cette opération est ce qu’on appelle le produit de A par B. Pour bien comprendre la définition précédente de la multiplication, il faut distinguer différents cas suivant l’espèce du nombre B. Or ce nombre peut être tantôt rationnel, c’est-à-dire entier ou fractionnaire, tantôt irrationnel, c’est-à-dire non rationnel.

Lorsque B est un nombre entier, il suffit, pour obtenir B, d’ajouter l’unité plusieurs fois de suite à elle-même. Il faudra donc alors, pour former le produit de A par B, ajouter le nombre A à lui-même un pareil nombre de fois, c’est-à-dire faire la somme d’autant de nombres égaux à A qu’il y a d’unités dans B.

Lorsque B est une fraction qui a pour numérateur m et pour dénominateur n, l’opération par laquelle on parvient au nombre B consiste à partager l’unité en n parties égales et à répéter m fois le résultat trouvé. On obtiendra donc alors le produit de A par B, en partageant le nombre A en n parties égales, et répétant l’une de ces parties m fois.

Lorsque B est un nombre irrationnel, on peut en obtenir en nombres rationnels des valeurs de plus en plus approchées. On fait voir aisément que dans la même hypothèse le produit de A par les nombres rationnels dont il s’agit s’approche de plus en plus d’une certaine limite. Cette limite sera le produit de A par B. Si l’on suppose, par exemple, B=0, on trouvera une limite nulle, et l’on en conclura que le produit d’un nombre quelconque par zéro s’évanouit.

Dans la multiplication de A par B, le nombre A s’appelle multiplicande, et le nombre B multiplicateur. Ces deux nombres sont aussi désignés conjointement sous le nom de facteurs du produit.

Pour indiquer le produit de A par B, on emploie indifféremment l’une des trois notations suivantes :

Le produit de plusieurs nombres reste le même dans quelque ordre qu’on les multiplie. Cette proposition, lorsqu’il s’agit de deux ou trois facteurs entiers seulement, se déduit de l’axiome relatif à l’addition des nombres. On peut ensuite la démontrer successivement : 1° pour deux ou trois facteurs rationnels ; 2° pour deux ou trois facteurs irrationnels ; 3° enfin pour un nombre quelconque de facteurs rationnels ou irrationnels.

Diviser le nombre A par le nombre B, c’est chercher un troisième nombre dont le produit par B soit égal à A. L’opération par laquelle on y parvient s’appelle division, et le résultat de cette opération quotient. De plus, le nombre A prend le nom de dividende, et le nombre B celui de diviseur.

Pour indiquer le quotient de A par B, on emploie à volonté l’une des deux notations suivantes :

Quelquefois on désigne le quotient A:B sous le nom de rapport ou raison géométrique des deux nombres A et B.

L’égalité de deux rapports géométriques A:B, C:D ou, en d’autres termes, l’équation

est ce qu’on appelle une proportion géométrique. Ordinairement au lieu du signe = on emploie le suivant :: qui a la même valeur, et l’on écrit

Nota. — Lorsque B est un nombre entier, diviser A par B, c’est, d’après la définition, chercher un nombre qui, répété B fois, reproduise A. C’est donc partager le nombre A en autant de parties égales qu’il y a d’unités dans B. On conclut facilement de cette remarque que, si m et n désignent deux nombres entiers, la nième partie de l’unité devra être représentée par

et la fraction, qui a pour numérateur m et pour dénominateur n, par m×1n. Telle est, en effet, la notation par laquelle on doit naturellement désigner la fraction dont il s’agit. Mais, comme on prouve aisément que le produit m×1n est équivalent au quotient de m par n, c’est-à-dire à mn il en résulte que la même fraction peut être représentée plus simplement par la notation mn.

Produits et quotients des quantités. — Le produit d’une première quantité par une seconde est une troisième quantité qui a pour valeur numérique le produit des valeurs numériques des deux autres, et pour signe le produit de leurs signes. Multiplier deux quantités l’une par l’autre, c’est former leur produit. L’une des deux quantités s’appelle multiplicateur, l’autre multiplicande, et toutes les deux conjointement facteurs du produit.

Ces définitions étant admises, on établira facilement la proposition suivante :

Théorème V. — Le produit de plusieurs quantités reste le même, dans quelque ordre qu’on les multiplie.

Pour démontrer cette proposition, il suffit de combiner la proposition semblable relative aux nombres avec le théorème III relatif aux signes (voir ci-dessus, page 335).

Diviser une première quantité par une seconde, c’est chercher une troisième quantité qui, multipliée par la seconde, reproduise la première. L’opération par laquelle on y parvient s’appelle division ; la première quantité dividende, la seconde diviseur, et le résultat de l’opération quotient. Quelquefois on désigne le quotient sous le nom de rapport ou raison géométrique des deux quantités données. En partant des définitions précédentes, on prouve facilement que le quotient de deux quantités a pour valeur numérique le quotient de leurs valeurs numériques, et pour signe le produit de leurs signes.

La multiplication et la division des quantités s’indiquent tout comme la multiplication et la division des nombres.

Nous dirons que deux quantités sont inverses l’une de l’autre lorsque le produit de ces deux quantités sera l’unité. D’après cette définition, la quantité a aura pour inverse 1a et réciproquement.

On a remarqué plus haut que ce qu’on appelle fraction en Arithmétique est égal au rapport ou quotient de deux nombres entiers. En Algèbre, on désigne aussi sous le nom de fraction le rapport ou quotient de deux quantités quelconques. Si donc a et b représentent deux quantités, leur rapport ab sera une fraction algébrique.

Nous observerons encore que la division, étant une opération inverse de la multiplication, peut toujours s’indiquer de deux manières. Ainsi, par exemple, pour exprimer que la quantité c est le quotient de deux quantités a et b, on peut écrire indifféremment ab=coua=bc

Les produits et quotients de nombres et de quantités jouissent de propriétés générales auxquelles on a souvent recours. Nous avons déjà parlé de celle qu’a tout produit de rester le même, dans quelque ordre que l’on multiplie ses facteurs. D’autres propriétés non moins remarquables se trouvent comprises dans les formules que je vais écrire.

Soient a,b,c,…,k,a′,b′,…,a″,b″,…,… plusieurs suites de quantités positives ou négatives. On aura, pour toutes les valeurs possibles de ces mêmes quantités,

la troisième formule : 1o que les fractions

sont égales entre elles, a,b,k désignant des quantités quelconques ; 2o que la fraction ab pour inverse ba ; 3o que, pour diviser une quantité k par une autre quantité a, il suffit de multiplier k par la quantité inverse de a, c'est-à-dire par 1a.

Puissances et racines des nombres. Exposants positifs. — Élever le nombre A à la puissance marquée par le nombre B, c’est chercher un troisième nombre qui soit formé de A par la multiplication, comme B est formé de l’unité par l’addition. Le résultat de cette opération faite sur le nombre A est ce qu’on appelle sa puissance du degré B. Pour bien concevoir la définition précédente de l’élévation aux puissances, il faut distinguer trois cas, suivant que le nombre B est entier, fractionnaire ou irrationnel.

Lorsque B désigne un nombre entier, ce nombre est la somme de plusieurs unités. La puissance de A, du degré B, doit donc alors être le produit d’autant de facteurs égaux à A qu’il y a d’unités dans B.

Lorsque B représente une fraction mn (m et n étant deux nombres entiers), il faut, pour obtenir cette fraction : 1o chercher un nombre qui, répété n fois, reproduise l’unité ; 2o répéter m fois le nombre dont il s’agit. Il faudra donc alors, pour obtenir la puissance de A, du degré mn : 1° chercher un nombre tel que la multiplication de n facteurs égaux à ce nombre reproduise A ; 2° former un produit de m facteurs égaux à ce même nombre. Quand on suppose en particulier m=1, la puissance de A que l’on considère se réduit à celle du degré 1n et se trouve déterminée par la seule condition que le nombre A soit équivalent au produit de n facteurs égaux à cette m puissance.

Lorsque B est un nombre irrationnel, on peut en obtenir en nombres rationnels des valeurs de plus en plus rapprochées. On prouve facilement que dans la même hypothèse les puissances de A, marquées par les nombres rationnels dont il s’agit, s’approchent de plus en plus d’une certaine limite. Cette limite est la puissance de A du degré B.

Dans l’élévation du nombre A à la puissance du degré B, le nombre A s’appelle racine, et le nombre B, qui marque le degré de la puissance, exposant. Pour représenter la puissance de A du degré B, on se sert de la notation suivante

D’après les définitions qui précèdent, la première puissance d’un nombre n’est autre chose que ce nombre lui-même. Sa seconde puissance est le produit de deux facteurs égaux à ce nombre, sa troisième de trois semblables facteurs, et ainsi de suite. Des considérations géométriques ont conduit à désigner la seconde puissance sous le nom de carré, et la troisième sous le nom de cube. Quant à la puissance du degré zéro, elle sera la limite vers laquelle converge la puissance du degré B, tandis que le nombre B décroît indéfiniment. Il est aisé de faire voir que cette limite se réduit à l’unité ; d’où il résulte qu’on a, en général,

Nous supposons toutefois que la valeur du nombre A reste finie et diffère de zéro.

Extraire du nombre A la racine marquée par le nombre B, c’est chercher un troisième nombre qui, élevé à la puissance du degré B, reproduise A. L’opération par laquelle on y parvient s’appelle extraction, et le résultat de l’opération est la racine de A du degré B. Le nombre B, qui marque le degré de la racine, se nomme indice. Pour la représenter, on se sert de la notation suivante :

Les racines du second et du troisième degré sont ordinairement désignées sous le nom de racines carrées et cubiques. Lorsqu’il s’agit d’une racine carrée, on se dispense presque toujours d’écrire au-dessus du signe √ l’indice 2 de cette racine. Ainsi les deux notations A2,A doivent être considérées comme équivalentes.

Nota. — L’extraction des racines des nombres, étant l’inverse de leur élévation aux puissances, peut toujours être indiquée de deux manières. \mathrm{A}insi, par exemple, pour exprimer le nombre C est égal à la racine, de A, du degré B, on peut écrire à volonté A=CBouC=AB

Remarquons encore qu’en vertu des définitions, si l’on désigne par n un nombre entier quelconque, An sera un nombre tel que la multiplication de n facteurs égaux à ce nombre reproduise A. En d’autres termes, on aura (A1n)n=A d’où l’on conclura A1n=An Ainsi, lorsque n est un nombre entier, la puissance de A, du degré 1n et la racine nième de A sont des expressions équivalentes. On prouve facilement qu’il en est de même dans le cas où l’on remplace le nombre entier n par un nombre quelconque.

Puissances des nombres. Exposants négatifs. — Élever le nombre A à la puissance marquée par l'exposant négatif −B, c’est diviser l’unité par AB. La valeur de l’expression A−B se trouve donc déterminée par l’équation A−B=1AB, qu’on peut aussi mettre sous la forme ABA−B=1. Par suite, si l’on élève un même nombre à deux puissances marquées par deux quantités opposées, on obtiendra pour résultats deux quantités positives inverses l’une de l’autre.

Puissances et racines réelles des quantités. — Si, dans les définitions que nous avons données des puissances et racines des nombres correspondantes à des exposants, ou entiers, ou fractionnaires, on substitue le mot de quantités à celui de nombres, on obtiendra les définitions suivantes pour les puissances et racines réelles des quantités.

Élever la quantité a à la puissance réelle du degré m, m étant un nombre entier, c’est former le produit d’autant de facteurs égaux à a qu’il va d’unités dans m.

Élever la quantité a à la puissance réelle du degré mn, m et n étant deux nombres entiers, c’est, en supposant, pour éviter toute incertitude, la fraction mn réduite à sa plus simple expression, former un produit de m facteurs égaux et tellement choisis que la nième puissance de chacun d’eux soit équivalente à la quantité a.

Extraire de la quantité a la racine réelle du degré m ou mn, c’est chercher une nouvelle quantité qui, élevée à la puissance réelle du degré m ou mn reproduise a. D’après cette définition, la nème racine réelle d’une quantité est évidemment la même chose que sa puissance réelle du degré 1n. De plus, on prouvera facilement que la racine du degré nm équivaut à la puissance du degré mn.

Enfin, élever la quantité a à la puissance réelle du degré −m ou −mn c’est diviser l’unité par cette même quantité a élevée à la puissance réelle du degré m ou mn

Dans les opérations dont on vient de parler, le nombre ou la quantité qui marque le degré d’une puissance réelle de a s’appelle l’exposant de cette puissance, tandis que le nombre qui marque le degré d’une racine réelle se nomme l’indice de cette racine.

Toute puissance de a qui correspond à un exposant dont la valeur numérique est entière, c’est-à-dire à un exposant de la forme +m ou −m, m représentant un nombre entier, admet une valeur unique et réelle que l’on désigne par la notation amoua−m

Quant aux racines, et quant aux puissances dont la valeur numérique est fractionnaire, elles peuvent admettre ou deux valeurs réelles, ou une seule valeur réelle, ou n’en admettre aucune. Les valeurs réelles dont il est ici question sont nécessairement des quantités positives ou des quantités négatives. Mais, outre ces quantités, on emploie encore en Algèbre des symboles qui, n’ayant aucune signification par eux-mêmes, reçoivent néanmoins, à cause de leurs propriétés, les noms de puissances et de racines. Ces symboles sont du nombre des expressions algébriques auxquelles on a donné le nom d’imaginaires, par opposition à celui d´expressions réelles, qui ne s’applique jamais qu’à des nombres ou à des quantités.

Cela posé, il résulte des principes établis dans le Chapitre VII que la racine nième d’une quantité quelconque a et ses puissances des degrés mn, −mn, n étant un nombre entier et mn une fraction irréductible, admettent chacune n valeurs distinctes réelles ou imaginaires. Conformément aux notations adoptées dans le même Chapitre, on désignera l’une quelconque de ces valeurs, s’il s’agit de la racine nième par la notation an=((a))1n, et, s’il s’agit de la puissance qui a pour exposant mn ou −mn, par la notation

Ajoutons que l’expression ((a))1n est comprise comme cas particulier dans l’expression plus générale ((a))mn, et que, en appelant A la valeur numérique de a, on trouvera pour les valeurs réelles des deux expressions

((a))mn,((a))−mn:

1o Si n désigne un nombre impair,

2o Si n désigne un nombre pair,

Si l’on fait varier la fraction mn de manière qu’elle s’approche indéfiniment d’un nombre irrationnel B, le dénominateur n croissant alors au delà de toute limite assignable, il en sera de même du nombre des valeurs imaginaires qu’obtiendra chacune des expressions ((a))mn,((a))−mn Par suite on ne peut admettre dans le calcul les notations ((a))B,((a))−B si l’on fait b=±B, la notation ((a))b à moins de considérer une semblable notation comme propre à représenter une infinité d’expressions imaginaires. Pour éviter cet inconvénient, nous n’emploierons jamais l’expression algébrique ((a))b dans le cas où la valeur numérique de b sera irrationnelle. Seulement, dans cette hypothèse, lorsque a obtiendra une valeur positive +A, on pourra faire usage de la notation

que l’on devra considérer comme équivalente à

+Ab (voir Chapitre VII, § IV).

Les puissances de nombres et de quantités jouissent de plusieurs propriétés remarquables qu’il est facile de démontrer. Nous citerons entre autres celles qui se trouvent comprises dans les formules que je vais écrire.

Soient a,a′,a″,…, b,b′,b″,… des quantités quelconques positives ou négatives ; A,A′,A″,… des nombres quelconques, et m,m′,m″,… des nombres entiers. On aura

Les formules (3) et (4) donnent lieu à une foule de conséquences, parmi lesquelles nous nous contenterons d’indiquer la suivante. On lire de la seconde des formules (3) Ab(1A)b=1b=1 et l’on en conclut (1A)b=1Ab

Donc, si l’on élève deux quantités positives inverses l’une de l’autre à une même puissance, les résultats seront encore deux quantités inverses.

Lorsque dans l’expression Ax on regarde le nombre A comme fixe, et la quantité x ; comme variable, la puissance Ax prend le nom d'exponentielle. Si, dans la même hypothèse, on a, pour une valeur particulière de x, Ax=B, cette valeur particulière sera ce qu’on appelle le logarithme du nombre B dans le système dont la base est A. On indique ce logarithme en plaçant devant le nombre la lettre initiale l ou L, ainsi qu’il suit lBouL⁡B. Toutefois, comme une semblable notation ne fait pas connaître la base du système de logarithmes auquel elle se rapporte, il est indispensable d’énoncer dans le discours la valeur de cette base. Cela posé, si l’on se sert de la caractéristique L pour désigner les logarithmes pris dans le système dont la base est A, l’équation Ax=B entraînera la suivante x=L⁡B.

Quelquefois, lorsqu’on doit traiter en mme temps des logarithmes pris dans différents systèmes, on distingue les uns des autres à l’aide d’un ou plusieurs accents placés à la droite de la lettre L, et l’on désigne en conséquence par cette lettre dépourvue d’accents les logarithmes d’un premier système, par la même lettre suivie d’un seul accent les logarithmes d’un second système, etc.

En s’appuyant sur les définitions qui précèdent et sur les propriétés générales des puissances des nombres, on reconnaîtra facilement : 1o que l’unité a zéro pour logarithme dans tous les systèmes ; 2o que dans tout système de logarithmes dont la base surpasse l’unité, tout nombre supérieur à l’unité a un logarithme positif, et tout nombre inférieur à l’unité un logarithme négatif ; 3o que dans tout système de logarithmes dont la base est au-dessous de l’unité, tout nombre inférieur à l’unité a un logarithme positif, et tout nombre supérieur à l’unité un logarithme négatif ; 4o enfin que, dans deux systèmes dont les bases sont inverses l’une de l’autre, les logarithmes d’un même nombre sont égaux et de signes contraires. De plus, on démontrera sans peine les formules qui établissent les propriétés principales des logarithmes, et parmi lesquelles on doit remarquer celles que je vais écrire.

Si l’on désigne par B,B′,B″,…,C des nombres quelconques, par les caractéristiques L⁡,L′⁡ des logarithmes pris dans deux systèmes différents dont les bases soient A,A′, et par k une quantité quelconque positive ou négative, on aura

L⁡B+L⁡1B=L⁡1=0 et, par suite, L⁡1B=−L⁡B, d’où il résulte que deux quantités positives inverses l’une de l’autre ont des logarithmes égaux et de signes contraires. Ajoutons que la quatrième formule peut facilement se déduire de la seconde. En effet, supposons que la quantité k représente le logarithme du nombre C dans le système dont la base est B. On aura C=Bk et, par suite, L⁡C=kL⁡B,L′⁡C=kL′⁡B d’où l’on conclura immédiatement L⁡CL⁡B=L′⁡CL′⁡B=k On peut remarquer encore que, si l’on prend B=A, on tirera de la quatrième formule, à cause de L⁡A=1, L′⁡C=L′⁡A.L⁡C, ou, en faisant, pour abréger, L′⁡A=μ, L′⁡C=μL⁡C. Ainsi, pour passer du système de logarithmes dont la base est A à celui dont la base est A′, il suffit de multiplier les logarithmes pris dans le premier système par un certain coefficient μ égal au logarithme de A pris dans le second système.

Les logarithmes dont nous venons de parler sont ceux qu’on nomme logarithmes réels, parce qu’ils se réduisent toujours à des quantités positives ou négatives. Mais, outre ces quantités, il existe des expressions imaginaires qui ont également reçu, à cause de leurs propriétés, le nom de logarithmes. Nous renvoyons sur ce sujet au Chapitre IX, dans lequel nous avons exposé la théorie des logarithmes imaginaires.

Nous avons remarqué dans les Préliminaires qu’une longueur comptée sur une ligne droite ou courbe peut être représentée tantôt par un nombre, tantôt par une quantité, suivant qu’on a simplement égard à la mesure de cette longueur, ou qu’on la considère comme devant être portée sur la ligne donnée dans un sens ou dans un autre, à partir d’un point fixe que l’on nomme origine, pour servir soit à l’augmentation, soit à la diminution d’une autre longueur constante aboutissant à ce point. Nous avons ajouté que, dans un cercle dont le plan est supposé vertical, on fixe ordinairement l’origine des arcs à l’extrémité du rayon tiré horizontalement de gauche à droite, et que, à partir de cette origine, les arcs se comptent positivement ou négativement suivant que, pour les décrire, on commence par s’élever au-dessus d’elle ou par s’abaisser au-dessous. Enfin, nous avons indiqué les origines de plusieurs lignes trigonométriques qui correspondent à ces mêmes arcs dans le cas où le rayon du cercle se réduit à l’unité. Nous allons revenir un instant sur cet objet et compléter les notions qui s’y rapportent.

D’abord on établira facilement, à l’égard des longueurs comptées sur une même ligne droite ou courbe à partir d’une origine donnée, les propositions suivantes :

Théorème VI. — Soient a,b,c,… des quantités quelconques positives ou négatives. Pour obtenir sur une ligne droite ou courbe l’extrémité de la longueur a+b+c+… comptée à partir d’une origine donnée dans le sens déterminé par le signe de la quantité a+b+c+…, il suffira de porter sur cette ligne : 1o la longueur a à partir de l'origine, dans le sens déterminé par le signe de a; 2o la longueur b à partir de l’extrémité de a, dans le sens déterminé par le signe de b; 3o la longueur c à partir de l’extrémité de b, dans le sens déterminé par le signe de c, et ainsi de suite.

Théorème VII. — Soient a et b deux quantités quelconques. Supposons de plus que l’on porte sur une ligne droite ou courbe et à partir d’une origine donnée : 1o une longueur égale à la valeur numérique de a, dans le sens déterminé par le signe de a ; 2o une longueur égale à la valeur numérique de b, dans le sens déterminé par le signe de b. Pour passer de l’extrémité de la première longueur à celle de la seconde, ou réciproquement, en suivant la ligne que l’on considère, il suffira de parcourir une troisième longueur égale à la valeur numérique de la différence a−b.

Théorème VIII. — Les mêmes choses étant posées que dans le théorème précédent, l’extrémité de la longueur représentée par a+b2 sera sur la ligne donnée un point situé à distances égales des extrémités des longueurs a et b (les distances étant comptées sur la ligne elle-même).

Appliquons maintenant ces théorèmes aux arcs mesurés sur la circonférence d’un cercle dont le plan est vertical, et dont le rayon équivaut à l’unité, l’origine des arcs étant fixée à l’extrémité du rayon tiré horizontalement de gauche à droite. Si l’on désigne par π, suivant l’usage, le rapport de la circonférence au diamètre, le diamètre étant égal à 2, la circonférence entière se trouvera exprimée par le nombre 2π, la moitié de la circonférence par le nombre π, et le quart par π2 Si, de plus, on désigne par a un arc quelconque positif ou négatif, on conclura du théorème VI que, pour obtenir l’extrémité de l’arc a+2mπoua−2mπ (m étant un nombre entier), il faut porter sur la circonférence, à partir de l’extrémité de l’arc a, soit dans le sens des arcs positifs, soit dans le sens des arcs négatifs, une longueur égale à 2mπ, c’est-à-dire parcourir m fois la circonférence entière dans un sens ou dans l’autre, ce qui ramènera nécessairement au point d’où l’on était parti. Il en résulte que les extrémités des arcs aeta±2mπ coïncident.

On conclura également des théorèmes VI ou VII : 1o que les extrémités des arcs aeta±π comprennent entre elles un arc égal à r, et se confondent par conséquent avec les extrémités d’un même diamètre ; 2o que les extrémités des arcs aeta±π2 comprennent entre elles un quart de circonférence, en sorte qu’elles coïncident avec les extrémités de deux rayons perpendiculaires l’un à l’autre.

Enfin, on conclura du théorème VIII : 1o que les extrémités des arcs aetπ−a sont situées à égales distances de l’extrémité de l’arc π2, et par conséquent placées symétriquement de part et d’autre du diamètre vertical ; 2o que les extrémités des arcs aeta−π2 sont situées à égales distances de l’extrémité de l’arc π4. Les arcs π−aetπ2−a dont il est ici question, sont respectivement appelés le supplément et le complément de l’arc a. En d’autres termes, deux arcs représentés par deux quantités a et b sont suppléments ou compléments l’un de l’autre suivant que l’on a a+b=πoua+b=π2.

Puisque les angles au centre qui ont pour côté commun le rayon mené par l’origine des arcs croissent ou diminuent proportionnellement aux arcs qui leur servent de mesure, et que ces angles eux-mêmes peuvent être considérés comme les accroissements ou diminutions de l’un d’eux pris à volonté, rien ne s’oppose à ce qu’ils soient désignés par les mêmes quantités que les arcs. C’est une convention que l’on a effectivement, adoptée. On dit aussi que deux angles sont compléments ou suppléments l’un de l’autre, lorsque les arcs correspondants sont eux-mêmes compléments ou suppléments l’un de l’autre.

Passons maintenant à l’examen des lignes trigonométriques ; et, dans ce dessein, considérons un seul arc représenté par la quantité a. Si on le projette successivement : 1o sur le diamètre vertical ; 2o sur le diamètre horizontal, les deux projections seront ce qu’on appelle le sinus et le sinus verse de l’arc a. On peut observer que la première est en même temps la projection, sur le diamètre vertical, du rayon qui passe par l’extrémité de l’arc. Si l’on prolonge ce même rayon jusqu’à la rencontre de la tangente au cercle mené par l’origine des arcs, la partie de cette tangente interceptée entre l’origine et le point de rencontre sera ce qu’on appelle la tangente trigonométrique de l’arc a. Enfin la longueur comptée sur le rayon prolongé entre le centre et le point de rencontre sera la sécante de ce même arc.

Les cosinus et cosinus verse d’un arc, sa cotangente et sa cosécante ne sont autre chose que les sinus et sinus verse, la tangente et la sécante de son complément, et constituent, avec le sinus, le sinus verse, la tangente et la sécante de ce même arc, le système complet de ses lignes trigonométriques.

D’après ce qui a été dit ci-dessus, le sinus d’un arc se compte sur le diamètre vertical, le sinus verse sur le diamètre horizontal, la tangente sur la ligne qui touche le cercle à l’origine des arcs, et la sécante sur le diamètre mobile qui passe par l’extrémité de l’arc donné. De plus, les sinus et sécantes ont pour origine commune le centre du cercle, tandis que l’origine des tangentes et des sinus verses se confond avec celle des arcs. Enfin, on est généralement convenu de représenter par des quantités positives les lignes trigonométriques de l’arc a, dans le cas où cet arc est positif et moindre qu’un quart de circonférence ; d’où il suit que l’on doit compter positivement le sinus et la tangente de bas en haut, le sinus verse de droite à gauche, et la sécante dans le sens du rayon mené à l’extrémité de l’arc a.

En partant des principes que nous venons d’adopter, on reconnaîtra immédiatement que le sinus verse, et par suite le cosinus verse, sont toujours positifs ; et, de plus, on déterminera sans peine les signes qui doivent affecter les autres lignes trigonométriques d’un arc dont l’extrémité est donnée. Pour rendre cette détermination plus facile, on conçoit le cercle divisé en quatre parties égales par deux diamètres perpendiculaires entre eux, l’un horizontal, l’autre vertical ; et ces quatre parties sont respectivement désignées sous les noms de premier, second, troisième et quatrième quart de cercle. Les deux premiers quarts de cercle sont situés au-dessus du diamètre horizontal, savoir le premier à droite et le second à gauche. Les deux derniers sont situés au-dessous du même diamètre, savoir le troisième à gauche et le quatrième à droite. Cela posé, comme les extrémités de deux arcs, compléments l’un de l’autre, sont également distantes de l’extrémité de l’arc π4 on en conclura qu’elles sont placées symétriquement de part et d’autre du diamètre qui divise en deux parties égales le premier et le troisième quart de cercle. Si l’on cherche ensuite quels signes doivent être attribués aux diverses lignes trigonométriques d’un arc autres que le sinus verse et le cosinus verse, suivant que l’extrémité de cet arc tombe dans un quart de cercle ou dans un autre, on trouvera que ces signes sont respectivement

On peut remarquer à ce sujet que le signe de la tangente est toujours le produit du signe du sinus par le signe du cosinus.

Les considérations précédentes conduisent encore à reconnaître que le cosinus d’un arc se confond avec la projection du rayon qui passe par l’extrémité de cet arc sur le diamètre horizontal, et que sur ce même diamètre il doit être compté positivement de gauche à droite, à partir du centre pris pour origine ; que le cosinus verse peut être mesuré sur le diamètre vertical entre le point le plus élevé de la circonférence pris pour origine et l’extrémité du sinus ; que la cotangente, comptée positivement de gauche à droite sur la tangente horizontale menée au cercle par l’origine des cosinus verses, se réduit à la longueur comprise entre cette origine et le prolongement du diamètre mobile dont une moitié est le rayon mené à l’extrémité de l’arc ; enfin que la cosécante, mesurée sur ce diamètre mobile, se compte positivement dans le sens du rayon dont il s’agit, et à partir du centre pris pour origine jusqu’à l’extrémité de la cotangente.

Nous avons suffisamment développé dans les préliminaires le système des notations à l’aide desquelles nous représentons les diverses lignes trigonométriques et les arcs qui leur correspondent. Nous ne reviendrons pas sur cet objet, et nous nous contenterons d’observer que les lignes trigonométriques d’un arc sont censées appartenir en même temps à l’angle au centre qu’il mesure, et que l’on désigne par la même quantité. Ainsi, par exemple, a,b,… représentant des quantités quelconques, on peut dire également que les notations sin⁡a,cos⁡b,… expriment le sinus de l’arc ou de l’angle a, le cosinus de l’arc ou de l’angle b, ….

Nous terminerons cette Note en rappelant quelques propriétés remarquables des lignes trigonométriques.

D’abord, si l’on désigne par a une quantité quelconque, on trouvera que le sinus et le cosinus de l’angle a sont toujours liés entre eux par l’équation

Il est encore aisé de voir que, si la quantité positive R représente la longueur d’une droite entre deux points, et a l’angle aigu ou obtus que forme cette droite avec un axe fixe, la projection de la longueur donnée sur l’axe fixe sera mesurée par la valeur numérique du produit Rcos⁡α, et la projection de la même longueur sur une perpendiculaire à l’axe par la valeur numérique du produit Rsin⁡α,

Enfin on reconnaîtra sans peine que, si, en partant d’un point pris au hasard sur la circonférence du cercle qui a pour rayon l’unité, on parcourt sur cette circonférence, dans un sens ou dans un autre, une longueur égale à la valeur numérique d’une quantité quelconque c, le plus petit arc compris entre les extrémités de cette longueur sera inférieur ou supérieur à π2 suivant que cos⁡c sera positif ou négatif.

Ces principes étant admis, concevons que sur la circonférence dont on vient de parler on détermine : 1o les extrémités A et B des arcs représentés par deux quantités quelconques a et b ; 2o l’extrémité N d’un troisième arc représenté par a+b2. Soit, en outre, M le milieu de la corde qui joint les points A, B, et supposons que le point M se projette sur le diamètre horizontal du cercle en un certain point P. Si les longueurs mesurées sur ce diamètre, à partir du centre pris pour origine, sont comptées positivement de gauche à droite, ainsi que les cosinus, la distance du centre au point P devra être représentée (en vertu du théorème VIII) par la quantité cos⁡a+sin⁡b2

De plus, comme (en vertu du même théorème) le point N est situé à égales distances des points A et B, le diamètre qui passe par le point N renfermera le milieu M de la corde AB‾; et la distance de ce milieu M au centre du cercle sera égale (abstraction faite du signe) au cosinus de chacun des arcs NA‾, NB‾, ou, ce qui revient au même, à cos⁡(a+b2−a)=cos⁡(a+b2−b)=cos⁡a+b2 Pour obtenir la projection horizontale de cette distance, il suffira de la multiplier par le cosinus de l’angle aigu compris entre le rayon tiré horizontalement de gauche à droite et le diamètre qui renferme le point N, c’est-à-dire par un facteur égal (au signe près) à cos⁡a+b2. En d’autres termes, la distance du centre au point P aura pour mesure la valeur numérique du produit cos⁡a−b2cos⁡a+b2. J’ajoute que ce produit sera positif ou négatif, suivant que le point M sera situé à droite ou à gauche du diamètre vertical. En effet, cos⁡a+b2 est positif ou négatif, suivant que le point N est situé par rapport à ce diamètre du côté droit ou du côté gauche, et cos⁡a−b2 est produit ou négatif ; par suite le produit cos⁡a−b2cos⁡a+b2 est de même signe que cos⁡a+b2 ou de signe contraire, suivant que, chacun des arcs NA‾, NB‾ étant inférieur ou supérieur à π2 le point M se trouve situé du même côté que le point N ou du côté opposé. Comme d’ailleurs la verticale qui passe par le point M renferme aussi le point P, il suit de la remarque précédente que la distance du centre au point P, dans le cas même où l’on a égard aux signes, peut être représentée par le produit cos⁡a−b2cos⁡a+b2. Ce produit et la quantité cos⁡a+cos⁡b2 ont donc le même signe, avec la même valeur numérique ; et l’on a, par conséquent, pour toutes les valeurs possibles des quantités a et b,

Soient maintenant a, b, c trois angles quelconques. On tirera de la première des formules (13)

L’équation (20) devant subsister, ainsi que l’équation (19), lorsque l’on y remplace deux des angles a,b,c par leurs suppléments, et qu’on change le signe du troisième, on en conclura

De ces dernières formules combinées entre elles et avec l’équation (20) on déduit les suivantes :

Enfin, si l’on imagine que a,b,c désignent les trois angles d’un triangle, et que les côtés opposés soient respectivement A,B,C, six produits égaux deux à deux, savoir

représenteront les perpendiculaires abaissées des sommets sur les trois côtés. On aura, par suite,

et les équations (23) deviendront

De plus, en ayant égard aux formules (19) et (24), on tirera de la première des équations (12)

Les formules (19), (24), (25) et (26) suffisent pour déterminer trois des six éléments d’un triangle rectiligne, lorsque les trois autres éléments sont connus, et que cette détermination est possible. On peut remarquer en outre que les valeurs de cos⁡a et de sin⁡a, déduites des équations (25) à l’aide des formules (17), sont respectivement

La première de ces valeurs peut se tirer directement d’un théorème connu de Géométrie. Quant à la seconde, elle fournit le moyen d’exprimer la surface du triangle en fonction des trois côtés. En effet, cette surface, équivalente au produit de la base C par la moitié de la hauteur correspondante Bsin⁡a, sera

‌

## Note II

#### NOTE II.

Soient a et b deux quantités inégales. Les deux formules

serviront également à exprimer que la première quantité a surpasse la seconde b, c’est-à-dire que la différence

est positive. En partant de ce principe, on établira facilement les propositions que je vais énoncer :

Théorème I. — Si a,a′,a″,…, b,b′,b″,… représentent des quantités assujetties aux conditions

on aura aussi

Démonstration. — En effet, lorsque les quantités

sont positives, on peut assurer que leur somme

l’est pareillement.

Théorème II. — Si A,A′,A″,…, B,B′,B″,…, représentent des nombres assujettis aux conditions

on aura aussi

Démonstration. — En effet, chacune des différences

étant positive par hypothèse, chacun des produits

sera également positif, et par suite il en sera de même de leur somme

Théorème III. — Soient a,b,r trois quantités quelconques, et supposons

on en conclura, si r est positif,

et, si r est négatif,

Démonstration. — En effet, le produit

sera positif dans le premier cas, et négatif dans le second.

Corollaire. — Si, en supposant a et b positifs, on prend successivement

on en conclura

On se trouve ainsi ramené à cette proposition, évidente par elle-même, qu’une fraction est inférieure ou supérieure à l’unité, suivant que le plus grand de ses deux termes est le dénominateur ou le numérateur.

Théorème IV. — Soient A et A′ deux nombres qui satisfassent à la condition

et b une quantité quelconque. On aura, si b est positif,

et, si b est négatif,

Démonstration. — En effet, le quotient AA′ étant >1, la fraction

sera évidemment supérieure ou inférieure à l’unité, suivant que la quantité b sera positive ou négative.

Théorème V. — Désignons par A un nombre quelconque, et soient b,b′ deux quantités assujetties à la condition

on en conclura, si A est plus grand que l’unité,

et, si A est inférieur à l’unité,

Démonstration. En effet, la quantité b−b′ étant positive, par hypothèse, la fraction

sera évidemment supérieure ou inférieure à l’unité, suivant que l’on aura A>1 ou A<1.

Théorème VI. — Soit L la caractéristique des logarithmes pris dans le système dont la base est A, et désignons par B,B′ deux nombres assujettis à la condition

On aura, si A est plus grand que l’unité,

et, si A est inférieur à l’unité,

Démonstration. — En effet, le logarithme

sera positif dans le premier cas, et négatif dans le second.

Corollaire. — Si l’on se sert de la lettre l pour indiquer les logarithmes. népériens pris dans le système dont la base est

[Chapitre VI, § I, équation (5)], la condition

entraînera toujours la formule

Aux théorèmes qui précèdent nous ajouterons le suivant, duquel on peut déduire plusieurs conséquences importantes.

Théorème VII. — Soit x une quantité quelconque. On aura

la lettre e désignant, à l’ordinaire, la base des logarithmes népériens.

Démonstration. — Le second membre de la formule (2) restant toujours positif, le théorème énoncé sera évident par lui-même, si la quantité 1+x est négative. Il suffira donc d’examiner le cas où l’on suppose

Or l’équation (23) du Chapitre VI (§ IV) donne, pour toutes les valeurs réelles possibles de x,

sont positifs, non seulement lorsque la quantité x est positive, mais aussi lorsque, étant négative, elle a une valeur numérique inférieure à l’unité, on tirera de l’équation (4), toutes les fois que la condition (3) sera remplie,

Corollaire I. — Si, dans le cas où 1+x est positif, on prend les logarithmes népériens des deux membres de la formule (2), on obtiendra la suivante

(voir le corollaire du théorème VI). Cette dernière subsiste donc toutes les fois que son premier membre est réel.

Corollaire II. Soient x,y,z,… plusieurs quantités assujetties aux conditions

On aura, en vertu de la formule (2),

et l’on en conclura (théorème II)

Cette dernière formule subsiste donc toutes les fois que son premier membre ne renferme que des facteurs positifs.

Corollaire III. — Si dans le corollaire précédent on suppose

α,α′,α″,… désignant des quantités positives, et a,a′,a″,… d’autres quantités respectivement supérieures à

Si de plus les quantités a,a′,a″,… sont toutes inférieures à une certaine limite A, on aura (en vertu des théorèmes I et III)

et par suite on trouvera définitivement

La formule (8) peut être employée avec avantage dans l’intégration par approximation des équations différentielles.

Passons maintenant aux théorèmes sur les moyennes. Ainsi qu’on l’a déjà dit (Préliminaires, p. 14), on appelle moyenne entre plusieurs quantités données une nouvelle quantité comprise entre la plus petite et la plus grande de celles que l’on considère. D’après cette définition, la quantité h sera moyenne entre les deux quantités g,k, ou entre plusieurs quantités parmi lesquelles l’une des deux qu’on vient de citer serait la plus grande et l’autre la plus petite, si les deux différences

sont de même signe. Cela posé, si, pour désigner une moyenne entre les quantités a,a′,a″,…, on emploie, comme dans les Préliminaires, la notation

on établira sans peine les propositions suivantes :

Théorème VIII. — Soient a,a′,a″,…,h plusieurs quantités assujetties à la condition

et r une autre quantité entièrement arbitraire. On aura toujours

Démonstration. — — En effet, désignons par g la plus grande, et par k la plus petite des quantités a,a′,a″,…. Les deux différences

ou, en d’autres termes, les deux différences

seront de même signe. On aura donc

et, à plus forte raison,

attendu que rg,rk sont nécessairement deux des produits

Théorème IX. — Soient A,A′,A″,….,H plusieurs nombres qui satisfassent à la condition

et b une quantité quelconque. On aura

Démonstration. — En effet, soient G et K le plus grand et le plus petit des nombres A,A′,A″,…. Les différences

étant alors positives, on conclura du théorème IV que les suivantes

sont de même signe. On aura donc

et, à plus forte raison,

Corollaire. — Si l’on fait en particulier b=12, on trouvera

Théorème X. — Désignons par A un nombre quelconque, et soient b,b′,b″,…,h plusieurs quantités assujetties à la condition

On aura

Démonstration. — Désignons par g la plus grande, et par k la plus petite des quantités b,b′,b″,…. Les deux différences

étant alors positives, on conclura du théorème V que les suivantes

sont de même signe. On aura donc

Théorème XI. — Soit L la caractéristique des logarithmes dans le système dont la base est A, et désignons par B,B′,B″,…,H plusieurs nombres assujettis à la condition

On aura, quel que soit A,

Démonstration. — En effet, supposons que l’on représente par G le plus grand, et par K le plus petit des nombres B,B′,B″,…. Alors les deux fractions

étant supérieures à l’unité, les logarithmes

ou, en d’autres termes, les différences

seront de même signe. On aura donc

Théorème XII. — Soient b,b′,b″,… plusieurs quantités de même signe, en nombre n, et a,a′,a″,… des quantités quelconques en nombre égal à celui des premières. On aura

Démonstration. — — Soit g la plus grande et k la plus petite des quantités

Les différences

seront toutes positives. En multipliant les deux premières par b, les deux suivantes par b′, etc., on obtiendra les produits

qui seront tous de même signe, aussi bien que les quantités b,b′,b″,…. Par suite, les sommes de ces deux espèces de produits, savoir

et les quotients de ces sommes par b+b′+b″+…, savoir

seront encore des quantités de même signe ; d’où l’on conclura

[voir dans les Préliminaires le théorème I et la formule (6)].

Corollaire 1. En supposant les quantités b,b′,b″,… réduites à l’unité, on trouve

Le premier membre de la formule précédente est ce qu’on appelle la moyenne arithmétique entre les quantités a,a′,a″,….

Corollaire II. La moyenne entre plusieurs quantités égales se confondant avec chacune d’elles, si les fractions ab,a′b′,a″b″,… deviennent égales, on aura

ce qu’il est d’ailleurs facile de prouver directement.

Corollaire III. — Si l’on désigne par α,α′,α″,… de nouvelles quantités qui soient toutes de même signe, on aura, en vertu de l’équation (17),

Cette dernière formule suffit pour établir le théorème III des Préliminaires.

Théorème XIII. — Soient A,A′,A″,… B,B′,B″,… deux suites de nombres pris à volonté ; et formons avec ces deux suites, que nous supposerons renfermer chacune un nombre n de termes, les racines

On aura

Démonstration. — Les logarithmes des quantités

indiqués par la caractéristique l sont respectivement

Si maintenant on repasse des logarithmes aux nombres, ce qui est permis en vertu du théorème X, on retrouvera la formule (21).

Corollaire I. — En supposant les nombres B,B′,B″,… réduits à l’unité, on a simplement

Le premier membre de la formule précédente est ce qu’on appelle la moyenne géométrique entre les nombres A,A′,A″,….

Corollaire II. Si toutes les racines

deviennent égales, leur moyenne se confondra avec chacune d’elles. On aura donc alors

ce qu’il serait facile de prouver directement.

La valeur numérique d’une moyenne entre plusieurs quantités données n’est pas toujours une moyenne entre leurs valeurs numériques. Ainsi, par exemple, quoique −1 soit une quantité moyenne entre −2 et +3, cependant l’unité n’est pas une valeur moyenne entre 2 et 3. Parmi les diverses manières d’obtenir une moyenne entre les valeurs numériques de n quantités

l’une des plus simples consiste à former d’abord la moyenne arithmétique entre les carrés

et à extraire ensuite la racine carrée du résultat. En opérant ainsi, on trouvera premièrement

Or les quantités positives.

représentant précisément les valeurs numériques des quantités données

il suit de la formule (24) qu’on obtiendra une moyenne entre ces valeurs, si l’on divise par n l’expression très simple

Cette expression, qui surpasse la plus grande des valeurs numériques dont il s’agit, est ce qu’on pourrait appeler le module du système des quantités a,a′,a″,…. Le module du système de deux quantités a et b ne serait alors autre chose que le module même de l’expression imaginaire a+b−1 (voir le Chapitre VII, § II). Quoi qu’il en soit, les expressions réelles de la forme

jouissent de propriétés très remarquables. Dans la Géométrie, elles servent à déterminer les longueurs mesurées en ligne droite, et les aires de surfaces planes, par le moyen de leurs projections orthogonales. En Algèbre, elles fournissent le sujet de plusieurs théorèmes importants, parmi lesquels je me contenterai d’énoncer ceux qui suivent.

Théorème XIV. — Si les fractions

sont égales, la valeur numérique de chacune d’elles sera exprimée par le rapport

en sorte qu’on aura

le signe + ou le signe − devant être adopté suivant que les fractions proposées sont positives ou négatives.

Démonstration. — En effet, dans l’hypothèse admise, les fractions

seront égales, et l’on aura, en conséquence,

En extrayant les racines carrées, on retrouvera la formule (25).

Théorème XV. — Soient a,a′,a″,… des quantités quelconques, en nombre n. Si ces quantités ne sont pas toutes égales entre elles, la valeur numérique de la somme

sera inférieure au produit

en sorte qu’on aura

Démonstration. — En effet, si au carré de la somme

on ajoute les carrés des différences entre les quantités a,a′,a″,… combinées deux à deux de toutes les manières possibles, savoir

on trouvera

et l’on en conclura

En extrayant les racines carrées positives des deux membres de cette dernière formule, on obtiendra précisément la formule (26).

Corollaire. — Si l’on divise par n les deux membres de la formule (26), on trouvera

Ainsi la valeur numérique de la moyenne arithmétique entre plusieurs quantités a,a′,a″,… est inférieure au rapport

qui représente, comme on l’a remarqué plus haut, une moyenne entre les valeurs numériques de ces mêmes quantités.

Scolie I. — Lorsque les quantités a,a′,a″,… deviennent égales, on a évidemment

Scolie II. — Si dans l’équation (27) on pose successivement n=2, n=3,… on en conclura

Théorème XVI. — Soient a,a′,a″,…, α,α′,α″,… deux suites de quantités, et supposons que chacune de ces suites renferme un nombre n de termes. Si les rapports

ne sont pas tous égaux entre eux, la somme

sera inférieure au produit

en sorte qu’on aura

Démonstration. — En effet, si au carré de la somme

on ajoute les numérateurs des fractions qui représentent les carrés des différences entre les rapports

combinés entre eux de toutes les manières possibles, savoir

on trouvera

et l’on en conclura

En extrayant les racines carrées des deux membres de cette dernière formule, on obtiendra précisément la formule (30).

Corollaire. — Si l’on divise par n les deux membres de la formule (30), on trouvera

Ainsi la moyenne arithmétique entre les produits

a une valeur numérique inférieure au produit de deux rapports qui représentent des moyennes entre les valeurs numériques des deux espèces de quantités comprises dans les deux suites

Scolie I. — Lorsque les rapports

deviennent égaux, on tire de la formule (31)

et, par suite,

Il serait facile d’arriver directement au même résultat.

Scolie II. — Si dans la formule (31) on pose successivement

on en conclura

La première des équations précédentes s’accorde avec l’équation (8) du Chapitre VII (§ I). La seconde peut s’écrire ainsi qu’il suit

et sous cette forme elle peut être employée avec avantage dans la théorie des rayons de courbure des courbes tracées sur des surfaces quelconques, ainsi que dans plusieurs questions de Mécanique.

Nous terminerons cette Note par la démonstration d’un théorème digne de remarque, auquel on se trouve conduit en comparant la moyenne géométrique entre plusieurs nombres avec leur moyenne arithmétique. Voici en quoi il consiste :

Théorème XVII. — La moyenne géométrique entre plusieurs nombres A,B,C,D,… est toujours inférieure à leur moyenne arithmétique.

Démonstration. — Soit n le nombre des lettres A,B,C,D,…. Il suffira de prouver qu’on a généralement

ou, ce qui revient au même,

Or, en premier lieu, on aura évidemment, pour n=2,

et l’on en conclura, en prenant successivement n=4, n=8,…, enfin n=2m,

En second lieu, si n n’est pas un terme de la progression géométrique

on désignera par 2m un terme de cette progression supérieure à n, et l’on fera

puis, en revenant à la formule (37), et supposant dans le premier membre de cette formule les 2m−n derniers facteurs égaux à K, on trouvera

ou, en d’autres termes,

ce qu’il fallait démontrer.

Corollaire. — On conclut généralement de la formule (36)

quel que soit le nombre des lettres A,B,C,D,…. Ainsi, par exemple,

‌

## Note III

#### NOTE III.

Résoudre numériquement une ou plusieurs équations, c’est trouver les valeurs en nombres des inconnues qu’elles renferment ; ce qui exige évidemment que les constantes comprises dans les équations dont il s’agit soient elles-mêmes réduites en nombres. Nous nous occuperons seulement ici des équations qui renferment une inconnue, et nous commencerons par établir, à leur égard, les théorèmes suivants.

Théorème I. — Soit f(x) une fonction réelle de la variable x, qui demeure continue par rapport à cette variable entre les limites x=x0, x=X. Si les deux quantités f(x0),f(X) sont de signes contraires, on pourra satisfaire à l’équation

par une ou plusieurs valeurs réelles de x comprises entre x0 et X.

Démonstration. — Soit x0 la plus petite des deux quantités x0,X. Faisons

et désignons par m un nombre entier quelconque supérieur à l’unité. Comme des deux quantités f(x0),f(X), l’une est positive, l’autre négative, si l’on forme la suite

et que, dans cette suite, on compare successivement le premier terme avec le second, le second avec le troisième, le troisième avec le quatrième, etc., on finira nécessairement par trouver une ou plusieurs fois deux termes consécutifs qui seront de signes contraires. Soient

et

Ayant déterminé x1 et X′ comme on vient de le dire, on pourra de même, entre ces deux nouvelles valeurs de x, en placer deux autres x2,X″ qui, substituées dans f(x), donnent des résultats de signes contraires, et qui soient propres à vérifier les conditions

En continuant ainsi, on obtiendra : 1o une série de valeurs croissantes de x, savoir

2o une série de valeurs décroissantes

qui, surpassant les premières de quantités respectivement égales aux produits

finiront par différer de ces premières valeurs aussi peu que l’on voudra. On doit en conclure que les termes généraux des séries (2) et (3) convergeront vers une limite commune. Soit a cette limite. Puisque la fonction f(x) reste continue depuis x=x0, jusqu’à x=X, les termes généraux des séries suivantes

convergeront également vers la limite commune f(a); et, comme en s’approchant de cette limite ils resteront toujours de signes contraires, il est clair que la quantité f(a), nécessairement finie, ne pourra différer de zéro. Par conséquent on vérifiera l’équation

en attribuant à la variable x la valeur particulière a comprise entre x0 et X. En d’autres termes,

sera une racine de l’équation (1).

Scolie I. — Si, après avoir poussé les séries (2) et (3) jusqu’aux termes

(n désignant un nombre entier quelconque), on prend la demi-somme de ces deux termes pour valeur approchée de la racine a, l’erreur commise sera plus petite que leur demi-différence, savoir

Comme cette dernière expression décroît indéfiniment à mesure que n augmente, il en résulte que, en calculant un nombre suffisant de termes des deux séries, on finira par obtenir de la racine a des valeurs aussi approchées que l’on voudra.

Scolie II. — S’il existe entre les limites x0,X plusieurs racines réelles de l’équation (1), la méthode précédente en fera connaître une partie, et quelquefois même les fournira toutes. Alors on trouvera pour x1 et X′, ou bien pour x2 et X″,… plusieurs systèmes de valeurs qui jouiront des mêmes propriétés.

Scolie III. — Si la fonction f(x) est constamment croissante ou constamment décroissante depuis x=x0, jusqu’à x=X, il n’existera entre ces limites qu’une seule valeur de x propre à vérifier l’équation (1).

Corollaire I. — Si l’équation (1) n’a pas de racines réelles comprises entre les limites x0,X, les deux quantités

seront de même signe.

Corollaire II. — Si, dans l’énoncé du théorème I, on remplace la fonction f(x) par

(b désignant une quantité constante), on obtiendra précisément le théorème IV du Chapitre II (§ II). Dans la même hypothèse, en suivant la méthode ci-dessus indiquée, on déterminera numériquement les racines de l’équation

comprises entre x0 et X.

Nota. — Lorsque l’équation (1) a plusieurs racines comprises entre x0 et X, en calculant les séries (2) et (3), on n’est pas toujours assuré d’obtenir la plus petite ou la plus grande des racines dont il s’agit. Mais on peut arriver à ce but en suivant une autre méthode dont M. Legendre a fait usage dans le Supplément à la Théorie des nombres. Cette seconde méthode se déduit immédiatement des deux théorèmes que je vais énoncer.

Théorème II. — Supposons, comme dans le théorème I, que la fonction f(x) reste continue depuis x=x0, jusqu’à x=X (X étant supérieur à x0), et désignons par φ(x),χ(x) deux fonctions auxiliaires, également continues dans l’intervalle dont il s’agit, mais de plus assujetties : 1o à croître constamment avec x dans cet intervalle ; 2o à fournir pour la différence

une expression variable qui, d’abord négative lorsqu’on attribue à x la valeur particulière x0, demeure toujours égale (au signe près) à f(x). Si l’équation

a une ou plusieurs racines réelles comprises entre x0 et X, les valeurs de x représentées par

et déduites les unes des autres par le moyen des formules

composeront une série de quantités croissantes dont le terme général convergera vers la plus petite de ces racines. Si, au contraire, l’équation (1) n’a pas de racines réelles comprises entre x0 et X, le terme général de la série (6) finira par surpasser X.

Démonstration. — Admettons en premier lieu que l’équation f(x)=0 ait une ou plusieurs racines réelles comprises entre les limites x0,X; et désignons par a la plus petite de ces racines. On vérifiera l’équation dont il s’agit ou, ce qui revient au même, la suivante

en prenant x=a; et l’on aura en conséquence

De plus, la fonction χ(x) étant constamment croissante avec x depuis x=x0 jusqu’à x=X, et a surpassant x0, l’on aura encore

En combinant les deux dernières formules avec la première des équations (7), savoir

on en conclura

et, par suite,

De même, en combinant les trois formules.

dont la seconde se déduit immédiatement de la formule (9), on trouvera

et, par suite,

En continuant ainsi, on s’assurera que tous les termes de la série (6) sont inférieurs à la racine a. J’ajoute que ces différents termes composeront une suite de quantités croissantes ; et, en effet, puisque la différence

mais χ(x0)=φ(x1); donc

De plus, x1 étant compris entre x0 et a, aucune racine réelle de l’équation

ne se trouvera renfermée entre les limites x0,x1; et par conséquent (voir le théorènie I, corollaire I)

seront des quantités de même signe, c’est-à-dire toutes deux négatives. On aura donc

et, par suite, à cause de χ(x1)=φ(x2),

etc. Donc enfin les quantités

formeront une série dont le terme général xn, croissant constamment avec n sans pouvoir jamais surpasser la racine a, convergera nécessairement vers une limite égale ou inférieure à cette racine. Nommons l cette limite. Comme, en vertu des équations (7), on a, quel que soit n,

on en conclura, en faisant croître n indéfiniment, et passant aux limites,

La quantité l sera donc elle-même une racine de l’équation (1) ; et, puisque cette quantité sera plus grande que x0, sans être supérieure à la racine a, on aura évidemment

Admettons, en second lieu, que l’équation (1) n’ait pas de racines réelles comprises entre x0 et X. On prouvera encore dans cette hypothèse que le terme général xn de la série (6) croît constamment avec n, du moins tant que ce terme reste inférieur à X. En effet, tant que cette condition sera remplie, la différence

sera (théorème I, corollaire I) de même signe que

c’est-à-dire négative et, par suite, on établira comme ci-dessus les formules (11), (12),…. De plus, xn ne pourra converger vers une limite fixe l inférieure à X, puisque l’existence de cette limite entraînerait évidemment l’équation (13), et par suite l’existence d’une racine réelle comprise entre x0 et X. Donc il faudra nécessairement, dans l’hypothèse admise, que la valeur de xn finisse par surpasser la limite X.

Corollaire I. — Les conditions auxquelles les fonctions auxiliaires φ(x),χ(x) sont assujetties dans l’énoncé du théorème II peuvent être remplies d’une infinité de manières. Mais, parmi le nombre infini des valeurs que l’on peut attribuer à la fonction φ(x), il importe d’en choisir une qui permette de résoudre facilement les équations (7), c’est-à-dire, en général, toute équation de la forme

La valeur de φ(x) étant choisie, comme on vient de le dire, on calculera sans peine les différents termes de la série (6), et il suffira de chercher la limite vers laquelle ils convergent pour obtenir la plus petite des racines de l’équation (1) comprises entre x0 et X. Si ces mêmes termes finissent par surpasser X, l’équation (1) n’aura pas de racine réelle dans l’intervalle de x0 à X.

Corollaire II. — Si l’on prend

et si, de plus, l’équation (1) admet des racines positives, les quantités x1,x2,… seront toutes inférieures à la plus petite racine de cette espèce, et en fourniront des valeurs de plus en plus approchées.

Théorème III. — Supposons, comme dans le théorème I, que la fonction f(x) demeure continue depuis x=x0 jusqu’à x=X (X étant supérieur à x0), et désignons par φ(x),χ(x) deux fonctions auxiliaires également continues dans l’intervalle dont il s’agit, mais de plus assujetties : 1o à croître constamment avec x dans cet intervalle ; 2o à fournir pour la différence

une expression variable qui devienne positive lorsqu’on attribue à x la valeur particulière X, et demeure toujours égale, au signe près, à f(x). Si l’équation

a une ou plusieurs racines réelles comprises entre x0 et X, les valeurs de x représentées par

et déduites les unes des autres par le moyen des formules

composeront une série de quantités décroissantes dont le terme général convergera vers la plus grande de ces racines. Si au contraire l’équation (1) n’a pas de racines réelles comprises entre x0 et X, le terme général de la série (15) finira par s’abaisser au-dessous de x0.

La démonstration de ce troisième théorème est tellement semblable à celle du second que, pour abréger, nous nous dispenserons de la rapporter ici.

Corollaire I. — Parmi le nombre infini de valeurs qu’on peut attribuer à la fonction φ(x) de manière à remplir les conditions exigées, il importe d’en choisir une qui permette de résoudre facilement les équations (16), c’est-à-dire, en général, toute équation de la forme

La valeur de φ(x) étant choisie comme on vient de le dire, on calculera sans peine les différents termes de la série (15), et il suffira de chercher la limite vers laquelle ils convergent pour obtenir la plus grande des racines de l’équation (1) comprises entre x0 et X. Si ces mêmes termes finissent par s’abaisser au-dessous de x0, l’équation (1) n’aura pas de racine réelle dans l’intervalle de x0 à X.

Corollaire II. — Si, l’équation (1) ayant des racines positives, X surpasse la plus grande racine de cette espèce, les quantités X′,X″,… resteront toutes supérieures à cette même racine et en fourniront des valeurs de plus en plus approchées.

Scolie I. — Si l’équation (1) n’a qu’une seule racine réelle a comprise entre x0 et X, les termes généraux des séries (6) et (15), dont la première est croissante et la seconde décroissante, convergeront vers une limite commune égale à cette racine. Alors, si l’on prolonge ces séries jusqu’aux termes

puis que l’on prenne la demi-somme de ces deux termes pour valeur approchée de la racine a, l’erreur commise sera plus petite que

Scolie II. — Pour montrer une application des principes que nous venons d’établir, considérons en particulier l’équation

m désignant un nombre entier quelconque, et

des quantités positives ou nulles. Comme le premier membre de cette équation est négatif pour x=0 et positif pour de très grandes valeurs de x, il en résulte qu’elle a au moins une racine positive et finie. De plus, cette même équation, ne différant pas de la suivante

dont le second membre reste invariable, tandis que le premier décroît constamment pour des valeurs positives et croissantes de x, n’admettra évidemment qu’une seule racine réelle et positive. Soient a cette racine et A le plus grand des nombres

enfin, désignons à l’ordinaire une moyenne entre ces nombres par la notation

et, par suite,

Par conséquent la racine positive de l’équation (17) sera comprise entre les limites 0 et A+1. D’un autre côté, comme, en désignant par

le plus petit et le plus grand des termes renfermés dans le polynome

et par n⪕m le nombre de ceux qui diffèrent de zéro, on aura évidemment

et, par suite,

il est clair que la racine a sera comprise entre le plus petit et le plus grand des nombres

Enfin, puisque, en vertu du théorème I (corollaire I), le premier membre de l’équation (17) restera négatif depuis x=0 jusqu’à x=a, et positif depuis x=a jusqu’à x=∞, il en résulte qu’on pourra choisir encore pour limite inférieure de la racine a le plus grand des nombres entiers qui rendent négative l’expression

les deux limites inférieure et supérieure calculées d’après l’une des règles que nous venons d’indiquer. Si l’on fait, en outre,

les théorèmes II et III seront applicables à l’équation (17); et comme, dans cette hypothèse, chacune des équations (7) ou (16) se trouvera réduite à la forme

il deviendra facile de calculer les quantités comprises dans les deux séries

dont les termes généraux seront les valeurs approchées en plus et en moins de la racine a.

Scolie III. — Considérons encore l’équation

m désignant toujours un nombre entier, et

des quantités positives ou nulles, dont la plus grande soit égale à A. En prenant 1x pour inconnue, on pourra présenter cette équation sous la forme suivante

qui est pareille à celle de l’équation (17). On en conclura que l’équation (22) admet une seule racine positive inférieure au quotient

n<=m représentant le nombre des termes variables renfermés dans le premier membre de l’équation (22), mais aussi entre le plus grand des nombres entiers qui rendent négative l’expression

et le plus petit de ceux qui la rendent positive. Après avoir fixé, d’après ces remarques, deux limites en plus et en moins de la racine en question, il suffira, pour en approcher davantage, d’appliquer les théorèmes II et III à l’équation (23), en y regardant 1x comme l’inconnue qu’il s’agit de déterminer.

Scolie IV. — Si l’équation (1) avait deux racines réelles comprises entre x_0 et X, mais extrêmement rapprochées l’une de l’autre, les termes généraux des séries (6) et (15) paraîtraient au premier abord converger vers la même limite, et l’on pourrait prolonger longtemps les deux séries avant de s’apercevoir de la différence entre les limites vers lesquelles ils convergent effectivement. La même remarque est applicable aux séries (2) et (3). Par conséquent les méthodes de résolution fondées uniquement sur le théorème I ou bien sur les théorèmes II et III ne sont pas propres à faire connaître, dans tous les cas, le nombre des racines réelles d’une équation numérique ; mais elles fourniront toujours des valeurs aussi approchées que l’on voudra de toute racine réelle qui se trouvera seule comprise entre deux limites données.

Dans le cas particulier où l’équation numérique que l’on considère a pour premier membre une fonction réelle et entière de la variable x, on peut tout à la fois, ainsi que M. Lagrange l’a fait voir, déterminer le nombre des racines réelles et calculer leurs valeurs approchées. Pour atteindre facilement ce but, il convient de réduire d’abord l’équation proposée à n’avoir que des racines inégales, en opérant comme il suit.

Soit

l’équation donnée. Désignons par a,b,c,… ses diverses racines réelles ou imaginaires, et par m le degré de son premier membre, dans lequel nous supposerons le coefficient de la plus haute puissance de x réduit à l’unité. Enfin, soient m′ le nombre des racines égales à a, m″ le nombre des racines égales à b, m″ le nombre des racines égales à c,…. On aura

et

On en conclura, en désignant par z une nouvelle variable,

Si maintenant on fait

et que l’on développe les expressions

suivant les puissances ascendantes de z, l’équation (30) deviendra

puis, en égalant de part et d’autre les coefficients de la première puissance de z, on trouvera

Comme la formule précédente a pour dernier membre une fraction algébrique évidemment irréductible, il en résulte qu’il suffit de diviser le premier membre F⁡(x) de l’équation (27) par le plus grand commun diviseur des deux polynomes F⁡(x),F1⁡(x) pour ramener cette équation à la suivante

qui n’a plus que des racines inégales.

Nous ne nous arrêterons pas à faire voir comment on pourrait déduire des mêmes principes diverses équations dont les racines, toutes inégales entre elles, seraient équivalentes, tantôt aux racines simples, tantôt aux racines doubles, tantôt aux racines triples, etc. de la proposée. Nous ajouterons seulement ici quelques remarques relatives au cas où l’on suppose immédiatement toutes les racines de l’équation (27) inégales entre elles. Chacun des nombres m′,m″,m″,… se réduisant alors à l’unité, on tire la formule (32)

et, par suite,

Ainsi, dans l’hypothèse admise, le produit des carrés des différences entre les racines de l’équation (27) sera équivalent, abstraction faite du signe, au produit

et par conséquent au dernier terme de l’équation en z que fournit l’élimination de x entre les deux suivantes

de sorte que, en appelant H la valeur numérique de ce dernier terme, on aura

Dans la même hypothèse, les valeurs de F1⁡(a),F1⁡(b),… données par les formules (35) n’étant jamais nulles, si l’on désigne par a une racine réelle de l’équation (27), il suffira d’attribuer au nombre a des valeurs très petites pour que les deux quantités

soient de signes contraires. De plus, si l’on représente par x0,X deux limites inférieure et supérieure entre lesquelles la seule racine réelle a se trouve comprise, en vertu du théorème I (corollaire I), F⁡(X) sera de même signe que F⁡(a+α), F⁡(x0) de même signe que F⁡(a−α), et par suite les deux quantités

seront de signes contraires.

Lorsque l’équation (27) n’a pas de racines égales, ou qu’elle a été débarrassée de celles qu’elle pouvait avoir, il devient facile de déterminer pour cette équation, non seulement deux limites entre lesquelles toutes les racines réelles se trouvent renfermées, mais encore une suite de quantités qui, prises deux à deux, servent de limites respectives aux différentes racines de cette espèce, et enfin les valeurs aussi approchées que l’on voudra de ces mêmes racines. C’est ce que nous allons établir, en résolvant l’un après l’autre les trois problèmes suivants.

Problème I. — Déterminer deux limites entre lesquelles toutes les racines réelles de l’équation

se trouvent renfermées.

Solution. — F⁡(x) étant par hypothèse un polynôme réel, du degré m par rapport à x, et dans lequel la plus haute puissance de x a pour coefficient l’unité, si l’on désigne les coefficients successifs des puissances inférieures par

et les valeurs numériques de ces mêmes coefficients par

on aura identiquement

devienne inférieure à la valeur numérique de xm, Il en résulte que le premier membre de l’équation (27) ne pourra jamais s’évanouir, tant que la valeur de x sera située hors des limites

Donc toutes les racines positives ou négatives de l’équation (27) seront comprises entre ces mêmes limites.

Scolie I. — Le nombre k étant assujetti à la seule condition de surpasser la racine positive de l’équation (17), on peut le supposer égal soit à la plus grande des expressions (19), soit au plus petit des nombres entiers qui, substitués à la place de x dans le polynôme (20), donnent un résultat positif.

Scolie II. — On peut aisément s’assurer que le nombre k, déterminé comme on vient de le dire, est supérieur, non seulement aux valeurs numériques des racines réelles de l’équation (27), mais encore aux modules de toutes les racines imaginaires. En effet, soit

une semblable racine. On aura en même temps les deux équations réelles

et, en ajoutant la première équation multipliée par cos⁡mt à la seconde multipliée par sin⁡mt, on en conclura

Or il est clair qu’on ne saurait satisfaire à cette dernière équation en supposant r>k, puisque dans cette hypothèse la valeur numérique de rm surpasse la somme des valeurs numériques des termes

et à plus forte raison la somme des valeurs numériques que ces mêmes termes acquièrent lorsqu’on les multiplie par des cosinus.

Scolie III. — En comparant avec le polynôme (26) les premiers membres des équations (27) et (40), on prouverait facilement que, si l’on désigne par g un nombre inférieur à la racine positive unique de l’équation (22), g sera une limite inférieure, non seulement aux valeurs numériques de toutes les racines réelles de l’équation (27), mais encore aux modules de toutes les racines imaginaires. C’est ce qui arrivera, par exemple, si l’on prend pour g la plus petite des expressions (25), ou le plus grand des nombres entiers qui, substitués à la place de x dans le polynôme (26), donnent un résultat négatif. Le nombre g étant déterminé comme on vient de le dire, toutes les racines positives de l’équation (27) se trouveront comprises entre les limites

et les racines négatives de la même équation entre les limites

Scolie IV. — Lorsqu’on se propose seulement d’obtenir une limite inférieure à la plus petite des racines positives ou supérieure à la plus grande, on peut quelquefois y parvenir en s’appuyant sur le corollaire du théorème XVII (Note précédente). Supposons, en effet, que tous les termes du polynôme F⁡(x), à l’exception d’un seul, soient de même signe. L’équation (27) prendra la forme suivante :

Soit maintenant n le nombre des termes qui dans le premier membre de l’équation (43) ne se réduisent pas à zéro, et

la moyenne géométrique entre ces termes, B désignant la moyenne géométrique entre leurs coefficients. En vertu du corollaire du théorème XVII (Note II), toute valeur réelle et positive de x propre à vérifier l’équation proposée, ou, ce qui revient au même, à lui servir de racine, satisfera nécessairement à la condition

et, par conséquent, à l’une des deux suivantes

savoir, à la première, si m−s surpasse μ, et à la seconde, dans le cas contraire. Il est bon d’observer que, si le nombre s s’évanouit, As se réduira au coefficient de xm, c’est-à-dire à l’unité.

Scolie V. — Il est encore facile d’obtenir deux limites, l’une inférieure, l’autre supérieure aux racines positives de l’équation (27), par la méthode que je vais indiquer. On observera d’abord que toute équation dont le premier membre n’offre qu’une variation de signe, c’est-à-dire toute équation qui se présente sous la forme

ou sous la suivante

A0,A1,…,An,An+1,… désignant des nombres quelconques, n’admet qu’une racine positive, évidemment égale à la seule valeur positive de x pour laquelle la fraction

qui croit sans cesse depuis x=0 jusqu’à x=∞, puisse se réduire à l’unité. Par conséquent le premier membre d’une semblable équation aura le même signe que ses premiers ou ses derniers termes, suivant que la valeur de x sera supérieure à la racine dont il s’agit, ou comprise entre zéro et cette même racine. Cela posé, concevons que, dans le polynôme (39), −Asxs soit le premier terme négatif après xm, +Auxu le premier terme positif après −Asxs, −Avxv le premier terme négatif après Auxu, +Awxw le premier terme positif après −Avxv,…, en sorte que l’équation (27) devienne

On conclura des remarques précédentes, que toute valeur positive de x propre à vérifier l’équation (27) doit être : 1o inférieure à la plus grande des racines positives des équations

2o supérieure à la plus petite de ces mêmes racines, lorsque Am est précédé du signe −, et, dans le cas contraire, à la plus petite des racines positives des équations de la forme

Quelquefois les deux conditions qu’on vient d’énoncer s’excluent mutuellement, et alors on peut affirmer que l’équation (27) n’a pas de racines positives.

Problème II. — Trouver le nombre des racines réelles de l’équation (27), avec une suite de quantités qui, prises deux à deux, servent de limites à ces mêmes racines.

Solution. — Nous supposerons l’équation (27) réduite à n’avoir que des racines inégales. Alors, si l’on désigne par k (voir le problème précédent) une limite supérieure aux valeurs numériques de toutes les racines réelles, par h un nombre moindre que la plus petite différence entre ces racines, enfin par k1,k2,…,kn d’autres nombres tellement choisis que, dans la suite

la différence entre un terme et celui qui le précède soit toujours une quantité positive égale ou inférieure à h, il est clair que deux termes consécutifs de la suite (46) ne comprendront jamais entre eux plus d’une racine réelle. D’ailleurs, lorsqu’on substitue à la place de x dans le polynôme F⁡(x) deux quantités entre lesquelles une seule racine réelle au plus se trouve renfermée, les résultats obtenus sont de même signe ou de signes contraires ; pour parler autrement, la comparaison de ces deux résultats offre une permanence de signe, ou une variation de signe, suivant qu’il n’existe pas de racine réelle, ou qu’il en existe une entre les deux quantités dont il s’agit. Par conséquent, si l’on prend les termes de la suite (46) pour des valeurs successives de la variable x, et que l’on forme la suite des valeurs correspondantes du polynôme F⁡(x), cette nouvelle suite offrira précisément autant de variations de signe que l’équation (27) a de racines réelles, et chacune de ces racines sera comprise entre deux valeurs consécutives de x qui, substituées dans F⁡(x), donnent des résultats de signes contraires. Ainsi toute la difficulté consiste à trouver pour le nombre h une valeur convenable. On y parvient de la manière suivante.

Désignons par H la valeur numérique du dernier terme de l’équation en z que fournit l’élimination de x entre les formules (37). Le nombre H, ainsi qu’on l’a déjà remarqué, sera équivalent (abstraction faite du signe) au produit des carrés des différences entre les racines réelles ou imaginaires de l’équation (27). Par suite H12 sera équivalent au produit des modules de ces différences (le module de chaque différence réelle n’étant autre chose que sa valeur numérique). Cela posé, soient a,b deux racines distinctes de l’équation (27). Si ces deux racines sont réelles, chacune d’elles ayant alors une valeur numérique inférieure à k, la valeur numérique de leur différence, c’est-à-dire la différence ou la somme de leurs valeurs numériques, ne surpassera jamais 2k. Si, au contraire, chacune de ces racines ou l’une d’elles seulement devient imaginaire, on pourra, en désignant par r1,r2 leurs modules, et par t1,t2 deux arcs réels, supposer

et l’on en déduira

On aura donc

et, par suite,

a pour module un nombre inférieur à 2k, et l’on en conclura que, si, après m(m−1)2, avoir formé tous les modules de cette espèce en nombre égal à on met de côté l’un d’entre eux, par exemple le module de la différence a−b, le produit de tous les autres sera un nombre inférieur à l’expression mim-1)

Donc, si l’on multiplie cette expression par le module de la différence a−b, on trouvera un résultat plus grand que le produit des modules de toutes les différences, c’est-à-dire un résultat plus grand que H12. En d’autres termes, on aura

ou, ce qui revient au même,

Lorsque les racines a et b sont réelles, le module de la différence a−b se réduit à sa valeur numérique. Par conséquent on obtiendra un nombre h inférieur à la plus petite différence entre les racines réelles de l’équation (27), si l’on pose

Scolie I. — Il serait facile de prouver que, si chacun des nombres A1,A2,…,Am (problème 1) est entier, le nombre H le sera également. Par suite, dans cette hypothèse, le nombre H, qui ne peut s’évanouir tant que les racines de l’équation (27) restent inégales entre elles, aura une valeur égale ou supérieure à l’unité. Cela posé, la formule (48) donnera

Scolie II. — Soit

l’équation en z que fournit l’élimination de x entre les formules (37). Si, par la méthode ci-dessus indiquée (problème I, scolie III), on détermine une limite G inférieure aux modules de toutes les racines réelles ou imaginaires de l’équation (52), on aura, en désignant toujours par a,b,c,… les racines de l’équation (27),

ou, ce qui revient au même [voir les équations (35)],

On en conclura

et, par suite,

puisque les différences.

qui renferment la racine a combinée successivement avec toutes les autres, sont au nombre de m−1, ou, si l’on met de côté la différence a−b, au nombre de m−2. Cela posé, il est clair que le nombre h satisfera encore aux conditions requises, si l’on prend

Scolie III. — Après avoir déterminé h par l’une des méthodes précédentes, on pourra choisir pour la suite des nombres

une progression arithmétique décroissante dont la différence soit égale ou inférieure à h, en se bornant toutefois aux termes de cette progression qui restent compris entre les limites 0,k. De plus, si l’on désigne par g (voir le problème I, scolie III) une limite inférieure aux valeurs numériques de toutes les racines réelles de l’équation (27), on pourra évidemment dans la suite (46) supprimer tous les termes positifs ou négatifs dont les valeurs numériques sont plus petites que g, en écrivant à la place les deux seuls termes

La suite (46) étant modifiée comme on vient de le dire, on substituera successivement dans le polynôme F⁡(x): 1o les termes négatifs de cette suite depuis −k jusqu’à −g; 2o les termes positifs depuis +g jusqu’à +k; et, toutes les fois que deux termes consécutifs de la première ou de la seconde espèce fourniront des résultats de signes contraires, on sera certain qu’une racine réelle, négative dans le premier cas, positive dans le second, est renfermée entre ces deux termes.

Scolie IV. — Lorsque, par un moyen quelconque, on a déterminé, pour l’équation (27), une valeur approchée en plus ou en moins de la racine réelle a, on peut dans un grand nombre de cas obtenir de la même racine une valeur approchée en sens contraire, et fixer deux limites, l’une plus grande que les racines réelles inférieures à a, l’autre plus petite que les racines réelles supérieures, en s’appuyant sur la proposition que je vais énoncer.

Représentons à l’ordinaire par

les coefficients des première, deuxième, troisième,… puissances de z dans le développement de F⁡(x+z); par a,b,c,… les diverses racines de l’équation (27), et par k un nombre supérieur à leurs modules. Supposons en outre que, la quantité ξ étant une valeur approchée de la racine réelle a, la différence a−ξ et la quantité α déterminée par l’équation

soient assez petites, abstraction faite des signes, pour que, dans le polynome

la valeur numérique du premier terme surpasse la somme des valeurs numériques de tous les autres. Enfin désignons par G un nombre inférieur à

2o que la différence a−b ou b−a entre la racine a et une nouvelle racine réelle b ne peut surpasser

Pour démontrer la proposition précédente, nous observerons d’abord que dans l’hypothèse admise le polynôme (56) étant de même signe que son premier terme, on pourra en dire autant a fortiori des deux polynômes

qu’on obtient en développant les fractions

suivant les puissances ascendantes de α, et ayant égard à l’équation (55). Par suite, les premiers termes des deux polynômes étant de signes contraires, il en sera de même des deux fractions et de leurs numérateurs

Il y aura donc au moins une racine réelle de l’équation (27) entre les limites

J’ajoute qu’il n’y en aura qu’une ; et, en effet, il est facile de voir que, si plusieurs racines réelles étaient renfermées entre ces limites, en désignant par a et b deux semblables racines prises à la suite l’une de l’autre, on trouverait pour les valeurs des expressions

deux quantités de signes contraires. Par conséquent l’équation

la quantité z étant renfermée entre les limites −2α,+2α. Or c’est ce qu’on ne peut admettre ; car, si l’on remplace dans la formule (31) z par y+z, et que l’on développe le premier membre de cette formule ainsi modifiée suivant les puissances ascendantes de y, on en tirera

puis, en égalant de part et d’autre les coefficients de la première puissance de y,

Par suite, le développement de

deviendra

et, comme dans le polynôme (56) la valeur numérique du premier terme surpasse la somme des valeurs numériques de tous les autres, il en sera de même a fortiori du polynôme (62), tant que la valeur numérique de z sera supposée inférieure à celle de 2α. Il en résulte que, dans cette hypothèse, l’expression (61) ne saurait s’évanouir. Donc l’équation (59) n’a pas de racines réelles comprises entre les limites ξ−2α, ξ+2α; et l’équation (27) n’en a qu’une entre ces limites. La racine dont il s’agit est nécessairement celle qui s’approche le plus de la quantité ξ, et que nous avons désignée par a. D’autre part, comme la fraction

équivalente au second des deux polynômes (58), est de même signe que le premier terme de ce polynôme, savoir

on doit en conclure que

Quant à la seconde partie de la proposition ci-dessus énoncée, elle est une conséquence immédiate du scolie II, puisque la quantité G restera évidemment inférieure, abstraction faite du signe, au polynôme (62), c’est-à-dire au développement de F1⁡(ξ+z), tant que la valeur numérique de z ne surpassera pas celle de 2α, et par conséquent inférieure à la quantité F1⁡(a) qu’on déduit de F1⁡(ξ+z), en posant

Il suit d’ailleurs de cette seconde partie que les racines réelles plus grandes que a sont toutes supérieures à la limite

et les racines réelles plus petites que a inférieures à la limite

Problème III. — Trouver les valeurs aussi approchées que l’on voudra des racines réelles de l’équation (27).

Solution. — On commencera par déterminer, à l’aide du problème précédent, deux limites, l’une en plus et l’autre en moins, de chaque racine réelle et positive. Supposons en particulier que la racine a soit de cette espèce, et désignons par x0,X les deux limites inférieure et supérieure à cette racine. Si l’on forme deux sommes différentes, la première avec les termes positifs du polynôme F⁡(x), la seconde avec les termes négatifs pris en signe contraire, celle qui sera la plus petite pour x=x0 deviendra la plus grande pour x=X. Représentez cette somme par φ(x) et l’autre par χ(x). Les deux fonctions entières φ(x),χ(x) jouiront des propriétés énoncées dans les théorèmes II et III ; et, par suite, si la fonction φ(x) est telle qu’on puisse facilement résoudre les équations de la forme

les formules (7) et (16) fourniront immédiatement des valeurs de plus en plus approchées de la racine a. C’est ce qui arrivera, par exemple, toutes les fois que la fonction φ(x) se présentera sous la forme

B,C,D étant trois nombres entiers quelconques, et n un nombre entier égal ou inférieur à m; puisqu’alors on obtiendra les termes successifs des séries (6) et (15) par des extractions de racines du degré n. Si la fonction φ(x) n’est pas de la forme que nous venons d’indiquer, on pourra facilement l’y ramener, en ajoutant aux deux membres de l’équation

un polynome entier ψ(x) dont tous les termes soient positifs. En effet, il est clair que les valeurs de φ(x) et de χ(x), modifiées par l’addition d’un semblable polynome, conserveront toujours les mêmes propriétés. On peut, au reste, attribuer au polynôme ψ(x) une infinité de valeurs différentes. Supposons, par exemple,

La valeur de φ(x), modifiée par l’addition du polynôme ψ(x), deviendra

si l’on suppose

ou bien

si l’on suppose

etc. Il est bon de remarquer à ce sujet : 1o qu’on peut toujours choisir la fonction entière ψ(x) de manière à obtenir l’unité pour le nombre B; 2o que, dans beaucoup de cas, l’un des nombres C,D se trouvera réduit à zéro.

Après avoir déterminé par la méthode précédente les racines réelles et positives de l’équation (27), il suffira évidemment pour obtenir ses racines négatives de chercher par la même méthode les racines positives de l’équation

Scolie. — Outre la méthode d’approximation que nous venons d’indiquer, il en existe plusieurs autres, parmi lesquelles on doit remarquer celle de Newton. Elle suppose que l’on connaît déjà une valeur approchée ξ de la racine que l’on cherche, et consiste à prendre pour correction de cette valeur la quantité a déterminée par l’équation

Toutefois, cette dernière méthode n’étant pas toujours applicable, il importe d’examiner dans quels cas on peut l’employer. Nous allons établir à ce sujet les propositions suivantes :

Théorème IV. — Supposons que, a désignant l’une quelconque des racines réelles positives ou négatives de l’équation (27), et ξ une valeur approchée de cette racine, on détermine α par le moyen de l’équation (55). Si α est assez petit, abstraction faite du signe, pour que dans le polynome (56) la valeur numérique du premier terme surpasse la somme des valeurs numériques de tous les autres, alors, des deux quantités

la seconde sera plus approchée de a que la première.

Démonstration. — Nous avons déjà vu (problème II, scolie IV) que, dans l’hypothèse admise, la racine a se trouve seule renfermée entre les limites

Cela posé, si l’on prend

z sera une quantité comprise entre les limites 0, 2α, et propre à vérifier l’équation

ou, ce qui revient au même, la suivante :

Si maintenant on fait, pour plus de commodité,

et que l’on ait égard à la formule (55), l’équation (67) deviendra

d’où il résulte que, en prenant ξ+α au lieu de ξ pour valeur approchée de a, on commettra une erreur égale, non plus à la valeur numérique de z, mais à celle de qz2. D’ailleurs, le polynôme (56) étant de même signe que son premier terme F1⁡(ξ), les deux polynômes

jouiront évidemment de la même propriété ; ce qui exige que la valeur numérique de 2αq, et a fortiori celle de qz, restent inférieures à 12. On en conclura immédiatement que la valeur numérique de qz2 est inférieure à celle de 12z. Ainsi des deux erreurs que l’on commet en prenant

pour valeurs approchées de a, la seconde est plus petite que la moitié de la première.

Scolie I. — Comme on tire de l’équation (69)

et que la valeur numérique de qz est inférieure à 12, on est assuré que la valeur de z restera toujours comprise entre les limites

Scolie II. — En résolvant l’équation (69) comme si la valeur de q était connue, on trouve

Le radical 1−4αq est ici affecté d’un double signe. Mais, puisque la valeur de z doit rester plus petite que celle de 2α, il est clair qu’on devra préférer le signe inférieur. On aura donc

Par conséquent cette valeur renfermera tous les chiffres décimaux communs aux deux expressions réduites en nombres.

Scolie III. — Supposons que des deux quantités q0,Q la seconde ait la plus grande valeur numérique, et que cette valeur numérique soit inférieure à l’unité. Alors, si la différence a−ξ=z est, abstraction faite du signe, plus petite qu’une unité décimale de l’ordre n, c’est-à-dire si l’on a

la différence

sera plus petite, abstraction faite du signe, qu’une unité décimale de l’ordre 2n; en sorte qu’on trouvera

Ainsi, en prenant ξ+α au lieu de ξ pour valeur approchée de la racine a, on doublera le nombre des décimales exactes.

Si l’on supposait la valeur numérique de Q inférieure, non seulement à l’unité, mais encore à 0,1, on conclurait de la formule (74)

Plus généralement, si l’on suppose cette valeur numérique inférieure à (110)r, r désignant un nombre entier quelconque, la formule (74) entraînera la suivante

Enfin, si la valeur de Q est supérieure à l’unité, mais inférieure à (10)r, on trouvera

Scolie IV. — L’erreur que l’on commet en prenant ξ+α pour valeur approchée de a, ou la valeur numérique du produit qz2, peut elle-même se calculer par approximation. En effet, si l’on a égard à l’équation (69), on trouvera

Or, supposons la valeur numérique de 2α, par conséquent celle de z, inférieure à (110)n, et la valeur numérique de Q, par conséquent celle de q, inférieure à (10)∓r, n et r désignant deux nombres entiers. On aura évidemment

et

De plus, si la valeur numérique de la fraction

est reconnue inférieure à (10)∓s, s désignant encore un nombre entier, on pourra prendre

pour valeur approchée du terme qα2, sans craindre une erreur plus considérable que

Par suite, si l’on choisit ξ+α−α2F2⁡(ξ)F1⁡(ξ), au lieu de ξ+α, pour valeur approchée de la racine a, c’est-à-dire si l’on pose

l’erreur commise sur la racine n’affectera plus que les unités décimales de l’ordre marqué par le plus grand des trois nombres

Dans le cas particulier où la valeur numérique de Q est inférieure à (110)r, et celle de la fraction (78) à (110)s, la nouvelle erreur devient plus petite que

Il suffit donc alors de substituer le second membre de l’équation (79) à la quantité ξ pour tripler le nombre des chiffres décimaux exacts dans la valeur approchée de a. C’est ce qui arrive encore, à très peu près, quand le nombre n devient très considérable. Ces résultats sont conformes à ceux que M. Nicholson a obtenus dans un Ouvrage récemment publié à Londres, et qui a pour titre : Essay on involution and evolution, etc.

Théorème V. — Les mêmes choses étant posées que dans le théorème précédent, concevons que le premier terme du polynome (56), c’est-à-dire du polynóme qui représente le développement de F1⁡(ξ+2α), ait une valeur numérique supérieure, non seulement à la somme des valeurs numériques de tous les autres termes, mais encore au double de cette somme. Alors, si l’on désigne par ξ1 une quantité comprise entre les limites

la seconde des deux quantités

sera plus approchée de a que la première.

Démonstration. — Pour établir la proposition qu’on vient d’énoncer, il suffit de faire voir que la valeur numérique de la différence

est supérieure à celle de

ou, ce qui revient au même, que la fraction

c’est-à-dire, en d’autres termes,

sont deux expressions de même signe. Or, si l’on fait

z et β seront deux quantités de même signe comprises entre les limites 0,2α; et les expressions (80), après le développement des fonctions

deviendront respectivement

Comme, dans chacun de ces derniers polynômes, le coefficient de Fn(ξ) a une valeur numérique évidemment inférieure à celle de l’une des quantités

et par conséquent au double de la valeur numérique du produit

il est clair qu’ils seront l’un et l’autre de même signe que F1⁡(ξ), si la condition énoncée dans le théorème V se trouve remplie. Donc, etc.

Scolie I. — Les erreurs commises, lorsqu’on prend successivement

pour valeurs approchées de la racine a, sont respectivement égales aux valeurs numériques des deux quantités

et

puis, en développant les fonctions F⁡(ξ+z),F⁡(ξ+β),F1⁡(ξ+β),

Cela posé, concevons que, pour toutes les valeurs de β et de z comprises entre 0 et 2α, la valeur numérique du polynôme

reste inférieure à la limite M, et celle du polynôme

supérieure à la limite N. Si l’on a

et

n et r désignant deux nombres entiers quelconques, on conclura de l’équation (83)

Il est essentiel de remarquer que, pour obtenir des valeurs convenables de M et de N, il suffit : 1o de remplacer dans le polynôme (84) z et β par 2α, puis de calculer la somme des valeurs numériques de tous les termes ; 2o de remplacer dans le polynôme (85) β par 2α, et de chercher ensuite la différence entre la valeur numérique du premier terme et la somme des valeurs numériques de tous les autres.

les quantités ξ1,ξ2,ξ3,… seront des valeurs de plus en plus approchées de la racine a. Si d’ailleurs on attribue aux nombres M et N les mêmes valeurs que dans le scolie I, alors, en supposant

on en conclura

Ces dernières formules renferment la proposition énoncée par M. Fourier dans le Bulletin de la Société philomathique (livraison de mai 1818), relativement au nombre de décimales exactes que fournit à chaque opération nouvelle la méthode de Newton.

Toutes les fois que la fraction MN est inférieure à l’unité, on peut prendre r=0, et par suite les différences successives entre la racine a et ses valeurs approchées

sont respectivement plus petites que les nombres

Donc alors le nombre des décimales exactes se trouve doublé pour le moins à chaque opération nouvelle.

Les recherches précédentes fournissent plusieurs méthodes de résolution pour les équations numériques. Afin de faire mieux sentir les avantages que présentent ces méthodes, je vais les appliquer aux deux équations

et

Si nous considérons d’abord l’équation (90), nous trouverons (théorème III, scolie II) qu’elle a une seule racine positive comprise entre les deux limites

De plus, la valeur positive de x propre à vérifier l’équation

satisfera (problème I, scolie IV) à la condition

ou, ce qui revient au même, à la suivante :

La racine dont il s’agit sera donc renfermée entre les nombres 2,09 et 2,15,…; en sorte que sa valeur, approchée à moins d’un dixième près, sera 2,1. Pour obtenir une valeur plus exacte, nous observerons qu’on a dans le cas présent

et que, si l’on prend

la condition énoncée dans le théorème IV sera remplie. Cela posé, comme on tirera de l’équation (55)

on trouvera pour les nouvelles valeurs approchées de l’inconnue x

et

Enfin, comme, la valeur exacte de x étant présentée sous la forme x=ξ+z, z sera une quantité comprise entre les limites 0,2α, et que par suite on aura évidemment

on en conclura (théorème IV, scolies III et IV) que, en prenant

on commet une erreur plus petite que 0,0001, et en prenant

une erreur plus petite que 0,000001.

Au lieu d’employer les formules générales, on pourrait effectuer le calcul de la manière suivante. Après avoir trouvé 2,1 pour la valeur approchée de x, on fera dans l’équation (90)

et l’on en tirera, en divisant tous les termes par le coefficient de

ou, ce qui revient au même.

la valeur de q étant déterminée par la formule

Le double du premier terme de l’équation (92) est, à très peu près, 0,01; et, comme le premier membre de cette équation fournit deux résultats de signes contraires lorsqu’on y fait successivement

on peut affirmer qu’elle a une racine réelle comprise entre les limites 0 et −0,01. Pour démontrer que cette racine est unique, il suffit d’observer que, en vertu de la formule (60), l’équation

et que cette dernière ne saurait être vérifiée par aucune valeur de z renfermée entre les limites dont il s’agit. De plus, il est clair que, pour une semblable valeur de z, la quantité q déterminée par la formule (94) reste comprise entre −0,560 et −0,561; et, comme on tire de l’équation (93)

on en conclura : 1o en supposant −q=0,560,

2o en supposant −q=0,561,

Par suite, la valeur réelle et positive de x propre à vérifier l’équation (90) sera comprise entre les limites

et

Cette équation a donc une racine positive unique à très peu près égale à

Il est d’ailleurs facile de s’assurer qu’elle n’a point de racines négatives. Car, si elle en avait une seule, on pourrait satisfaire par une valeur positive de x à la formule

et cette valeur de x (voir le scolie V du problème I) serait en même temps inférieure à la racine positive de l’équation

c’est-à-dire à

et supérieure à la racine de l’équation

ce qui est absurde.

Passons maintenant à l’équation (91), et cherchons en premier lieu ses racines positives. Pour avoir une limite supérieure aux racines de cette espèce, il suffira d’observer que, l’équation dont il s’agit pouvant se mettre sous la forme

on en tire (problème I, scolie IV), en supposant x positif,

et, par suite,

On peut donc prendre 74 pour une valeur approchée de la plus grande racine positive. Cela posé, si l’on fait dans l’équation (91)

on trouvera

ou, ce qui revient au même,

la valeur de q étant déterminée par la formule

Le double du premier terme de l’équation (97) est 0,1; et, comme le premier membre de cette équation change de signe lorsqu’on passe de z=0 à z=−0,1, tandis que le polynôme

reste constamment positif dans cet intervalle, il en résulte qu’elle a une racine réelle, mais une seule, comprise entre les limites 0 et −0,1. La valeur correspondante de q est évidemment renfermée entre les deux quantités

et l’on tire d’ailleurs de l’équation (98)

Si dans cette dernière équation on fait successivement

on trouvera pour les valeurs correspondantes de z

et l’on en conclura que la plus grande racine positive de l’équation proposée est renfermée entre les limites

et

Donc, si l’on appelle a cette plus grande racine, sa valeur approchée à onze cent-millièmes près sera donnée par la formule

En partant de cette première valeur approchée, on pourra par une seule opération en obtenir une seconde dans laquelle l’erreur ne portera plus que sur les décimales du douzième ordre.

Outre la racine a que nous venons de considérer, l’équation (91) admet évidemment une racine négative égale, au signe près, à la racine positive unique de l’équation

et par conséquent renfermée (théorème III, scolie II) entre les limites

on en conclura

On pourra donc prendre

D’ailleurs, en vertu de ce qui précède, on a encore

et, par suite,

Cela posé, on trouvera (problème II, scolie II)

et l’on aura en conséquence

Après avoir reconnu, comme on vient de le faire, que la racine b est inférieure à la limite 1,40, on supposera

L’équation (91) donnera dans cette hypothèse

ou, ce qui revient au même,

la valeur de q étant déterminée par la formule

reste constamment positif dans l’intervalle, il en résulte qu’elle a une seule racine réelle comprise entre les limites 0, −0,1. La valeur correspondante de q est évidemment renfermée entre les deux quantités

En substituant successivement ces deux quantités à la place de la lettre q dans l’équation (100), on obtiendra deux nouvelles limites de l’inconnue z, savoir

et

puis l’on en conclura que la racine positive b est comprise entre

et

On obtiendra donc la valeur approchée de cette racine à un dix-millième près, si l’on prend

Quant à la racine négative c de l’équation (91), nous savons déjà qu’elle est comprise entre les limites

On aura donc sa valeur approchée à une unité près, si on la suppose égale à −3. Cela posé, faisons dans l’équation (91)

On trouvera

la valeur de q étant déterminée par la formule

De plus, on reconnaîtra facilement : 1o que l’équation (106) a une racine réelle, mais une seule, comprise entre les limites 0,0,1; 2o que la valeur correspondante de q est renfermée entre les deux nombres

3o que ces deux nombres substitués à la place de la lettre q dans l’équation (100) fournissent deux nouvelles valeurs approchées de z, savoir

et

Par suite, la valeur approchée de c à un cent-millième près sera

Au reste, on aurait pu déduire immédiatement la valeur approchée de c des formules (101) et (105). En effet, puisque dans l’équation (91) le coefficient de x2 se réduit à zéro, on en conclut

et, par conséquent, à très peu près,

Pour terminer cette Note, nous présenterons ici deux théorèmes dont le second comprend la règle énoncée par Descartes relativement à la détermination du nombre des racines positives ou négatives qui appartiennent à une équation de degré quelconque. Dans ce dessein, nous allons d’abord examiner le nombre des variations et des permanences de signes que peut offrir une suite de quantités, lorsqu’on suppose les différents termes de cette suite comparés l’un à l’autre, dans l’ordre où ils se succèdent.

Soit

la suite que l’on considère, composée de m+1 termes. Si aucun de ces termes ne se réduit à zéro, le nombre des variations de signe qu’on obtiendra en les comparant deux à deux, dans l’ordre où ils se succèdent, sera complètement déterminé. Mais, si quelques termes se réduisent à zéro, comme on pourra, dans cette hypothèse, fixer arbitrairement le signe de chacun d’entre eux, le nombre des variations de signe dépendra de cette fixation même, de manière cependant à ne pouvoir s’abaisser au-dessous d’un certain minimum, ni s’élever au-dessus d’un certain maximum. Une semblable remarque peut être faite sur le nombre des permanences de signe. Ajoutons que, pour obtenir le nombre maximum des variations de signe, il suffit de considérer chaque terme qui s’évanouit comme affecté d’un signe contraire à celui du terme précédent. Concevons, par exemple, que la suite (109) se compose des quatre termes

Le premier de ces termes étant positif, on obtiendra le nombre maximum des variations de signe, en considérant le second terme comme négatif, et le troisième comme positif, ou, ce qui revient au même, en écrivant

Par suite, dans ce cas particulier, le nombre maximum dont il s’agit sera égal à 3. On aurait obtenu au contraire le nombre minimum des variations de signe, égal à l’unité, en affectant chaque terme nul d’un signe semblable à celui du terme précédent, c’est-à-dire en écrivant

Ces principes étant admis, on établira sans difficulté les propositions suivantes :

Théorème VI. — Supposons que, la constante h étant réelle et positive, on multiplie le polynôme

par le facteur linéaire x+h. Cette multiplication n’augmentera pas le

nombre maximum des variations de signe entre les coefficients successifs des puissances descendantes de la variable z.

Démonstration. — En multipliant le polynôme (110) par x+h, on obtient un nouveau polynome dans lequel les puissances descendantes de la variable ont pour coefficients respectifs les quantités

Il suffira donc de prouver que le nombre des variations de signe ne croît pas dans le passage de la suite (109) à la suite (111), lorsqu’on a porté ce nombre au maximum dans l’une et l’autre suite, en affectant chaque terme qui s’évanouit d’un signe contraire à celui du terme précédent. Or, je dis en premier lieu que, les signes étant fixés d’après cette règle, chaque terme de la suite (111), représenté par un binôme de la forme

prendra le même signe que l’un des termes an,an−1 de la suite (109). Cette assertion est également évidente dans les deux cas qui peuvent se présenter, savoir : 1o lorsque les deux termes an−1,an sont originairement, ou en vertu de la règle adoptée, affectés de signes contraires, par exemple lorsque an s’évanouit ; 2o lorsque, an ayant une valeur différente de zéro, an−1, est affecté du même signe que an. En conséquence, si l’on attribue aux quantités

les mêmes signes qu’aux termes correspondants de la suite (109), on pourra, sans altérer en aucune manière la succession des signes dans la suite (111), y remplacer chaque binôme de la forme

par l’un des deux monômes an,han−1. En opérant ainsi, on obtiendra une nouvelle suite dans laquelle chaque terme de la forme an se trouvera suivi d’un autre terme égal, soit au monôme an+1, soit au monôme han, qui est la seconde partie du binôme an+1+han, tandis que chaque terme de la forme han se trouvera suivi du monôme han+1, ou du monôme an+2, qui est la première partie du binôme an+2+han+1. Cela posé, concevons que dans la nouvelle suite on distingue : 1o chaque terme de la forme an auquel succède un autre terme de la forme han; 2o chaque terme de la forme han auquel succède un autre terme de la forme an+2; et soient respectivement

les différents termes de l’une et l’autre espèce rangés d’après l’ordre de grandeur des indices qui affectent la lettre a. La nouvelle suite, composée des monômes

ne présentera évidemment que des variations de signe propres à la suite (109) avec celles qui peuvent naître dans le passage de hau à au+2, de haw à aw+2,…. D’ailleurs il est aisé de voir que, si les deux quantités

ou, ce qui revient au même,

sont affectés de signes contraires, la variation de signe correspondante ne fera que remplacer une autre variation de signe propre à la suite (109), savoir celle qui avait lieu entre le terme au+1 et l’un des deux termes au, au+2. Une remarque toute semblable s’applique au cas où les monômes haw, aw+2 sont affectés de signes contraires, etc. On peut donc conclure que le nombre maximum des variations de signe n’augmente pas lorsqu’on passe de la suite (109) à la suite (113), et par conséquent à la suite (111); ce qu’il fallait démontrer.

Corollaire. — Si l’on multiplie le polynôme (110) par plusieurs facteurs linéaires de la forme

h,h′,h″,… désignant des quantités positives, on n’augmentera pas le nombre maximum des variations de signes entre les coefficients successifs des puissances descendantes de la variable x.

Théorème VII. — Soient, pour le polynome

m′ le nombre minimum des permanences de signes, et m″ le nombre minimum des variations de signe entre les coefficients successifs des puissances descendantes de x. Alors, dans l’équation

le nombre des racines négatives sera égal ou inférieur à ma,′ le nombre des racines positives égal ou inférieur à m″, et le nombre des racines imaginaires égal ou supérieur à la différence

Démonstration. — Pour établir la première partie du théorème, j’observe que, si l’on appelle h,h′,h″,… les racines négatives de l’équation (114), le polynôme F⁡(x) sera divisible par le produit

Nommons Q le quotient. D’après le corollaire du théorème précédent, le nombre maximum des variations de signe dans le polynôme F⁡(x) sera égal ou inférieur au nombre maximum de ces variations dans le polynôme Q, et par conséquent au degré de ce dernier polynôme. Par suite, le nombre minimum des permanences de signe dans le polynôme F⁡(x) sera égal ou supérieur à la différence entre le nombre m et le degré du polynôme Q. c’est-à-dire au nombre des racines réelles et négatives de l’équation

Pour démontrer la seconde partie du théorème VII, il suffira de remarquer que, en écrivant −x au lieu de x dans l’équation (114), on change à la fois les racines positives en négatives, les variations de signe en permanences, et réciproquement.

Enfin, comme cette équation, étant du degré m, doit avoir m racines réelles ou imaginaires, il est clair que la troisième partie du théorème est une conséquence immédiate des deux autres.

Corollaire. — Pour montrer une application du théorème précédent, considérons en particulier l’équation

2o en supposant m impair,

Par suite, l’équation (115) n’a point de racines réelles dans la première hypothèse, et ne peut en avoir qu’une dans la seconde, savoir, une racine réelle négative.

‌

## Note IV

#### NOTE IV.

Désignons par φ la fonction dont il s’agit. Ainsi qu’on l’a déjà remarqué (Chap. III, § II), chaque terme de son développement sera équivalent, abstraction faite du signe, au produit des diverses variables rangées dans un certain ordre et respectivement élevées aux puissances marquées par les nombres

De plus, il est aisé de voir que tous les produits de cette espèce peuvent se déduire les uns des autres à l’aide d’un ou de plusieurs échanges opérés entre les variables prises deux à deux. Ainsi, par exemple, on déduira le produit

d’un quelconque des produits de même forme, en faisant passer successivement par de semblables échanges la lettre x à la première place, puis la lettre y à la seconde, puis la lettre z à la troisième, etc. Comme d’ailleurs la fonction φ change de signe, en conservant au signe près la même valeur, toutes les fois qu’on échange deux variables entre elles, on devra conclure : 1o que le développement de cette fonction renferme tous les produits ci-dessus mentionnés, pris les uns avec le signe +, les autres avec le signe −; 2o que, dans le même développement, deux produits, choisis au hasard, sont affectés du même signe, ou de signes contraires, suivant qu’on peut les déduire l’un de l’autre par un nombre pair ou par un nombre impair d’échanges. En partant de ces remarques, on établira sans difficulté la proposition suivante :

Théorème I. — Joignez au produit

tous ceux que l’on peut en déduire à l’aide d’un ou de plusieurs échanges successivement opérés entre les variables

prises deux à deux. Le nombre des produits que vous obtiendrez sera

et ils se partageront en deux classes distinctes, de telle manière qu’on ne pourra jamais déduire l’un de l’autre deux produits d’une même classe que par un nombre pair d’échanges, ni deux produits de classe différente que par un nombre impair d’échanges. Cela posé, si l’on ajoute tous les produits d’une classe pris avec le signe + aux produits de l’autre classe pris avec le signe −, on trouvera pour somme, suivant qu’on donnera le signe + aux produits d’une classe ou à ceux de l’autre, soit le développement de +φ, soit le développement de −φ.

Il suffit évidemment d’avoir égard à la proposition précédente pour construire le développement de la fonction alternée +φ. Toutefois on doit remarquer encore un autre théorème, à l’aide duquel on peut décider immédiatement si deux produits, pris au hasard dans le développement dont il s’agit, s’y trouvent affectés du même signe ou de signes contraires. Nous nous contenterons d’énoncer ici ce second théorème, sans en donner la démonstration qu’on déduira sans peine des principes que nous avons exposés.

Théorème II. — Pour décider si, dans le développement de la fonction alternée ±φ, deux produits de la forme

sont affectés du même signe, ou de signes contraires, on distribuera les variables

en plusieurs groupes, en ayant soin de faire entrer deux variables dans un même groupe toutes les fois qu’elles porteront le même exposant dans les deu.r produits que l’on considère, et formant un groupe isolé de chaque variable qui n’aura pas changé d’exposant dans le passage du premier produit au second. Cela posé, les deux produits seront affectés du même signe, si la différence du nombre total des variables au nombre des groupes est un nombre pair, et ils seront affectés de signes contraires, si cette différence est un nombre impair.

On facilite l’usage du théorème qui précède, en écrivant les deux produits l’un sur l’autre, et rangeant dans chacun d’eux les variables d’après l’ordre de grandeur des exposants qu’elles portent.

Pour appliquer à un exemple les deux théorèmes ci-dessus énoncés, considérons en particulier cinq variables

Le produit de leurs différences, ou, si l’on veut, la fonction alternée

fournira un développement composé de cent vingt termes respectivement égaux à cent vingt produits dont soixante seront précédés du signe +, et soixante du signe −. L’un des produits affectés du signe + sera celui qui a pour facteurs les premières lettres des binômes

savoir

Pour juger si un autre produit tel que

doit être pris avec le signe + ou avec le signe −, il suffira d’observer que, si l’on compare les deux produits dont il est ici question sous le rapport des mutations qui ont lieu entre les variables données lorsqu’on passe de l’un à l’autre, on sera conduit à partager ces mêmes variables en trois groupes, dont l’un renfermera la seule variable x, un second les trois variables y,z,v, et un troisième la seule variable u. Si du nombre des variables égal à 5 on retranche le nombre des groupes égal à 3, on aura pour reste 2, c’est-à-dire un nombre pair. Par conséquent les deux produits devront être affectés du même signe ; et, puisque le premier est précédé du signe +, le second devra l’être également.

‌

## Note V

#### NOTE V.

Lorsqu’on veut déterminer une fonction entière de x, du degré n−1, d’après un certain nombre de valeurs particulières supposées connues, il suffit d’avoir égard à la formule (1) du Chapitre IV (§ 1). Cette formule, donnée pour la première fois par Lagrange, pourrait facilement se déduire des principes exposés dans le paragraphe I du Chapitre III. En effet, désignons par

la fonction cherchée, et par

ses valeurs particulières correspondantes aux valeurs

de la variable x. Les inconnues du problème seront les coefficients a,b,c, …,h des diverses puissances de x dans le polynôme u; et l’on aura, pour déterminer ces inconnues, les équations de condition

Cela posé, pour obtenir la valeur explicite de la fonction u, il s’agira uniquement d’éliminer les coefficients a,b,c,…,h entre les formules (1) et (2). On y parviendra en ajoutant l’équation (1) aux équations (2), après avoir multiplié ces dernières par des quantités choisies de manière à faire disparaître la somme des seconds membres. Soient

les quantités dont il s’agit. On trouvera

et, par suite,

attendu que les quantités

devront être assujetties aux équations de condition

Si l’on résout ces nouvelles équations par la méthode exposée dans le Chapitre III (§ I), on obtiendra les formules

en vertu desquelles l’équation (3) se réduit à la formule de Lagrange.

Au reste, la formule de Lagrange est comprise dans une autre plus générale à laquelle on se trouve conduit, lorsqu’on cherche à déterminer, d’après un certain nombre de valeurs particulières supposées connues, non plus une fonction entière, mais une fonction rationnelle de la variable x. Concevons, pour fixer les idées, que cette fonction rationnelle doive être de la forme

Alors les inconnues du problème seront les coefficients

ou, pour mieux dire, les rapports

dont le nombre est n+m. Il est aisé d’en conclure que la fonction u sera complètement déterminée, si l’on en connaît n+m valeurs particulières

correspondantes à n+m valeurs

de la variable x. On arrive encore aux mêmes conclusions, en faisant voir qu’une seconde fonction rationnelle de la forme

ne peut satisfaire aux mêmes conditions que la première, sans lui être identiquement égale. Supposons, en effet, que les fractions (6) et (9) deviennent égales entre elles pour les valeurs particulières de x comprises dans la série (8). L’équation

On ne peut donc résoudre que d’une seule manière la question proposée. On la résoudra effectivement en prenant pour valeur générale de u la fraction

dans laquelle le dénominateur doit être remplacé par l’unité, lorsqu’on suppose m=0, et le numérateur par le produit u0u1…um, lorsqu’on suppose n=1. Cela posé, on trouvera, pour m=0,

pour m=1,

............................................

pour n=1,

Il est bon de remarquer que la formule (12) est celle de Lagrange, et que pour en déduire la formule (14) il suffit de remplacer n−1 par m, puis de prendre pour inconnue la fonction 1u, supposée entière, au lieu de la fonction u.

‌

## Note VI

#### NOTE VI.

On appelle nombres figurés du premier, du second, du troisième ordre, etc. ceux qui servent de coefficients aux puissances successives de x dans les développements des expressions

Cette définition fournit un moyen facile de les calculer. En effet, nous avons prouvé, dans le Chapitre VI (§ IV), qu’on a, pour des valeurs réelles quelconques de et pour des valeurs numériques de x inférieures à l’unité,

Si dans l’équation précédente on pose μ=−(m+1), m désignant un nombre entier quelconque, on trouvera

Comme on a d’ailleurs évidemment

Les coefficients numériques des puissances successives de x dans le second membre de cette dernière formule, savoir

sont précisément les nombres figurés de l’ordre m. La suite de ces mêmes nombres ou la série (5) s’étend à l’infini. Son nième terme, c’est-à-dire la fraction

est à la fois le coefficient numérique de xn−1 dans le développement de (1+x)−m−1, et le coefficient de xm dans le développement de (1+x)n+m−1. De plus, si dans la série (5) on fait successivement

on obtiendra : 1o la suite des nombres naturels ou figurés du premier ordre

2o la suite des nombres qu’on nomme triangulaires ou figurés du second ordre, savoir

3o la suite des nombres qu’on appelle pyramidaux ou figurés du troisième ordre, savoir

Les nombres renfermés dans la (n+1)ième colonne verticale de ce Tableau sont les coefficients de la nième puissance d’un binôme. Pascal, dans son Traité du triangle arithmétique, a donné le premier la loi de formation de ces mêmes nombres. Newton a fait voir ensuite comment la formule établie d’après cette loi peut être étendue à des puissances fractionnaires ou négatives.

Plusieurs propriétés remarquables des nombres figurés se déduisent immédiatement de la formule (4) du Chapitre IV (§ III). Concevons, par exemple, que, après avoir remplacé dans cette formule n par n−1, on y suppose

m,m′ étant deux nombres entiers quelconques, on trouvera

De même, si, après avoir remplacé dans la formule (4) (Chap. IV, § III) n par n−1, on fait en outre

on en conclura

Lorsque dans l’équation précédente on suppose m′>=m, et en même temps n>=m′+2, on trouve

il est clair qu’elles entraîneront les deux propositions que je vais énoncer :

Théorème I. — Si, après avoir formé la suite des nombres figurés de l’ordre m, on ajoute les uns aux autres les n premiers termes de cette suite, on obtiendra pour somme le nième nombre figuré de l’ordre m+1.

Théorème II. — Si l’on désigne par m,m′ deux nombres entiers assujettis à la condition

et que dans le développement de (1−x)m′+1 on remplace les puissances successives de x par m′+2 termes consécutifs pris dans la suite des nombres figurés de l’ordre m, on obtiendra un résultat égal à zéro.

Corollaire I. Si l’on suppose que les différents termes de la suite

représentent successivement les nombres naturels, les nombres triangulaires et les nombres pyramidaux, on trouvera dans le premier cas

dans le second

et dans le troisième

Corollaire II. — Si l’on désigne généralement par

les nombres figurés de l’ordre m,

sera une série récurrente dont l’échelle de relation aura pour termes les quantités

c’est-à-dire les coefficients des puissances successives de x dans le développement de (1−x)m+1. Ainsi, par exemple, la série

dans laquelle les puissances successives de x ont pour coefficients les nombres triangulaires, est récurrente, et son échelle de relation se compose des quantités

Parmi les propriétés principales des nombres figurés, on doit remarquer encore celles que présentent les équations (7) et (9), lorsqu’on leur donne les formes suivantes :

Ajoutons que, dans la suite des nombres figurés de l’ordre n, le (n+1)ième terme équivaut à la somme des carrés des coefficients que renferme la nième puissance d’un binôme. En effet, si dans la formule (2) (Chap. IV, § III) on suppose à la fois x=n, y=n, on trouvera

‌

## Note VII

#### NOTE VII.

Soient

des quantités quelconques rangées sur des lignes horizontales et verticales, de telle manière que chaque série horizontale ou verticale renferme une infinité de termes. Le système de toutes ces quantités sera ce qu’on peut appeler une série double ; et ces quantités elles-mêmes seront les différents termes de la série, qui aura pour terme général

m,n désignant deux nombres entiers quelconques. Cela posé, concevons que l’on représente par

la somme des termes de la série (1) qui se trouvent compris dans le Tableau suivant

c’est-à-dire des termes qui portent à la fois un indice inférieur plus petit que n et un indice supérieur plus petit que m. Si la somme des termes restants, pris en tel ordre et en tel nombre que l’on voudra, devient infiniment petite pour des valeurs infiniment grandes de m et de n, il est clair que la somme sn(m), et toutes celles qu’on pourra en déduire en ajoutant à sn(m), quelques-uns des termes exclus du Tableau (2), convergeront, pour des valeurs croissantes de met de n, vers une limite fixe s. Dans ce cas, on dira que la série (1) est convergente, et qu’elle a pour somme la limite s. Dans le cas contraire, la série (1) sera divergente, et n’aura plus de somme.

Lorsque les termes exclus du Tableau (2), étant ajoutés les uns aux autres en nombre arbitraire, ne donnent jamais, pour des valeurs infiniment grandes de m et de n, que des sommes infiniment petites, on peut en dire autant a fortiori de ceux d’entre les mêmes termes qui appartiennent à une ou à plusieurs colonnes horizontales ou verticales du Tableau (1). Il suit immédiatement de cette remarque que, si la série double comprise dans le Tableau (1) est convergente, chacune des séries simples comprises dans les colonnes horizontales ou verticales du même Tableau le sera pareillement. Désignons, dans cette hypothèse, par

le résultat qu’on obtient en ajoutant les sommes des m premières séries horizontales du Tableau (1), c’est-à-dire les m premiers termes de la série simple

et par

le résultat qu’on obtient en ajoutant les sommes des n premières séries verticales, c’est-à-dire les n premiers termes de la série simple

s(m) sera évidemment la limite de l’expression sn(m) pour des valeurs croissantes de n, et sn la limite de la même expression pour des valeurs croissantes de m. Par suite, il suffira de faire croître indéfiniment m dans s(m) et n dans sn pour faire converger s(m) et sn vers la limite s. On peut donc énoncer la proposition suivante :

Théorème I. — Supposons que la série double comprise dans le Tableau (1) soit convergente : et désignons par s la somme de cette série. Les séries (3) et (4) seront également convergentes, et chacune d’elles aura encore pour somme la quantité s.

Concevons maintenant que les valeurs numériques des quantités comprises dans le Tableau (1) soient respectivement désignées par

Les termes du Tableau (1) qui se trouvent exclus du Tableau (2), étant ajoutés les uns aux autres en tel nombre que l’on voudra, fourniront évidemment une somme inférieure ou tout au plus égale (abstraction faite du signe) à la somme des termes correspondants du Tableau (5). Donc, si, pour des valeurs infiniment grandes des nombres m et n, cette dernière somme devient infiniment petite, il en sera de même a fortiori de la première ; ce qu’on peut encore exprimer en disant que, si la série double comprise dans le Tableau (5) est convergente, la série (1) le sera pareillement. J’ajoute qu’on sera complètement assuré de la convergence de la série double comprise dans le Tableau (5), toutes les fois que, les séries horizontales de ce Tableau étant convergentes, leurs sommes, savoir

formeront elles-mêmes une série simple convergente. En effet, soit, dans cette hypothèse, a un nombre aussi petit que l’on voudra. On pourra choisir m assez considérable pour que l’addition des sommes

et, par suite, celle des termes du Tableau (5) affectés d’un indice supérieur au moins égal à m, ne produise jamais un résultat plus grand que \varepsilon. De plus, le nombre m étant déterminé comme on vient de le dire, on pourra encore, puisque chacune des séries horizontales du Tableau (5) est convergente, choisir n assez considérable pour que chacune des sommes

soit égale ou inférieure à 12mε; auquel cas l’addition des termes qui, dans le Tableau (5), portent un indice supérieur plus petit que m et un indice inférieur au moins égal à n, ne produira jamais un résultat plus grand que 12ε. Les deux conditions précédentes étant remplies, il est clair que, dans la série (5), les termes affectés d’un indice supérieur au moins égal à m et d’un indice inférieur au moins égal à n ne pourront donner par leur addition mutuelle qu’une somme tout au plus égale à ε. Donc cette somme deviendra infiniment petite, si l’on attribue aux nombres m et n des valeurs infiniment grandes, puisque alors il sera permis de faire décroître ε au delà de toute limite assignable. Donc l’hypothèse admise entraîne la convergence de la série (5), et par suite celle de la série (1). En combinant ce principe avec le premier théorème, on en déduit une nouvelle proposition que je vais énoncer.

Théorème II. — Supposons que, toutes les séries horizontales du Tableau (1) étant convergentes, leurs sommes, savoir

forment encore une série convergente, et que cette double propriété des séries horizontales subsiste dans le cas même où l’on remplace chaque terme du Tableau (1) par sa valeur numérique. On pourra dès lors affirmer : 1o que toutes les séries verticales sont convergentes ; 2o que leurs sommes, savoir

forment encore une série convergente ; 3o enfin que la somme de la série (4) est précisément égale à celle de la série (3).

Corollaire I. Le théorème précédent subsiste lors même qu’on suppose quelques-unes des séries horizontales ou verticales composées d’un nombre fini de termes. En effet, chaque série de cette espèce peut être considérée comme une série convergente indéfiniment prolongée, mais dans laquelle tous les termes dont le rang surpasse un nombre donné s’évanouissent.

Corollaire II. Soient

deux séries convergentes qui aient respectivement pour sommes les deux quantités s,s′, et dont chacune reste convergente lors même qu’on réduit ses différents termes à leurs valeurs numériques. Si l’on forme le Tableau

on reconnaîtra sans peine que les séries horizontales de ce Tableau jouissent des propriétés énoncées dans le théorème II, et que leurs sommes sont respectivement

Par suite, en vertu du théorème II et de son premier corollaire, les sommes des séries verticales, savoir

formeront une nouvelle série convergente ; et la somme de cette nouvelle série sera égale à celle de la série (9), c’est-à-dire évidemment au produit ss′. On se trouve ainsi ramené par la considération des séries doubles au théorème VI du Chapitre VI (§ III).

Corollaire III. Si l’on appelle x le sinus d’un arc compris entre les limites −π2,+π2, et z sa tangente, on trouvera

Cela posé, puisque, en vertu de la formule (39) (Chap. IX, § II), on a, pour des valeurs numériques de z inférieures à l’unité,

on en conclura, pour des valeurs numériques de x inférieures à 12,

Comme les séries horizontales comprises dans le second membre de l’équation précédente remplissent évidemment les conditions énoncées dans le théorème II, tant que la variable x conserve une valeur numérique inférieure à 12, il en résulte que cette équation peut s’écrire ainsi qu’il suit :

De plus, si dans la formule (5) du Chapitre IV (§ III) on attribue à y la valeur négative −2, et à x l’une des valeurs positives 3,5,7,…, on en tirera successivement

et par suite on trouvera définitivement

Corollaire IV. — En vertu de la formule (20) (Chap. VI, § IV), on a, pour toutes les valeurs de x renfermées entre les limites −1 et +1,

ou, ce qui revient au même,

Comme les séries horizontales que comprend le second membre de l’équation précédente remplissent les conditions énoncées dans le théorème II, tant que la variable x conserve une valeur numérique inférieure à l’unité, il en résulte que cette équation peut s’écrire ainsi qu’il suit :

Mais on a déjà trouvé (Chap. VI, § IV, problème I, corollaire II)

l étant la caractéristique des logarithmes népériens. Les formules (13) et (14) devant s’accorder entre elles (voir le théorème VI du Chapitre VI, § IV), on en conclura, pour toutes les valeurs de x renfermées entre les limites −1 et +1,

Dans ce qui précède, nous n’avons considéré d’autres séries doubles, convergentes ou divergentes, que celles dont les différents termes sont des quantités réelles. Mais ce qui a été dit à l’égard de ces séries peut également s’appliquer au cas où leurs termes deviennent imaginaires, pourvu qu’alors on écrive partout expression imaginaire au lieu de quantité, et module au lieu de valeur numérique. Ces modifications étant admises, les théorèmes I et II subsisteront encore. C’est ce que l’on démontrera sans peine, en s’appuyant sur le principe suivant :

Le module de la somme de plusieurs expressions imaginaires est toujours inférieur à la somme de leurs modules.

Pour établir ce même principe, il suffit d’observer que, si l’on fait

ρ,ρ′,…,R désignant des quantités positives, on en conclura

et, par suite,

‌

## Note VIII

#### NOTE VIII.

Les formules dont il est ici question sont celles que nous avons construites en résolvant les deux premiers problèmes énoncés dans le paragraphe V du Chapitre VII, et qui s’y trouvent affectées des numéros (3), (4), (5), (6), (9), (10), (11) et (12). Elles donnent lieu aux remarques suivantes.

D’abord, si, dans le calcul à l’aide duquel on établit les formules (3), (4), (5) et (6), on substitue aux équations (12) du Chapitre VII (§ II) les équations (24) du Chapitre IX (§ II), on reconnaîtra immédiatement que les mêmes formules subsistent dans le cas où l’on remplace le nombre entier m par une quantité quelconque μ, tant que l’on suppose la valeur numérique de z inférieure à π4. Ainsi on aura, dans cette hypothèse,

et

De plus, en vertu des principes établis dans le Chapitre IX (§ II) et dans la Note précédente, on pourra développer, non seulement cos⁡μz et sin⁡μz, mais aussi les seconds membres des formules (1), (2), (3), (4), suivant les puissances ascendantes de μ; et, comme les coefficients de ces puissances devront alors être les mêmes dans le premier et le second membre de chaque formule, on obtiendra, en comparant deux à deux les coefficients dont il s’agit, une suite d’équations parmi lesquelles on distinguera celles que je vais écrire :

Nous supposerons toujours ici la variable z comprise entre les limites −π4, +π4. Mais on démontre facilement à l’aide du Calcul infinitésimal que, sans altérer les équations (1), (2), (3), (4), (5), (6),…, on peut y faire croître la valeur numérique de z jusqu’à π2. Ajoutons que, en prenant sin⁡z=x, on fait coincider l’équation (6) avec la formule (12) de la Note VII, et l’équation (5) avec la suivante :

Cette dernière se trouve dans les Mélanges d’Analyse, publiés en 1815 par M. de Stainville, répétiteur à l’École royale Polytechnique.

Concevons à présent que, dans les formules déjà citées du Chapitre VII (§ V), on attribue à la variable z une valeur imaginaire. On conclura sans peine des principes développés dans le Chapitre IX (§ III), qu’elles ne cesseront pas d’être exactes. Supposons, par exemple,

l étant la caractéristique des logarithmes népériens. Comme on aura, dans cette hypothèse,

on tirera des équations (3), (4), (5), (6) (Chapitre VII, § V): 1o pour des valeurs paires de m,

2o pour des valeurs impaires de m,

Les formules (9), (10), (11), (12) du paragraphe V (Chap. VII) fourniraient des résultats analogues.

Revenons maintenant à la formule (3) du même paragraphe. En vertu de cette formule, cos⁡mz est, pour des valeurs paires de m, une fonction entière de sin⁡z, du degré m; et, comme cette fonction doit s’évanouir, ainsi que cos⁡mz, pour toutes les valeurs de z comprises dans la suite

et, par conséquent, égale au produit de tous ces facteurs binômes par le coefficient numérique de sinmz, savoir

On aura donc, pour des valeurs paires de m,

Par des raisonnements semblables, on tirera des formules (4), (5) et (6) (Chap. VII, § V) : 1o pour des valeurs paires de m,

2o pour des valeurs impaires de m,

Si dans les quatre équations qui précèdent on réduit la partie constante de chaque facteur binôme à l’unité, en écrivant, par exemple,

les facteurs numériques des seconds membres deviendront évidemment égaux à ceux des termes qui, dans les formules (3), (4), (5), (6) du Chapitre VII (§ V), sont indépendants de \sin ou renferment sa première puissance, c’est-à-dire à l’unité ou au nombre m. En conséquence, on trouvera : 1o pour des valeurs paires de m,

2o pour des valeurs impaires de m,

De plus, si l’on observe qu’on a généralement

on reconnaitra sans peine que les équations (11), (12), (13) et (14) peuvent être remplacées par celles qui suivent

les deux premières se rapportant au cas où m est un nombre pair, et les deux dernières au cas où m est un nombre impair.

Les douze équations qui précèdent subsistent également, quelles que soient les valeurs réelles ou imaginaires attribuées à la variable z. On peut donc y remplacer cette variable par π2−z, par −1lx,…. Dans le premier cas, on obtient plusieurs équations nouvelles correspondantes aux formules (9), (10), (11), (12) du Chapitre VII (§ V). Dans le second cas, les équations (19) et (20) donnent respectivement, pour des valeurs paires de m,

et, pour des valeurs impaires de m,

ce qui s’accorde avec les résultats obtenus dans le Chapitre X (§ II).

Il nous reste encore à indiquer plusieurs conséquences assez remarquables que fournissent les équations (11) et (15), (12) et (16), (13) et (17), (14) et (18). Lorsqu’on développe leurs seconds membres suivant les puissances ascendantes de sin⁡z, les coefficients numériques de ces puissances doivent être évidemment les mêmes que dans les formules (3), (4), (5) et (6) du Chapitre VII (§ V). De cette seule observation on déduira immédiatement plusieurs équations nouvelles auxquelles satisferont les sinus des arcs

On trouvera, par exemple, pour des valeurs paires de m,

J’ajoute que, si l’on multiplie par (πm)2 les deux membres de chacune des équations (24) ou (26), on en conclura, en faisant croître m indéfiniment,

En effet, considérons, pour fixer les idées, la seconde des équations (24). En multipliant ses deux membres par (πm)2, on trouvera

Soit d’ailleurs n un nombre entier inférieur à m2. Désignons à l’ordinaire par la notation M⁡(a,b) une moyenne entre les quantités a et b. Enfin observons que le rapport xsin⁡x est toujours (voir la page 66) compris entre les limites 1, 1cos⁡x, \sin x et que l’on a par suite, pour des valeurs numériques de x inférieures à π2,

dont le premier, en vertu de l’équation (11) des Préliminaires, pourra être présenté sous la forme

tandis que le second, composé de m2−n−1 termes, tous inférieurs à 4n2, restera compris entre les limites 0 et 2mn2. Cela posé, l’équation (29) deviendra

et l’on en conclura immédiatement

Cette dernière formule subsiste, quels que soient les nombres entiers m et n, pourvu que l’on ait 12m>n. En outre, il est aisé de voir que, si l’on prend constamment pour 12m le plus petit des entiers supérieurs à na (a désignant un nombre compris entre 1 et 2), les rapports nm,mn2 convergeront ensemble, pour des valeurs croissantes de n, vers la limite zéro, et le second membre de la formule (30) vers la limite π26. Le premier membre devant avoir la même limite que le second, il en résulte : 1o que la série

sera convergente, ce que l’on savait déjà (voir le corollaire du théorème III, Chap. VI, § II); 2o que cette série aura pour somme π26.

L’équation (28) étant ainsi démontrée, on en tirera, en divisant ses deux membres par 4,

On aura par suite

Cette nouvelle formule s’accorde avec l’équation (27), qu’on peut déduire directement de la première des équations (24) ou (26).

Avant de terminer cette Note, nous ferons remarquer que, pour établir les huit formules (3), (4), (5), (6), (9), (10), (11) et (12) du Chapitre VII (§ V), il suffit de démontrer les quatre dernières, et qu’on y parvient très promptement en développant les équations (10) du Chapitre IX (§ I), savoir

Considérons, par exemple, l’équation (32). On en tirera, pour des valeurs numériques de z inférieures à l’unité,

Si dans ces dernières formules on remplace θ par z, et 2n ou 2n+1 par m, on obtiendra précisément les équations (10) et (11) du Chapitre VII (§ V). Les équations (9) et (12) du même paragraphe se déduiraient, par un calcul semblable, de la formule (31).

‌

## Note IX

#### NOTE IX.

Désignons par

une suite infinie de termes positifs ou négatifs, dont chacun soit supérieur à −1. Si les quantités

(l étant la caractéristique des logarithmes népériens), forment une série convergente dont la somme soit égale à s, le produit

convergera évidemment, pour des valeurs croissantes du nombre entier n, vers une limite finie et différente de zéro, équivalente à es. Si, au contraire, la série (2) est divergente, le produit (3) cessera de converger vers une limite finie différente de zéro. Dans le premier cas, on est convenu d’indiquer la limite du produit que l’on considère, en écrivant le produit de ses premiers facteurs suivi de …, comme on le voit ici,

La même notation peut être conservée dans le cas où cette limite s’évanouit.

Pour que la série (2) soit convergente, il est d’abord nécessaire que, le nombre n venant à croître indéfiniment, chacune des expressions

et, par suite, chacune des quantités

on trouvera, pour des valeurs de n très considérables,

±εn,±εn+1,… désignant encore des quantités infiniment petites ; puis l’on en conclura, en représentant par m un nombre entier quelconque, et par 1±ε une moyenne entre les facteurs 1±εn, 1±εn+1,…,

Concevons maintenant que, dans la formule précédente, on fasse croître le nombre m au delà de toute limite. Selon que chaque membre de la formule convergera ou non vers une limite fixe, la série (2) sera convergente ou divergente. Cela posé, l’inspection seule du second membre suffira pour établir la proposition que je vais énoncer.

Théorème I. — Si la série (1) et la suivante

sont l’une et l’autre convergentes, la série (2) le sera pareillement, et par suite le produit (3) convergera, pour des valeurs croissantes de n, vers une limite finie différente de zéro. Mais, si, la série (1) étant convergente, la série (8) est divergente, le second membre de la formule (7) ayant alors pour limite l’infini négatif, le produit (3) convergera nécessairement vers la limite zéro.

Corollaire I. — Si la série (2) étant convergente a tous ses termes positifs, ou si elle demeure convergente lors même qu’on réduit ses différents termes à leurs valeurs numériques, on sera évidemment assuré de la convergence de la série (8) ; et, en conséquence, le produit (3) aura pour limite une quantité finie différente de zéro. C’est ce qui arrivera, par exemple, si le produit en question se réduit à l’un des suivants :

Corollaire II. — — Comme la série

est convergente, tandis que les carrés de ses différents termes, savoir

forment une série divergente, il résulte du théorème I que le produit

a zéro pour limite.

Corollaire III. — Le théorème I subsiste évidemment dans le cas méème où parmi les premiers termes de la série (1) quelques-uns deviendraient inférieurs à −1. Seulement, lorsqu’on admet cette nouvelle hypothèse, on doit remplacer dans la série (2) les logarithmes des quantités négatives par les logarithmes de leurs valeurs numériques. Cela posé, il est clair que, pour des valeurs croissantes de n, le produit

convergera, quel que soit x, vers une limite finie différente de zéro.

Corollaire IV. — Toutes les fois que la série (1) est convergente, le produit (3) converge, pour des valeurs croissantes de n, vers une limite finie qui peut se réduire à zéro.

Lorsque la limite du produit (3) est finie, sans être nulle, on ne peut pas toujours assigner sa valeur exacte. Dans le petit nombre de produits de cette espèce auxquels correspond une limite connue, on doit distinguer le suivant

dont nous allons à présent nous occuper.

Quand, après avoir posé x=zπ, on fait croître n indéfiniment, le produit (9) converge vers une limite finie représentée par la notation

Pour déterminer cette limite, il suffira de recourir à l’équation (16) ou (18) de la Note précédente. Considérons, pour fixer les idées, l’équation (16). Si l’on y écrit partout zm au lieu de z, on trouvera, pour des valeurs paires m

et, par suite (en supposant la valeur numérique de z inférieure à π, et le nombre m égal ou supérieur à 2),

Soient d’ailleurs n un nombre entier inférieur à 12m, 1+α une quantité moyenne entre les rapports

Le second membre de l’équation (12) sera évidemment la somme des deux polynomes

dont le premier pourra être présenté sous la forme

tandis que le second prendra celle du produit

que l’on peut réduire (en vertu des principes établis dans la Note précédente) à

et l’on en conclura, en faisant, pour abréger,

puis, revenant des logarithmes aux nombres,

Supposons maintenant que, la valeur de n étant choisie arbitrairement, on prenne pour 12m le nombre entier immédiatement supérieur à na (a désignant un nombre fractionnaire ou irrationnel compris entre 1 et 2). Lorsque la valeur de n deviendra très considérable, les quantités nm,mn2, α,β,γ,δ seront infiniment petites, le produit

différera très peu de z, et par suite le second membre de l’équation (15) s’approchera indéfiniment de la limite

Le premier membre devant converger vers la même limite, on aura nécessairement

k désignant un nombre entier quelconque, puisque, dans cette hypothèse, les deux membres de l’équation s’évanouiraient en même temps.

L’équation (16), une fois établie, en fournira immédiatement plusieurs autres. Ainsi, par exemple, on en tirera, pour des valeurs réelles quelconques des variables x,y,z,

et

Si dans l’équation (17) on fait z=π2, on trouvera

et par suite on obtiendra le développement de π2 en facteurs, découvert par le géomètre Wallis, savoir

On trouverait de même, en faisant z=π4,

On pourrait déduire directement la même formule de l’équation (15) ou (17) (Note précédente), en y remplaçant z par zm, puis faisant converger le nombre m vers la limite ∞. Observons enfin qu’on tirera de l’équation (16), en y supposant la valeur numérique de inférieure à π,

Comme on a d’ailleurs, dans cette hypothèse,

la comparaison des coefficients des puissances semblables de z dans les formules (22) et (24) donnera les équations

dont la première s’accorde avec la formule (28) de la Note VIII. Les facteurs numériques 16,130,142,… qui entrent dans les seconds membres de ces équations sont ce qu’on appelle les nombres de Bernoulli. Ajoutons que, si l’on désigne par 2m un nombre pair quelconque, on aura généralement

Dans ce qui précède, nous avons seulement considéré des produits dont tous les facteurs étaient des quantités réelles, et des séries dont tous les termes étaient réels. Mais on doit remarquer : 1o que, en vertu des principes établis dans le Chapitre IX [voir l’équation (37) du § II, et l’équation (26) du § III], la formule (5) subsiste dans le cas même où la variable x devient imaginaire, pourvu que son module reste inférieur à l’unité ; 2o que le rapport

converge vers l’unité toutes les fois que la valeur réelle ou imaginaire attribuée à la variable s’approche indéfiniment de zéro ; 3o enfin que les équations (15), (16), (17) et (18) de la Note VIII subsistent également pour des valeurs réelles et pour des valeurs imaginaires de z. En partant de ces remarques, on parviendra bientôt à reconnaître comment on doit modifier les propositions et les formules ci-dessus démontrées dans le cas où les expressions

deviennent imaginaires. Ainsi, par exemple, on établira sans peine, à l’aide des formules (6), la proposition suivante, analogue au corollaire I du théorème I :

Théorème II. — Supposons que la série (1), étant imaginaire, demeure convergente quand on réduit ses différents termes à leurs modules respectifs. Le produit (3) convergera nécessairement, pour des valeurs croissantes de n, vers une limite finie réelle ou imaginaire.

De plus, on prouvera facilement que les équations (17) et (21) subsistent, lorsqu’on attribue à z une valeur imaginaire quelconque u+v−1; d’où il résulte : 1o qu’on peut exprimer par des produits composés d’un nombre infini de facteurs les expressions imaginaires

et les carrés de leurs modules, savoir

2o que les expressions

augmentées ou diminuées d’un multiple de la circonférence 2π. D’autre part, comme les expressions (29) et les sommes (30) sont des fonctions continues de v qui s’évanouissent toujours avec cette variable, on peut assurer que le multiple dont nous venons de parler se réduit à zéro.

Si l’on suppose en particulier u=o, on trouvera

On trouvera encore, en prenant u=π4,

et, en prenant u=v,

Enfin, si dans la formule (32) on suppose la valeur numérique de 4vπ inférieure à l’unité, les deux membres de cette formule pourront être développés suivant les puissances ascendantes de v, et la comparaison des coefficients des puissances semblables dans les développements dont il s’agit fournira les équations

dont la première coïncide avec l’équation (40) du Chapitre IX (§ II).

Concevons maintenant que, après avoir divisé par v les expressions (29) et les sommes (30), on fasse converger la variable v vers la limite zéro ; on trouvera, en passant aux limites,

Comme on a d’ailleurs généralement, pour des valeurs numériques de u inférieures à celles de a,

on tirera des formules (35) et (36), en supposant la valeur numérique de u plus petite que π2,

Par suite on aura, en vertu des équations (25) et (26),

Si l’on ajoute ces dernières, après y avoir remplacé u par 12u, on obtiendra le développement en série de

et l’on en conclura

Nous ne nous arrêterons pas davantage sur les conséquences qui dérivent de la formule (17). On peut consulter sur cet objet l’excellent Ouvrage d’Euler, qui a pour titre Introductio in Analysin infinitorum.