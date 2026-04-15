// Imports
const express = require("express");
const fs =  require("fs");
const path = require("path");
const hndlebrs = require("express-handlebars");
const app = require();
const PORT = 3000;


// setting up handlebars
app.engine("handlebars", hndlebrs.engine());
app.set("view engine", "handlebars");

// middleware
app.use(express.urlencoded({extended:true}));
app.use(express.static(path.join(__dirname, "public")));



//read data
const data = path.join(__dirname, "data", "movies.json");

function getMovies(){
    const data = fs.readFileSync(data);
    return JSON.parse(data);
}

function saveMovies(movies){
    fs.writeFileSync(data, JSON.stringify(movies, null, 2))
};

// home route
app.get("/", (req, res) => {
    res.render("index")
});

//movie page
app.get("(/movies", (req, res) => {
    const movies = getMovies();
    res.render("movies", {movies});
});

// add movie
app.get("/movies", (req, res) => {
    res.render("addMovie");
});
//Handle add movie
app.post("/movies", (req, res) => {
    const movies = getMovies();

    const newMovie = {
        id: movies.lenght + 1,
        title: req.body.title,
        is_available: req.body.is_available,
        year_of_production = req.body.year_of_production
    };
    movies.push(newMovie);
    saveMovies(movies)

    res.redirect("/movies");
});

//delete movie
app.post("/movies/delete/:id", (req, res) => {
    let movies = getMovies();

    movies = movies.filter(movie => movie.id != req.params.id);
    saveMovies(movies);
    res.redirect("/movies");
});

app.listen(PORT, () => {
    console.log(`check sever ${PORT}`);
});
