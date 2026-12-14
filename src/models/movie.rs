use laravel::auth::policy;
use laravel::model::{BelongsTo, Faker, IntoCreate, create, factory, model};
use laravel::time::Timestamp;

use crate::models::User;

#[model]
pub struct Movie {
    pub id: u64,
    pub user_id: u64,
    pub title: String,
    pub director: String,
    pub genre: String,
    pub release_year: i32,
    pub duration_minutes: i32,
    pub synopsis: Option<String>,
    pub created_at: Timestamp,
    pub updated_at: Timestamp,

    #[belongs_to]
    pub user: BelongsTo<User>,
}

pub struct MoviePolicy;

#[policy]
impl MoviePolicy {
    pub fn view_any(_user: &User) -> bool {
        true
    }

    pub fn view(_user: &User, _movie: &Movie) -> bool {
        true
    }

    pub fn create(user: &User) -> bool {
        user.is_admin()
    }

    pub fn update(user: &User, _movie: &Movie) -> bool {
        user.is_admin()
    }

    pub fn delete(user: &User, _movie: &Movie) -> bool {
        user.is_admin()
    }
}

#[factory(Movie)]
pub struct MovieFactory;

impl MovieFactory {
    fn definition(fake: &mut Faker) -> impl IntoCreate<Movie> {
        create!(Movie {
            user: User::factory(),
            title: fake.sentence(),
            director: fake.name(),
            genre: "Drama",
            release_year: 2024,
            duration_minutes: 120,
            synopsis: Some(fake.paragraph()),
        })
    }
}
