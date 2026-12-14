use laravel::db::seeder;
use laravel::model::create;

use crate::models::{Movie, Role, User};

#[seeder(default, without_events)]
pub async fn database() -> laravel::Result<()> {
    let admin = if let Some(existing) = User::query()
        .filter(User::email.eq("admin@example.com"))
        .first()
        .await?
    {
        existing
    } else {
        create!(User::factory() {
            name: "Admin Cinema",
            email: "admin@example.com",
            role: Role::Admin,
        })
        .await?
    };

    if User::query()
        .filter(User::email.eq("viewer@example.com"))
        .first()
        .await?
        .is_none()
    {
        create!(User::factory() {
            name: "Viewer Demo",
            email: "viewer@example.com",
            role: Role::Viewer,
        })
        .await?;
    }

    if Movie::query().count().await? == 0 {
        let samples = [
            (
                "Interstellar",
                "Christopher Nolan",
                "Sci-Fi",
                2014,
                169,
                "A team of explorers travel through a wormhole in space in an attempt to ensure humanity's survival.",
            ),
            (
                "Parasite",
                "Bong Joon-ho",
                "Thriller",
                2019,
                132,
                "Greed and class discrimination threaten the newly formed symbiotic relationship between the wealthy Park family and the destitute Kim clan.",
            ),
            (
                "Spirited Away",
                "Hayao Miyazaki",
                "Animation",
                2001,
                125,
                "During her family's move to the suburbs, a sullen 10-year-old girl wanders into a world ruled by gods, witches, and spirits.",
            ),
            (
                "The Godfather",
                "Francis Ford Coppola",
                "Crime",
                1972,
                175,
                "The aging patriarch of an organized crime dynasty transfers control of his clandestine empire to his reluctant youngest son.",
            ),
            (
                "Dune: Part Two",
                "Denis Villeneuve",
                "Sci-Fi",
                2024,
                166,
                "Paul Atreides unites with the Fremen while on a warpath of revenge against the conspirators who destroyed his family.",
            ),
        ];

        for (title, director, genre, release_year, duration_minutes, synopsis) in samples {
            create!(Movie {
                user: &admin,
                title,
                director,
                genre,
                release_year,
                duration_minutes,
                synopsis: Some(synopsis),
            })
            .await?;
        }
    }

    Ok(())
}
