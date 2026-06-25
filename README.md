# Evaluation React + Tailwind CSS

## Contexte

Vous devez completer une mini boutique de montres en React.

Le projet contient deja :

- une base React avec Vite
- React Router configuré
- Tailwind CSS configuré
- quelques couleurs et classes communes
- une navbar simple
- un tableau de produits
- trois images produits

Votre travail consiste a completer les pages et composants demandes.

## Installation

Apres avoir clone le depot, ouvrez le terminal dans le dossier du projet puis tapez :

```bash
npm install
npm run dev
```

Le projet doit demarrer avec Vite.

## Regles importantes

- Vous devez travailler uniquement dans ce projet.
- Vous devez utiliser React et Tailwind CSS.
- Vous devez garder la structure des fichiers deja presente.
- Vous pouvez modifier les fichiers existants.
- Vous pouvez ajouter de nouveaux composants si besoin.
- Vous ne devez pas supprimer les routes deja configurees.
- Vous devez tester votre travail dans le navigateur.

## Ce qui est permis

- Supports de cours
- Notes personnelles
- Documentation officielle React ou Tailwind
- Console du navigateur
- VS Code

## Ce qui n'est pas permis

- Copier un projet complet depuis internet
- Copier le travail d'un autre candidat
- Utiliser une solution generee entierement par IA
- Remplacer tout le projet par un template pret a l'emploi

## Travail demande

### Tache 1 - Page produits

Fichier principal :

```txt
src/pages/ProductsPage.jsx
```

Vous devez :

1. Importer `useState` et `useEffect`.
2. Importer `productsData` depuis `src/data/productsData.js`.
3. Importer `ProductCard`.
4. Creer un state `products`.
5. Creer un state `loading`.
6. Charger les produits avec `useEffect`.
7. Afficher un message de chargement.
8. Afficher les produits avec `map`.
9. Organiser les cartes avec Flexbox.
10. Utiliser les classes Tailwind du projet.

Classes recommandees :

```txt
lux-container
lux-card
font-display
text-ink
text-gold
text-graphite
bg-cream
```

Resultat attendu :

- La page affiche les 3 produits.
- Chaque produit est affiche dans une carte.
- Les cartes sont propres et espacees.
- Le rendu est responsive.

### Tache 2 - Filtre par categorie

Dans `ProductsPage.jsx`, ajoutez un filtre par categorie.

Vous devez :

1. Creer un state `selectedCategory`.
2. Creer une liste des categories.
3. Afficher des boutons de categorie.
4. Filtrer les produits affiches.

Resultat attendu :

- Le bouton `Toutes` affiche tous les produits.
- Cliquer sur une categorie affiche seulement les produits de cette categorie.
- Le bouton actif doit etre visuellement different.

### Tache 3 - Composant ProductCard

Fichier :

```txt
src/components/ProductCard.jsx
```

Le composant existe deja, mais vous pouvez l'ameliorer.

Il doit afficher :

- image
- marque
- nom
- description courte
- prix
- lien vers la page detail

Le lien doit utiliser :

```jsx
to={`/products/${product.id}`}
```

### Tache 4 - Page detail produit

Fichier :

```txt
src/pages/ProductDetailsPage.jsx
```

Vous devez :

1. Importer `useParams`.
2. Importer `productsData`.
3. Recuperer `id` depuis l'URL.
4. Chercher le produit correspondant avec `find`.
5. Convertir `id` avec `Number(id)`.
6. Afficher un message si le produit est introuvable.
7. Afficher les informations du produit.

Informations a afficher :

- grande image
- categorie
- nom
- marque
- prix
- description detaillee
- disponibilite
- bouton `Ajouter au panier`
- specifications

Resultat attendu :

- `/products/1` affiche le premier produit.
- `/products/2` affiche le deuxieme produit.
- `/products/999` affiche un message produit introuvable.

### Tache 5 - Page contact

Fichier :

```txt
src/pages/ContactPage.jsx
```

Vous devez creer un formulaire controle avec :

- nom
- email
- message

Vous devez :

1. Utiliser `useState`.
2. Relier chaque champ avec `value` et `onChange`.
3. Ajouter une validation simple.
4. Afficher une erreur si un champ est vide.
5. Afficher un message de succes si le formulaire est correct.

Classes recommandees :

```txt
lux-label
lux-input
lux-button-primary
```

### Tache 6 - Page 404

Fichier :

```txt
src/pages/NotFoundPage.jsx
```

La page existe deja.

Vous devez l'ameliorer visuellement avec Tailwind.

Elle doit contenir :

- code 404
- titre
- texte court
- bouton retour accueil

## Travail bonus

Vous pouvez ajouter :

- un compteur simple de produits affiches
- un badge `Disponible` ou `Indisponible`
- un bouton `Ajouter au panier` visuel
- une section de statistiques sur la page accueil
- un footer simple
- une meilleure version mobile

## Criteres de correction

La note sera basee sur :

- fonctionnement React
- utilisation correcte des props
- utilisation correcte de `useState`
- utilisation correcte de `useEffect`
- utilisation correcte de React Router
- affichage dynamique avec `map`
- page detail avec `useParams`
- formulaire controle
- validation simple
- style Tailwind coherent
- responsive mobile
- lisibilite du code

## Checklist avant envoi

- `npm install` fonctionne.
- `npm run dev` fonctionne.
- La page accueil fonctionne.
- La page produits affiche les produits.
- Le filtre categorie fonctionne.
- Chaque produit ouvre sa page detail.
- La page produit introuvable fonctionne.
- Le formulaire contact fonctionne.
- La page 404 fonctionne.
- Le projet est responsive.
- Aucun message d'erreur rouge dans la console.

## Rendu

Apres avoir termine :

1. Verifiez que le projet fonctionne.
2. Faites un commit clair.
3. Envoyez votre travail selon la consigne donnee par le formateur.

Exemple de message de commit :

```bash
git add .
git commit -m "Complete React Tailwind evaluation"
```
