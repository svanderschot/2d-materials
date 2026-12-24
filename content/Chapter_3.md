---
kernelspec:
  name: python3
  display_name: 'Python 3'
---
# Kristal structuur 3D en 2D 
Diamant en grafeen bestaan uit dezelfde koolstofatomen. Je zou daarom misschien verwachten dat ze even goed electriciteit kunnen geleiden. Dit is totaal niet zo. Pure diamant is een elektrische **insulator** terwijl grafeen een van de best mogelijke **geleiders** is. Hoe beinvloedt de kristal structuur de eigenschappen van stoffen en hoe kunnen onderzoekers dit verder aanpassen?

:::{table} Soortelijke weerstand diamant en grafeen. Deze verschillen dus met meer dan 20 ordes van grootte, terwijl ze uit het dezelfde atomen bestaan.
:name: tl_weerstand
|  | soortelijke weerstand $\rho$|
|----------|----------|
| Diamant   | $\approx 10^{13} \Omega m$   |
| Grafeen  | $\approx 10^{-8} \Omega m$  |
:::


## Kristalstructuur van diamand
Hieronder kan je de kristal structuur zien van diamant. Diamant bestaat uit koolstofatomen die zich in dit gekke rooster vormen. De lijnen tussen de atomen zijn covalente bindingen. *Je kan deze draaien door vast te houden en te slepen*

```{anywidget} widgets/diamond.mjs
:label: widget-diamond


```
*Eenheidscel [^eenheidscel] van koolstof atomen in diamant. Je kan deze draaien door vast te houden en te slepen. Geïnspireerd door [Open Solid State Notes - L9 EX2](https://solidstate.quantumtinkerer.tudelft.nl/9_crystal_structure/#exercise-2-the-crystal-structure-of-diamond) - TU Delft*

````{exercise}
:label: ex_mc_diamant

**Gebruik de (interactieve) afbeelding van koolstof atomen in diamant hierboven. Hoeveel covalente bindingen heeft een koolstof atomen hier (maximaal)**
```{anywidget} widgets/multiple-choice.mjs
{
  "question": "",
  "answers": ["2", "3", "4"],
  "correctIndex": 2
}
```
````
```{solution} ex_mc_diamant
:class: dropdown
Koolstof atomen in een atoomstructuur van diamant hebben allemaal **4 covalente bindingen** met elkaar. Je ziet er hierboven soms minder omdat we maar een uitgeknipt stukje (eenheidscel) laten zien, verbindingen tussen atomen naast de cel worden niet zichtbaar gemaakt
```

[^eenheidscel]: Bij een herhalend voorkomende structuur zoals een metaalrooster kan je deze laten zien met een eenheidscel. Dit is een zo klein mogelijke 'uitsnede' van de herhalende structuur. Je zou de hele structuur moeten kunnen opbouwen door deze (in alle richtingen) tegen elkaar aan te stapelen.

## Structuur grafeen (2D structuur) 
```{figure} image-1.png
:label: fig_struc_graf
:width: 50%
:align: left

Placeholder - Graphene structuur - By AlexanderAlUS - CC BY-SA
```

````{exercise}
:label: ex_mc_graphene

**Gebruik de (interactieve) afbeelding van de structuur van grafeen hierboven. Hoeveel verbindingen heeft elk koolstof atoom in zo'n rooster (maximaal)**
```{anywidget} widgets/multiple-choice.mjs
{
  "question": "",
  "answers": ["2", "3", "4"],
  "correctIndex": 1
}
```

````
```{solution} ex_mc_graphene
:class: dropdown
Hier hebben alle koolstof atomen 3 bidingen met andere atomen. In deze structuur is er dus per atoom één vrij elektron.
```

## Band gap diamant vs grafeen
```{figure} figures/fig_band_dia_graf.svg
:label: fig_band_dia_graf
:width: 75%
:align: left

Tekst
```


## Moiré patroon en 2 lagen grafeen 

```{anywidget} widgets/moiree-lines.mjs
{
  "offset": 0
  "extraSpacing": 1
}
```

```{anywidget} widgets/moiree-graphite.mjs
```

## Extra: Moire patroon in geluid, fotografie, geldbiljetten? 

## Practicum Grafeen maken 