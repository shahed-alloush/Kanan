# Kan'an | كنعان

A responsive Arabic (RTL) website for a fictional restaurant that serves traditional Palestinian food.

**[View the live site](https://shahed-alloush.github.io/Kanan/)**

![Kan'an home page in light and dark mode](preview.png)

## The idea

The design comes from the old Palestinian stone house. Arches frame the dishes, tatreez embroidery decorates the pages, and the lanterns light up in dark mode.

## Features

- **Full menu** with search and filters by category and city
- **Dish pages** with sizes, extras, ingredients and the story behind each dish
- **Food map of Palestine** that links seven cities to their dishes
- **Cart and checkout** that stay saved between pages and prepare the order as a WhatsApp message
- **Event calculator** that works out the trays needed for the number of guests
- **Table booking** form
- **Dark mode** that remembers the visitor's choice
- **Responsive layout** for phones, tablets and laptops
- **Reduced motion** support for visitors who turn animations off

## Pages

| File | Page |
|---|---|
| `index.html` | Home |
| `menu.html` | Menu |
| `dish.html` | Dish details |
| `map.html` | Food map |
| `events.html` | Events and calculator |
| `about.html` | Our story |
| `checkout.html` | Checkout |

## Built with

HTML, SCSS, JavaScript and Bootstrap 5

## Run it locally

Download the project and open `index.html` in your browser. An internet connection is needed to load most of the photos.

To edit the styles, change `scss/style.scss` and compile it:

```
npx sass scss/style.scss css/style.css
```

## Credits

- Concept and art direction by **[Shahed Alloush](https://github.com/shahed-alloush)**. Design made with the help of AI .
- Photos from Unsplash, Pexels and Wikimedia Commons:
  - [Musakhan](https://commons.wikimedia.org/wiki/File:Musakhan.jpg) by Amaiursancho5 (CC BY-SA 4.0)
  - [Knafeh](https://commons.wikimedia.org/wiki/File:Cheese_Soft_Konafah.jpg) by Nabeel Nafisah Sweets (CC BY-SA 4.0)
  - [Hummus](https://commons.wikimedia.org/wiki/File:Lebanon,_Baalbek,_Lebanese_Hummus.jpg) by Vyacheslav Argenberg (CC BY 4.0)
  - [Ful medames](https://commons.wikimedia.org/wiki/File:Foul_Medamas.jpg) by avlxyz (CC BY-SA 2.0)
- Map outline adapted from Natural Earth.

Kan'an is a portfolio project. The restaurant, prices and contact details are not real.
