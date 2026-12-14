use std::collections::BTreeSet;

use laravel::inertia::{self, Page, props};
use laravel::model::{create, update};
use laravel::prelude::*;

use crate::models::{Movie, MoviePolicy, User};

#[laravel::query]
pub struct MovieFilters {
    pub search: Option<String>,
    pub genre: Option<String>,
}

#[laravel::input(fills = Movie)]
#[validate(authorize(MoviePolicy::create))]
pub struct StoreMovie {
    #[validate(required, max_length(255))]
    pub title: String,
    #[validate(required, max_length(255))]
    pub director: String,
    #[validate(required, max_length(100))]
    pub genre: String,
    #[validate(min_value(1888), max_value(2100))]
    pub release_year: i32,
    #[validate(min_value(1), max_value(1000))]
    pub duration_minutes: i32,
    #[validate(max_length(2000))]
    pub synopsis: Option<String>,
}

#[laravel::input(fills = Movie)]
#[validate(authorize(MoviePolicy::update, route("movie")))]
pub struct UpdateMovie {
    #[validate(required, max_length(255))]
    pub title: String,
    #[validate(required, max_length(255))]
    pub director: String,
    #[validate(required, max_length(100))]
    pub genre: String,
    #[validate(min_value(1888), max_value(2100))]
    pub release_year: i32,
    #[validate(min_value(1), max_value(1000))]
    pub duration_minutes: i32,
    #[validate(max_length(2000))]
    pub synopsis: Option<String>,
}

#[laravel::auth::page(home)]
pub async fn index(
    Authenticated(user): Authenticated<User>,
    Query(filters): Query<MovieFilters>,
) -> laravel::Result<Page> {
    user.authorize(MoviePolicy::view_any, ()).await?;

    let all_movies = Movie::query()
        .with(Movie::user)
        .order_by(Movie::created_at.desc())
        .order_by(Movie::id.desc())
        .get()
        .await?;

    let genres: Vec<String> = all_movies
        .iter()
        .map(|movie| movie.genre.clone())
        .collect::<BTreeSet<_>>()
        .into_iter()
        .collect();

    let search = filters.search.as_deref().map(str::trim).unwrap_or("");
    let selected_genre = filters.genre.as_deref().map(str::trim).unwrap_or("");

    let movies: Vec<Movie> = all_movies
        .into_iter()
        .filter(|movie| {
            let matches_genre = selected_genre.is_empty() || movie.genre.eq_ignore_ascii_case(selected_genre);
            let matches_search = search.is_empty()
                || movie.title.to_lowercase().contains(&search.to_lowercase())
                || movie.director.to_lowercase().contains(&search.to_lowercase());
            matches_genre && matches_search
        })
        .collect();

    let can_create = user.can(MoviePolicy::create, ()).await?;

    Ok(inertia::render(
        "Movies/Index",
        props! {
            movies,
            genres,
            filters => serde_json::json!({
                "search": search,
                "genre": selected_genre,
            }),
            can => serde_json::json!({
                "create": can_create,
                "manage_users": user.is_admin(),
            }),
        },
    ))
}

pub async fn create_form(Authenticated(user): Authenticated<User>) -> laravel::Result<Page> {
    user.authorize(MoviePolicy::create, ()).await?;

    Ok(inertia::render("Movies/Create", props! {}))
}

pub async fn store(
    Authenticated(user): Authenticated<User>,
    Valid(form): Valid<StoreMovie>,
) -> laravel::Result<Redirect> {
    create!(Movie { user: &user, ..form }).await?;

    inertia::flash("toast", "Movie added to catalog.")?;

    Ok(redirect!(index))
}

pub async fn show(Authenticated(user): Authenticated<User>, movie: Movie) -> laravel::Result<Page> {
    user.authorize(MoviePolicy::view, &movie).await?;

    let can_update = user.can(MoviePolicy::update, &movie).await?;
    let can_delete = user.can(MoviePolicy::delete, &movie).await?;

    Ok(inertia::render(
        "Movies/Show",
        props! {
            movie,
            can => serde_json::json!({
                "update": can_update,
                "delete": can_delete,
            }),
        },
    ))
}

pub async fn edit(Authenticated(user): Authenticated<User>, movie: Movie) -> laravel::Result<Page> {
    user.authorize(MoviePolicy::update, &movie).await?;

    Ok(inertia::render("Movies/Edit", props! { movie }))
}

pub async fn update(mut movie: Movie, Valid(form): Valid<UpdateMovie>) -> laravel::Result<Redirect> {
    update!(movie { ..form }).await?;

    inertia::flash("toast", "Movie updated successfully.")?;

    Ok(redirect!(index))
}

pub async fn destroy(Authenticated(user): Authenticated<User>, movie: Movie) -> laravel::Result<Redirect> {
    user.authorize(MoviePolicy::delete, &movie).await?;

    movie.delete().await?;

    inertia::flash("toast", "Movie removed from catalog.")?;

    Ok(redirect!(index))
}
