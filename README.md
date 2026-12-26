# math-test

An objective, sourced survey of the history of mathematics, starting with antiquity. A disposable personal test repository.

Scope: years up to and including 1900, with the current focus on antiquity. Not limited to the West: China, India, the Islamic world, Japan, Babylonia, Egypt, Mesoamerica and other regions are included. Only objective facts. The source for each entry is the primary literature itself — the work written by the mathematician, or, for anonymous material, the papyrus, tablet, or text itself. Websites and secondary literature are not cited as sources; links, where given, go only to digital reproductions, critical editions, or translations of the primary literature. No interpretation, evaluation, or narrative embellishment. Dates are given as ranges with the basis for the dating (manuscript date, estimated date of composition, lifetime, and so on), not asserted as single years where the evidence does not support that.

The timeline is split by era so that no single file grows without bound:

- [Before 1000 BCE](timeline/b20000-b01001.md)
- [1000–1 BCE](timeline/b01000-b00001.md)
- [1–500](timeline/00001-00500.md)
- [501–1000](timeline/00501-01000.md)
- [1001–1500](timeline/01001-01500.md)
- [1501–1700](timeline/01501-01700.md)
- [1701–1800](timeline/01701-01800.md)
- [1801–1900](timeline/01801-01900.md)

Primary texts are stored under `texts/`, one directory per work, named with a five-digit year prefix (`b00300-` for 300 BCE, `00820-` for 820 CE, `b20000-` for 20000 BCE), with a subdirectory per language (`el/`, `en/`, `zh/`, and so on) inside. The original-language text is included where obtainable, together with an English translation where a public-domain or free-license one exists; each file states its edition, translator, source and license.

Primary texts currently stored, in chronological order:

- [Plimpton 322](texts/b01800-plimpton-322/README.md) (akk, en)
- [YBC 7289](texts/b01700-ybc-7289/README.md) (akk, en)
- [Baudhayana Sulbasutra](texts/b00800-baudhayana-sulbasutra/README.md) (sa)
- [Mozi, Canon and Explanations](texts/b00400-mozi-canon/README.md) (zh)
- [Aristotle, Prior Analytics](texts/b00350-aristotle-prior-analytics/README.md) (en)
- [Autolycus, On the Moving Sphere](texts/b00310-autolycus-moving-sphere/README.md) (el)
- [Euclid, Elements](texts/b00300-euclid-elements/README.md) (el, en)
- [Archimedes, works](texts/b00250-archimedes-works/README.md) (el)
- [Apollonius, Conics](texts/b00200-apollonius-conics/README.md) (el)
- [Pingala, Chandahshastra](texts/b00200-pingala-chandahshastra/README.md) (sa)
- [Nicomachus, Introductio arithmeticae](texts/00100-nicomachus-introductio/README.md) (el)
- [Nine Chapters on the Mathematical Art](texts/00100-nine-chapters/README.md) (zh)
- [Zhoubi Suanjing](texts/00100-zhoubi-suanjing/README.md) (zh)
- [Sunzi Suanjing](texts/00400-sunzi-suanjing/README.md) (zh)
- [Zhang Qiujian Suanjing](texts/00480-zhang-qiujian-suanjing/README.md) (zh)
- [Aryabhata, Aryabhatiya](texts/00499-aryabhatiya/README.md) (sa)
- [Wang Xiaotong, Jigu Suanjing](texts/00626-jigu-suanjing/README.md) (zh)
- [Brahmagupta, Brahma-sphuta-siddhanta](texts/00628-brahma-sphuta-siddhanta/README.md) (sa)
- [al-Khwarizmi, Algebra](texts/00830-al-khwarizmi-algebra/README.md) (ar)
- [Ibn al-Haytham, Book of Optics](texts/01020-ibn-al-haytham-optics/README.md) (ar)
- [Shen Kuo, Mengxi Bitan](texts/01088-mengxi-bitan/README.md) (zh)
- [Bhaskara II, Lilavati](texts/01150-bhaskara-lilavati/README.md) (sa)
- [Qin Jiushao, Shushu Jiuzhang (Mathematical Treatise in Nine Sections)](texts/01247-shushu-jiuzhang/README.md) (zh)
- [Li Ye, Ceyuan Haijing](texts/01248-ceyuan-haijing/README.md) (zh)
- [Zhu Shijie, Siyuan Yujian](texts/01303-siyuan-yujian/README.md) (zh)
- [al-Kashi, Key to Arithmetic](texts/01427-al-kashi-key-to-arithmetic/README.md) (ar)
- [Regiomontanus, De triangulis omnimodis](texts/01464-regiomontanus-triangulis/README.md) (la)
- [Cardano, Ars Magna](texts/01545-cardano-ars-magna/README.md) (la)
- [Kepler, Astronomia nova](texts/01609-kepler-astronomia-nova/README.md) (la)
- [Napier, Mirifici logarithmorum canonis descriptio](texts/01614-napier-logarithms/README.md) (la)
- [Descartes, La Géométrie](texts/01637-descartes-geometrie/README.md) (fr)
- [Galileo, Discorsi](texts/01638-galileo-discorsi/README.md) (it)
- [Pascal, Traité du triangle arithmétique](texts/01654-pascal-triangle/README.md) (fr)
- [Wallis, Arithmetica Infinitorum](texts/01656-wallis-arithmetica-infinitorum/README.md) (la)
- [Newton, Principia](texts/01687-newton-principia/README.md) (en, la)
- [Jacob Bernoulli, Ars Conjectandi](texts/01713-bernoulli-ars-conjectandi/README.md) (la)
- [Euler, Introductio in analysin infinitorum](texts/01748-euler-introductio/README.md) (la)
- [Lagrange, Mécanique analytique](texts/01788-lagrange-mecanique/README.md) (fr)
- [Gauss, Disquisitiones Arithmeticae](texts/01801-gauss-disquisitiones/README.md) (la)
- [Cauchy, Cours d'analyse](texts/01821-cauchy-cours-analyse/README.md) (fr)
- [Fourier, Théorie analytique de la chaleur](texts/01822-fourier-heat/README.md) (fr)
- [Green, An Essay on the Application of Mathematical Analysis to the Theories of Electricity and Magnetism](texts/01828-green-essay/README.md) (en)
- [Jacobi, Fundamenta nova theoriae functionum ellipticarum](texts/01829-jacobi-fundamenta-nova/README.md) (la)
- [Galois, Œuvres mathématiques](texts/01832-galois-oeuvres/README.md) (fr)
- [Lobachevsky, Geometrische Untersuchungen zur Theorie der Parallellinien](texts/01840-lobachevsky-parallels/README.md) (de)
- [Grassmann, Die lineale Ausdehnungslehre](texts/01844-grassmann-ausdehnungslehre/README.md) (de)
- [Boole, Laws of Thought](texts/01854-boole-laws-of-thought/README.md) (en)
- [Riemann, Über die Anzahl der Primzahlen unter einer gegebenen Größe](texts/01859-riemann-primes/README.md) (de)
- [Dedekind, Stetigkeit und irrationale Zahlen](texts/01872-dedekind-cuts/README.md) (de)
- [Klein, Vergleichende Betrachtungen über neuere geometrische Forschungen](texts/01872-klein-erlangen/README.md) (de)
- [Frege, Begriffsschrift](texts/01879-frege-begriffsschrift/README.md) (de)
- [Peano, Arithmetices principia, nova methodo exposita](texts/01889-peano-arithmetices/README.md) (la)
- [Hilbert's problems](texts/01900-hilbert-problems/README.md) (en)

Verification: `npm test` checks the Markdown format (chronological order, a primary source on every entry, scope up to 1900, no evaluative wording).
