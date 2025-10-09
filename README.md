# 📰 Mini Blog – Express & Nunjucks

Un mini blog réalisé avec **Express.js** et **Nunjucks**, permettant d’ajouter et d’afficher des articles stockés dans un fichier JSON.  
Ce projet illustre les bases du développement **full-stack JavaScript côté serveur**, avec gestion de routes, formulaires et rendu dynamique.

---

## 🚀 Fonctionnalités

- 📄 Affichage d’une liste d’articles  
- 🖋️ Formulaire pour ajouter un article  
- 💾 Sauvegarde des articles dans un fichier JSON  
- 🧩 Templates modulaires avec Nunjucks (`extends`, `include`, `macro`)  
- 🕓 Affichage des dates formatées avec un filtre personnalisé  
- ⚙️ Variable globale `now()` disponible dans tous les templates  
- 💡 Architecture simple, claire et évolutive  

---

## 🧱 Stack technique

| Outil | Rôle |
|-------|------|
| [Express.js](https://expressjs.com/) | Framework serveur Node.js |
| [Nunjucks](https://mozilla.github.io/nunjucks/) | Moteur de templates HTML |
| [Day.js](https://day.js.org/) | Formatage des dates |
| [Nodemon](https://nodemon.io/) | Redémarrage automatique du serveur en mode dev |

---

## 📁 Structure du projet

```
mini-blog/
├─ public/                # CSS
├─ views/                 # Templates Nunjucks
│  ├─ layouts/base.njk
│  ├─ partials/
│  │  ├─ footer.njk
│  │  ├─ header.njk
│  ├─ macros/ui.njk
│  ├─ about.njk
│  ├─ add-article.njk
│  ├─ articles.njk
│  ├─ home.njk
├─ data/
│  └─ articles.json
├─ index.js               # Point d’entrée du serveur
├─ package.json
├─ nodemon.json
```

---

## ⚙️ Installation et exécution

### 1️⃣ Cloner le projet
```bash
git clone https://github.com/Nighteye/mini-blog-express-nunjucks.git
cd mini-blog-express-nunjucks
```
### 2️⃣ Installer les dépendances
```bash
npm install
```
### 3️⃣ Lancer le serveur
Mode normal :
```bash
npm start
```
Mode développement (avec nodemon) :
```bash
npm run dev
```
Le serveur sera accessible sur 👉 [http://localhost:3333](http://localhost:3333)

---

## 🧠 Concepts techniques mis en œuvre

### 🧩 Templates et héritage
- Utilisation de `extends` pour hériter d’un layout commun (`base.njk`)  
- Utilisation de `include` pour importer des sections réutilisables (`footer.njk`, `header.njk`)

### ⚙️ Macros
- Création d’une macro `button` pour afficher chaque bouton de manière homogène

### 🗓️ Filtres personnalisés
- Filtre `date` avec [dayjs](https://day.js.org/) pour formater les dates

### 🌍 Variables globales
- Fonction `now()` disponible dans tous les templates pour afficher la date actuelle

---

## 👤 Auteur

**Grégoire Nieto**  
- 💼 [Profil GitHub](https://github.com/Nighteye)
- 💬 Passionné par le design (Figma, Adobe XD) et le développement web (JS, Node.js, React…)

