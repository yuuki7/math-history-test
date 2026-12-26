# Riemann, Über die Anzahl der Primzahlen unter einer gegebenen Größe (German)

- Language: German (original language).
- Edition: 1859, Monatsberichte der Berliner Akademie, as transcribed on German Wikisource.
- Source: https://de.wikisource.org/wiki/Über_die_Anzahl_der_Primzahlen_unter_einer_gegebenen_Größe
- License: CC BY-SA 4.0 (Wikisource transcription); the underlying text is public domain. Converted from the rendered Wikisource page to Markdown; figures are represented by their alternative text where present, and mathematical formulas by their alternative text.
- English translation: not yet added.

[671] Meinen Dank für die Auszeichnung, welche mir die Akademie durch die Aufnahme unter ihre Correspondenten hat zu Theil werden lassen, glaube ich am besten dadurch zu erkennen zu geben, daß ich von der hiedurch erhaltenen Erlaubniß baldigst Gebrauch mache durch Mittheilung einer Untersuchung über die Häufigkeit der Primzahlen; ein Gegenstand, welcher durch das Interesse, welches Gauß und Dirichlet demselben längere Zeit geschenkt haben, einer solchen Mittheilung vielleicht nicht ganz unwerth erscheint.

Bei dieser Untersuchung diente mir als Ausgangspunkt die von Euler gemachte Bemerkung, daß das Product

[672] wenn für p alle Primzahlen, für n alle ganzen Zahlen gesetzt werden. Die Function der complexen Veränderlichen s, welche durch diese beiden Ausdrücke, so lange sie convergiren, dargestellt wird, bezeichne ich durch ζ(s). Beide convergiren nur, so lange der reelle Theil von s größer als 1 ist; es läßt sich indeß leicht ein immer gültig bleibender Ausdruck der Function finden. Durch Anwendung der Gleichung

erhält man zunächst

Betrachtet man nun das Integral

von +∞ bis +∞ positiv um ein Größengebiet erstreckt, welches den Werth 0, aber keinen andern Unstetigkeitswerth der Function unter dem Integralzeichen im Innern enthält, so ergiebt sich dieses leicht als gleich

vorausgesetzt, daß in der vieldeutigen Function (−x)s−1=e(s−1)log⁡(−x) der Logarithmus von −x so bestimmt worden ist, daß er für ein negatives x reell wird. Man hat daher

das Integral in der eben angegebenen Bedeutung verstanden.

Diese Gleichung giebt nun den Werth der Function ζ(s) für jedes beliebige complexe s und zeigt, daß sie einwerthig und für alle endlichen Werthe von s, außer 1, endlich ist, so wie auch, daß sie verschwindet, wenn s gleich einer negativen geraden Zahl ist.

Wenn der reelle Theil von s negativ ist, kann das Integral, statt positiv um das oben angegebene Größengebiet, auch negativ um das Größengebiet welches sämmtliche übrigen complexen [673] Größen enthält erstreckt werden, da das Integral durch Werthe mit unendlich großem Modul dann unendlich klein ist. Im Innern dieses Größengebiets aber wird die Function unter dem Integralzeichen nur unstetig, wenn x gleich einem ganzen Vielfachen von ±2πi wird und das Integral ist daher gleich der Summe der Integrale negativ um diese Werthe genommen. Das Integral um den Werth n2πi aber ist =(−n2πi)s−1(−2πi); man erhält daher

also eine Relation zwischen ζ(s) und ζ(1−s), welche sich mit Benutzung bekannter Eigenschaften der Function ∏ auch so audrücken läßt:

bleibt ungeändert, wenn s in 1−s verwandelt wird.

Diese Eigenschaft der Function veranlaßte mich statt ∏(s−1) das Integral ∏(s2−1) in dem allgemeinen Gliede der Reihe ∑1ns einzuführen, wodurch man einen sehr bequemen Ausdruck der Function ζ(s) erhält. In der That hat man

also, wenn man

setzt,

oder da 2ψ(x)+1=x−12(2ψ(1x)+1), (Jacobi. Fund. S. 184)

+12∫01(xs2−32−xs2−1)dx

[674] Ich setze nun s=12+ti und

so daß

oder auch

Diese Function ist für alle endlichen Werthe von t endlich, und läßt sich nach Potenzen von tt in eine sehr schnell convergirende Reihe entwickeln. Da für einen Werth von s, dessen reeller Bestandtheil größer als 1 ist, log⁡ζ(s)=−∑log⁡(1−p−s) endlich bleibt und von den Logarithmen der übrigen Factoren von ξ(t) dasselbe gilt, so kann die Function ξ(t) nur verschwinden, wenn der imaginäre Theil von t zwischen 12i und −12i liegt. Die Anzahl der Wurzeln von ξ(t)=0, deren reeller Theil zwischen 0 und T liegt, ist etwa =T2πlog⁡T2π−T2π; denn das Integral ∫dlog⁡ξ(t) positiv um den Inbegriff der Werthe von t erstreckt, deren imaginärer Theil zwischen 12i und −12i und deren reeller Theil zwischen 0 und T liegt, ist, (bis auf einen Bruchtheil von der Ordnung der Größe 1T) gleich (Tlog⁡T2π−T)i; dieses Integral aber ist gleich der Anzahl der in diesem Gebiet liegenden Wurzeln von ξ(t)=0, multiplicirt mit 2πi. Man findet nun in der That etwa so viel reelle Wurzeln innerhalb dieser Grenzen, und es ist sehr wahrscheinlich, daß alle Wurzeln reell sind. Hievon wäre allerdings ein strenger Beweis zu wünschen; ich habe indeß die Aufsuchung desselben, nach einigen flüchtigen vergeblichen Versuchen vorläufig bei Seite gelassen, da er für den nächsten Zweck meiner Untersuchung entbehrlich schien.

[675] Bezeichnet man durch α jede Wurzel der Gleichung ξ(α)=0, so kann man log⁡ξ(t) durch

ausdrücken; denn da die Dichtigkeit der Wurzeln von der Größe t mit t nur wie log⁡t2π wächst, so convergirt dieser Ausdruck und wird für ein unendliches t nur unendlich wie tlog⁡t; er unterscheidet sich also von log⁡ξ(t) um eine Function von tt, die für ein endliches t stetig und endlich bleibt und mit tt dividirt für ein unendliches t unendlich klein wird. Dieser Unterschied ist folglich eine Constante, deren Werth durch Einsetzung von t=0 bestimmt werden kann.

Mit diesen Hülfsmitteln läßt sich nun die Anzahl der Primzahlen, die kleiner als x sind, bestimmen.

Es sei F(x), wenn x nicht gerade einer Primzahl gleich ist, gleich dieser Anzahl, wenn aber x eine Primzahl ist, um 12 größer, so daß für ein x, bei welchem F(x) sich sprungweise ändert,

Ersetzt man nun in

p−s durch s∫p∞x−s−1dx, p−2s durch s∫p2∞x−s−1dx,…,

so erhält man

wenn man

durch f(x) bezeichnet.

Diese Gleichung ist gültig für jeden complexen Werth a+bi von s, wenn a>1. Wenn aber in diesem Umfange die Gleichung

[676] gilt, so kann man mit Hülfe des Fourier’schen Satzes die Function h durch die Function g ausdrücken. Die Gleichung zerfällt, wenn h(x) reell ist und

in die beiden folgenden:

g1(b)=∫0∞h(x)x−acos⁡(blog⁡x)dlog⁡x,

Wenn man beide Gleichungen mit (cos⁡(blog⁡y)+isin⁡(blog⁡y))db multiplicirt und von −∞ bis ∞ integrirt, so erhält man in beiden auf der rechten Seite nach dem Fourier’schen Satze πh(y)y−a, also, wenn man beide Gleichungen addirt und mit iya multiplicirt

worin die Integration so auszuführen ist, daß der reelle Theil von s constant bleibt.

Das Integral stellt für einen Werth von y, bei welchem eine sprungweise Änderung der Function h(y) stattfindet, den Mittelwerth aus den Werthen der Function h zu beiden Seiten des Sprunges dar. Bei der hier vorausgesetzten Bestimmungsweise der Function f(x) besitzt diese dieselbe Eigenschaft, und man hat daher völlig allgemein

Für log⁡ζ kann man nun den früher gefundenen Ausdruck

substituiren; die Integrale der einzelnen Glieder dieses Ausdrucks würden aber dann in’s Unendliche ausgedehnt nicht convergiren, weshalb es zweckmäßig ist, die Gleichung vorher durch partielle Integration in

umzuformen.

Da

also

so erhalten dann sämmtliche Glieder des Ausdrucks für f(x) mit Ausnahme von

die Form

Nun ist aber

und, wenn der reelle Theil von s größer als der reelle Theil von β ist,

je nachdem der reelle Theil von β negativ oder positiv ist. Man hat daher

=∫∞xxβ−1log⁡xdx+const. im ersten

Im ersten Falle bestimmt sich die Integrationsconstante, wenn man den reellen Theil von β negativ unendlich werden läßt; im zweiten Falle erhält das Integral von 0 bis x um 2πi verschiedene Werthe, je nachdem die Integration durch complexe Werthe mit positiven oder negativen Arcus geschieht, und wird, auf jenem Wege genommen, unendlich klein, wenn der Coefficient von i in dem Werthe von β positiv unendlich wird, auf letzterem aber, wenn dieser Coefficient negativ unendlich wird. Hieraus ergiebt sich, wie auf der linken Seite log⁡(1−sβ) zu bestimmen ist, damit die Integrationsconstante wegfällt.

Durch Einsetzung dieser Werthe in den Ausdruck für f(x) erhält man

wenn in ∑α für α sämmtliche positiven (oder einen positiven reellen Theil enthaltenden) Wurzeln der Gleichung ξ(α)=0, ihrer Größe nach geordnet, gesetzt werden. Es läßt sich, mit Hülfe einer genaueren Discussion der Function ξ, leicht zeigen, daß bei dieser Anordnung der Werth der Reihe

mit dem Grenzwerth, gegen welchen

[679] bei unaufhörlichem Wachsen der Größe b convergirt, übereinstimmt; durch veränderte Anordnung aber würde sie jeden beliebigen reellen Werth erhalten können.

Aus f(x) findet sich F(x) mittelst der durch Umkehrung der Relation

sich ergebenden Gleichung

worin für m der Reihe nach die durch kein Quadrat außer 1 theilbaren Zahlen zu setzen sind und μ die Anzahl der Primfactoren von m bezeichnet.

Beschränkt man ∑α auf eine endliche Zahl von Gliedern, so giebt die Derivirte des Ausdrucks für f(x) oder, bis auf einen mit wachsendem x sehr schnell abnehmenden Theil,

einen angenäherten Ausdruck für die Dichtigkeit der Primzahlen + der halben Dichtigkeit der Primzahlquadrate +13 von der Dichtigkeit der Primzahlcuben u. s. w. von der Größe x.

Die bekannte Näherungsformel F(x)=Li(x) ist also nur bis auf Größen von der Ordnung der Größe x12 richtig und giebt einen etwas zu großen Werth; denn die nicht periodischen Glieder in dem Ausdrucke von F(x) sind, von Größen, die mit x nicht in’s Unendliche wachsen, abgesehen:

In der That hat sich bei der von Gauß und Goldschmidt vorgenommenen und bis zu x= drei Millionen fortgesetzten Vergleichung von Li(x) mit der Anzahl der Primzahlen unter x diese Anzahl schon vom ersten Hunderttausend an stets [680] kleiner als Li(x) ergeben, und zwar wächst die Differenz unter manchen Schwankungen allmählich mit x. Aber auch die von den periodischen Gliedern abhängige stellenweise Verdichtung und Verdünnung der Primzahlen hat schon bei den Zählungen die Aufmerksamkeit erregt, ohne daß jedoch hierin eine Gesetzmäßigkeit bemerkt worden wäre. Bei einer etwaigen neuen Zählung würde es interessant sein, den Einfluß der einzelnen in dem Ausdrucke für die Dichtigkeit der Primzahlen enthaltenen periodischen Glieder zu verfolgen. Einen regelmäßigeren Gang als F(x) würde die Function f(x) zeigen, welche sich schon im ersten Hundert sehr deutlich als mit Li(x)+log⁡ξ(0) im Mittel übereinstimmend erkennen läßt.

### Anmerkungen (Wikisource)
