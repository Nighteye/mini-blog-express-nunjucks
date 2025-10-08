const express = require("express");
const nunjucks = require("nunjucks")
const path = require("path");
const fs = require("fs")
const dayjs = require("dayjs");

const app = express();
const PORT = 3333;

// --- Middlewares ---
app.use(express.static("public"))
app.use(express.urlencoded({extended:true}))
app.use(express.json());

// --- Config Nunjucks ---
app.set("view engine", "njk")
const env = nunjucks.configure("views", {
    express:app,
    autoescape:false,
    noCache:true,
})

// --- Ajout du filtre "date" ---
env.addFilter("date", function(date, format = "DD/MM/YYYY") {
    if (!date) return "";
    let d = dayjs(date);
    if (!d.isValid()) d = dayjs(date, "DD/MM/YYYY");
    return d.isValid() ? d.format(format) : "Date invalide";
});
// global now
env.addGlobal("now", () => new Date());

// Charger les articles depuis un JSON
const articlesPath = path.join(__dirname, "data", "articles.json");
function loadArticles() {
    return JSON.parse(fs.readFileSync(articlesPath, "utf8"));
}
function saveArticles(articles) {
    fs.writeFileSync(articlesPath, JSON.stringify(articles, null, 2));
}

// --- Routes ---
app.get("/", (req, res) => {
    // Renvoyer une variable au frontend
    const articles = loadArticles();
    res.render("home", {articles});
});

app.get("/about", (req, res) => {
    res.render("about");
});

app.get("/articles", (req, res) => {
    // Renvoyer une variable au frontend
    const articles = loadArticles();
    res.render("articles", {articles});
});

app.get("/add-article", (req, res) => {
    res.render("add-article");
});

app.post("/add-article", (req, res) => {
    const { title, content } = req.body;
    const articles = loadArticles();
    articles.push({ title, content, date: new Date() });
    saveArticles(articles);
    res.redirect("/articles");
})
  
// --- Lancer le serveur ---
app.listen(PORT, () => {
    console.log(`🚀 Serveur lancé sur http://localhost:${PORT}`);
});