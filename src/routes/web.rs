use laravel::auth::{Authenticate, RedirectIfAuthenticated};
use laravel::prelude::*;

use crate::http::handlers::{auth, movies, users};

pub fn routes(route: &mut Router) {
    route.get("/", async || Redirect::to("/movies"));

    route.middleware(RedirectIfAuthenticated).group(|route| {
        route.get("/login", auth::show_login);
        route.post("/login", auth::login);
    });

    route.middleware(Authenticate).group(|route| {
        route.post("/logout", auth::logout);

        route.get("/movies", movies::index);
        route.get("/movies/create", movies::create_form);
        route.post("/movies", movies::store);
        route.get("/movies/{movie}", movies::show);
        route.get("/movies/{movie}/edit", movies::edit);
        route.put("/movies/{movie}", movies::update);
        route.delete("/movies/{movie}", movies::destroy);

        route.get("/users", users::index);
        route.get("/users/create", users::create_form);
        route.post("/users", users::store);
        route.get("/users/{user}/edit", users::edit);
        route.put("/users/{user}", users::update);
        route.delete("/users/{user}", users::destroy);
    });

    route.fallback(async || laravel::abort(404));
}
