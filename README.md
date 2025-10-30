# React Learning Exercises

Projet d’apprentissage React avec **trois exercices pratiques** utilisant les **hooks** et la **gestion d’état**.

---

## Description

Ce projet regroupe **trois exercices pratiques** permettant de maîtriser les bases de React :
- Utilisation des hooks (`useState`)
- Gestion d’événements
- Manipulation du DOM virtuel
- Composition de composants

---

## Fonctionnalités

### Exercice 1 : Galerie d’Images Interactive
- Affichage d’une grille de photos d’animaux sauvages
- Agrandissement d’une image au clic (modal)
- Animations fluides et design moderne
- Images : Guépard, Tigre du Bengale, Renard roux

### Exercice 2 : Gestionnaire de Tâches
- Ajout de tâches via un champ texte
- Suppression individuelle des tâches
- Support de la touche **Entrée** pour l’ajout rapide
- Interface colorée et intuitive
- Message affiché lorsque la liste est vide

### Exercice 3 : Navigation Multi-Pages
- Menu de navigation dynamique (Accueil, Services, Contact)
- Changement de contenu sans rechargement de page
- Hero section avec overlay sur la page d’accueil
- Grille de services avec images

---

## Technologies Utilisées
- **React 19.2.0** – Bibliothèque JavaScript pour interfaces utilisateur
- **Vite 7.1.10** – Outil de build rapide
- **CSS3** – Design moderne et animations
- **React Hooks** – `useState` pour la gestion d’état
- **ESLint** – Vérification et cohérence du code

---

## Installation

### Prérequis
- **Node.js** version 20.19.0 ou supérieure
- **npm** ou **yarn**

### Étapes

```bash
# 1. Cloner le dépôt
git clone https://github.com/devbysoumia/react-learning-exercises.git
cd react-learning-exercises

# 2. Installer les dépendances
npm install

# 3. Lancer le serveur de développement
npm run dev
```

Ouvre ensuite le projet dans ton navigateur à l’adresse :
[http://localhost:5173](http://localhost:5173)

---

## Structure du Projet

```
src/
├── App.jsx                    # Composant principal avec navigation
├── App.css                    # Styles globaux
├── composants/
│   └── exercices/
│       ├── exercice1.jsx      # Galerie d’images
│       ├── exercice2.jsx      # Liste de tâches
│       ├── exercice3.jsx      # Navigation
│       ├── Accueil.jsx        # Page d’accueil
│       ├── Services.jsx       # Page services
│       └── Contact.jsx        # Page contact
└── assets/                    # Images du projet
```

---

## Concepts React Appris

- Utilisation du hook `useState`
- Gestion des événements (`onClick`, `onChange`, `onKeyPress`)
- Passage de `props` entre composants
- Rendu conditionnel
- Mapping de listes avec `.map()`
- Gestion de l’état local
- Manipulation du DOM virtuel
- Composition de composants

---

## Aperçu

Le projet comporte une navigation fixe en haut permettant de basculer entre les trois exercices :

- **Galerie** : Grille responsive avec modal
- **Tâches** : Interface de type todo-list
- **Navigation** : Site multi-pages avec menu

---

## Scripts Disponibles

```bash
npm run dev      # Lancer le serveur de développement
npm run build    # Créer la version de production
npm run preview  # Prévisualiser la version de production
npm run lint     # Vérifier la qualité du code
```

---

## Contexte Académique

Projet réalisé dans le cadre du **cours de Programmation Web & Mobile** à l’**Institut Teccart**, Montréal.
Il constitue le **Lab 2 – React** et couvre les concepts fondamentaux de la bibliothèque.

---

## Auteure

**Soumia Ait-Lebbad**
Étudiante en développement web  
Institut Teccart, Montréal  
GitHub : [@devbysoumia](https://github.com/devbysoumia)

---

## Notes de Développement

- Projet créé avec **Vite** pour des performances optimales
- Utilisation de `@vitejs/plugin-react-swc` pour le **Fast Refresh**
- Design responsive (mobile, tablette et desktop)
- Code clair, organisé et commenté pour l’apprentissage

---

## Améliorations Futures

- Ajouter **localStorage** pour sauvegarder les tâches
- Ajouter des **filtres** pour la galerie
- Créer des **animations de transition** entre les exercices
- Ajouter des **tests unitaires** avec Vitest
- Déployer sur **Vercel** ou **Netlify**

---

## Licence

Ce projet est à but **éducatif**, dans le cadre de l’apprentissage de React.
