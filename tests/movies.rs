use app::models::{Movie, User};
use laravel::model::create;
use laravel::testing::prelude::*;

#[laravel::test]
async fn guests_are_redirected_to_login(app: Application) {
    app.get("/movies").await.assert_redirect_to("/login");
}

#[laravel::test]
async fn viewers_can_browse_and_inspect_movies(app: Application) -> laravel::Result<()> {
    let viewer = User::factory().viewer().create().await?;
    let movie = Movie::factory().create().await?;

    app.get("/movies")
        .acting_as(&viewer)
        .await
        .assert_ok()
        .assert_inertia()
        .component("Movies/Index")
        .has_count("movies", 1)
        .equals("can.create", false);

    app.get(format!("/movies/{}", movie.id))
        .acting_as(&viewer)
        .await
        .assert_ok()
        .assert_inertia()
        .component("Movies/Show")
        .equals("movie.title", movie.title)
        .equals("can.update", false)
        .equals("can.delete", false);

    Ok(())
}

#[laravel::test]
async fn viewers_cannot_create_update_or_delete_movies(app: Application) -> laravel::Result<()> {
    let viewer = User::factory().viewer().create().await?;
    let movie = Movie::factory().create().await?;

    app.get("/movies/create").acting_as(&viewer).await.assert_forbidden();

    app.post("/movies")
        .acting_as(&viewer)
        .form([
            ("title", "Blocked Film"),
            ("director", "Director"),
            ("genre", "Drama"),
            ("release_year", "2024"),
            ("duration_minutes", "100"),
        ])
        .await
        .assert_forbidden();

    app.put(format!("/movies/{}", movie.id))
        .acting_as(&viewer)
        .form([
            ("title", "Changed"),
            ("director", "Director"),
            ("genre", "Drama"),
            ("release_year", "2024"),
            ("duration_minutes", "100"),
        ])
        .await
        .assert_forbidden();

    app.delete(format!("/movies/{}", movie.id))
        .acting_as(&viewer)
        .await
        .assert_forbidden();

    app.assert_model_exists(&movie).await;

    Ok(())
}

#[laravel::test]
async fn admins_can_create_update_and_delete_movies(app: Application) -> laravel::Result<()> {
    let admin = User::factory().admin().create().await?;

    app.post("/movies")
        .acting_as(&admin)
        .form([
            ("title", "Inception"),
            ("director", "Christopher Nolan"),
            ("genre", "Sci-Fi"),
            ("release_year", "2010"),
            ("duration_minutes", "148"),
            ("synopsis", "A thief steals corporate secrets via dream-sharing."),
        ])
        .await
        .assert_redirect_to("/movies");

    let created = Movie::query()
        .filter(Movie::title.eq("Inception"))
        .first()
        .await?
        .expect("movie should exist");

    assert_eq!(created.user_id, admin.id);
    assert_eq!(created.release_year, 2010);

    app.put(format!("/movies/{}", created.id))
        .acting_as(&admin)
        .form([
            ("title", "Inception (Director's Cut)"),
            ("director", "Christopher Nolan"),
            ("genre", "Sci-Fi"),
            ("release_year", "2010"),
            ("duration_minutes", "152"),
            ("synopsis", "Updated synopsis."),
        ])
        .await
        .assert_redirect_to("/movies");

    app.assert_database_has(
        "movies",
        json!({
            "id": created.id,
            "title": "Inception (Director's Cut)",
            "duration_minutes": 152,
        }),
    )
    .await;

    app.delete(format!("/movies/{}", created.id))
        .acting_as(&admin)
        .await
        .assert_redirect_to("/movies");

    app.assert_model_missing(&created).await;

    Ok(())
}

#[laravel::test]
async fn movie_creation_validates_required_fields(app: Application) -> laravel::Result<()> {
    let admin = User::factory().admin().create().await?;

    app.post("/movies")
        .acting_as(&admin)
        .form([
            ("title", ""),
            ("director", ""),
            ("genre", "Drama"),
            ("release_year", "1700"),
            ("duration_minutes", "0"),
        ])
        .await
        .assert_redirect()
        .assert_invalid(&["title", "director", "release_year", "duration_minutes"]);

    Ok(())
}

#[laravel::test]
async fn movies_can_be_filtered_by_search_and_genre(app: Application) -> laravel::Result<()> {
    let viewer = User::factory().viewer().create().await?;

    create!(Movie::factory() {
        title: "Interstellar",
        director: "Christopher Nolan",
        genre: "Sci-Fi",
    })
    .await?;

    create!(Movie::factory() {
        title: "Parasite",
        director: "Bong Joon-ho",
        genre: "Thriller",
    })
    .await?;

    app.get("/movies?search=nolan&genre=Sci-Fi")
        .acting_as(&viewer)
        .await
        .assert_ok()
        .assert_inertia()
        .component("Movies/Index")
        .has_count("movies", 1)
        .first("movies", |movie| movie.equals("title", "Interstellar").etc());

    Ok(())
}
