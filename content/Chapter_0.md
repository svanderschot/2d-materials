---
numbering:
  title:
    enabled: false

---
# Voorkennis

## Quantummechanica
### Energie van een foton 
Licht deeltjes (fotonen) hebben elk een beetje **energie** en een eigen **frequentie**.

Deze zijn aan elkaar gerelateerd met de formule voor foton energie:
```{math}
:label: eq_E_foton

E_f = h \cdot f
```

```{note} In deze formule
:class: dropdown
:open: false
:icon: false
- $E_f$: De energie van de foton. Eenheid: J of eV
- $h$: De constante van planck. Te vinden in BINAS tabel 7. Altijd gelijk aan $h=6,63 \cdot 10^{-34}\;\mathrm{Js}$
- $f$: De frequentie van het foton.
```

Met de verhouding tussen frequentie en golflengte: $v =\lambda \cdot f$ (met $v = c$ kunnen we formule {eq}`eq_E_foton` op schrijven als

$$ E_f = \frac{h \cdot c}{\lambda}$$

```{note} In deze formule
:class: dropdown
:open: false
:icon: false
- $E_f$: De energie van de foton in *J of eV*
- $h$: De constante van planck. Te vinden in BINAS tabel 7. Altijd gelijk aan $h=6,63 \cdot 10^{-34}\;\mathrm{Js}$
- $c$: De lichtsnelheid (in vacuum). Te vinden in BINAS tabel 7. Altijd gelijk aan $3,00 \cdot 10^{8}\;\mathrm{m/s}$
- $\lambda$: De golflengte van het licht *in m*
```
### Energieniveaus
De energie van een elektron in een bepaalde baan (schil) kan berekend worden met de formule van Bohr:
```{math}
:label: eq_Bohr

E_n = \frac{-13.6\;\mathrm{eV}}{n^2}
```
```{note} In deze formule
:class: dropdown
:open: false
:icon: false
- $E_n$: De energie van het elektron in baan $n$. **Eenheid: eV**
- $n$: Het nummer van de baan (begint bij 1)
```

```{note} Waarom de "-"?
:class: dropdown
:open: false
:icon: false
In de formule hierboven staat er een min voor de formule. De energie van een elektron in een schil wordt gezien als negatief. In andere woorden: een atoom is voor een elektron een **energieput**. Hoe dichter de elektron bij de atoom kern, hoe lager de energie.

```

```{figure} figures/foton_energieniveaus_H_atoom.png
:label: fig_eniveaus_h_atoom
:width: 50%
:align: left

Verschillende energieniveaus die elektronen rond een waterstofatoom kunnen hebben \
Gebruikt met toestemming uit [Foton](https://natuurkundeuitgelegd.nl/foton.php) 
```


### Emissie van overspringen elektron verschillende banen 
We kunnen met het **bohr atoommodel** veel kenmerken van een atoom verklaren. Een belangrijke eigenschap van het model is dat elektronen zich alleen in bepaalde banen bevinden. Wanneer een elektron zich in een hogere baan dan nodig bevindt, noemen we dat elektron **geëxciteerd** of **aangeslagen**.

Wanneer dat elektron weer beweegt naar een lagere baan, noemen we dat **terugvallen**. Omdat het minder energie kost voor het elektron om zich in een lagere baan te bevinden, levert het terugvallen energie op.


Een elektron kan ook ontsnappen uit de put. Dit heet **ionisatie** en gebeurt als de elektron meer energie extra heeft dan 13.6 eV ten opzichte van de grondtoetstand (bij n=1)

```{figure} https://thumb.wikimedia.org/wikipedia/commons/thumb/9/93/Bohr_atom_model.svg/1280px-Bohr_atom_model.svg.png?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail
:label: fig_foton
:width: 50%
:align: left

Een foton ontstaat door het terugvallen van een elektron. \
Door [JabberWok, CC BY-SA 3.0](https://commons.wikimedia.org/w/index.php?curid=2639910)
```

```{exercise}
:label: ex_opdr_1

Een elektron valt terug vanuit baan $n=3$ naar $n=1$. Bereken de frequentie van het foton dat daardoor ontstaat
```

```{solution} ex_opdr_1
:class: dropdown

We gebruiken hiervoor vergelijking {eq}`eq_Bohr` en {eq}`eq_E_foton`

$$ E_f = \Delta E = E_3 - E_1 = \frac{-13.6}{3^2} - \frac{13.6}{1^2} = 12.1 eV$$

Uit binas vinden we dat $1eV = 1.60217634\cdot 10^{-19} J$

Dus $\Delta E=12.1 \cdot 1.60217634\cdot 10^{-19} =19.36\cdot 10^{-19} J$

Nu gebruiken we {eq}`eq_E_foton` en stellen we $\Delta E$ gelijk aan $E_f$

$$ E_f = h \cdot f $$
$$ f=\frac{E_f}{h} = \frac{\Delta E}{h} = \frac{19.36\cdot 10^{-19}}{6.63 \cdot 10^{-34}} = 2.92 \cdot 10^{15} Hz$$

```


## Elektrische en magnetische velden
### Versnellen elektron in elektrisch veld

Wanneer je een **elektron** 'plaatst' tussen 2 **geladen platen** stoot de negatieve plaat het elektron af, en trekt de positieve plaat het elektron juist aan. Hierdoor gaat het elektron **versnellen** in de richting van de positieve plaat. Zie In {numref}`Afbeelding {number} <fig_Eveld>` hieronder.

Wat er precies gebeurt, is dat het elektron versnelt wordt door het **homogene elektrische veld** tussen de platen. In praktijk wordt er **elektrische energie** omgezet in **kinetische energie**. De hoeveelheid energie is opvallend genoeg niet afhankelijk van de afstand tussen de platen. Je kan deze berekenen met de volgende formule:

```{math}
:label: eq_E_elektron

\Delta E_{el} = q\cdot U
```
```{note} In deze formule
:class: dropdown
:open: false
:icon: false
- $\Delta E_{el}$: De elektrische energie dat het elektron erbij krijgt in J
- $q$ de lading in C (in het geval van het elektron $e = -1.602\cdot 10^{-19}$C)
- $U$ het spanningsverschil tussen de platen in V
```

```{figure} figures/H0_Eveld.png
:label: fig_Eveld
:width: 30%
:align: left

Versnellen van een elektron in een homogeen elektrisch veld tussen 2 geladen platen

Uit [Question by OpenStax, CC BY 4.0](https://openstax.org/details/books/college-physics-2e?Book%20details)
```


### Buigen elektron in magnetisch veld 
Link naar [](#buigen-elektron-in-magnetisch-veld)
