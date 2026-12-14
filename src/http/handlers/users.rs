use laravel::hash::Password;
use laravel::inertia::{self, Page, props};
use laravel::model::create;
use laravel::prelude::*;

use crate::models::{Role, User, UserPolicy};

#[laravel::input(fills = User)]
#[validate(authorize(UserPolicy::create))]
pub struct StoreUser {
    #[validate(required, max_length(255))]
    pub name: String,
    #[transform(lowercase)]
    #[validate(required, email, max_length(255), unique(User::email))]
    pub email: String,
    pub role: Role,
    #[validate(required, password, confirmed)]
    pub password: Password,
}

#[laravel::input]
#[validate(authorize(UserPolicy::update, route("user")))]
pub struct UpdateUser {
    #[validate(required, max_length(255))]
    pub name: String,
    #[transform(lowercase)]
    #[validate(required, email, max_length(255), unique(User::email, ignore = route("user")))]
    pub email: String,
    pub role: Role,
    #[validate(password, confirmed)]
    pub password: Option<Password>,
}

pub async fn index(Authenticated(user): Authenticated<User>) -> laravel::Result<Page> {
    user.authorize(UserPolicy::view_any, ()).await?;

    let users = User::query().order_by(User::id.desc()).get().await?;

    Ok(inertia::render("Users/Index", props! { users }))
}

pub async fn create_form(Authenticated(user): Authenticated<User>) -> laravel::Result<Page> {
    user.authorize(UserPolicy::create, ()).await?;

    Ok(inertia::render("Users/Create", props! {}))
}

pub async fn store(Valid(form): Valid<StoreUser>) -> laravel::Result<Redirect> {
    create!(User {
        email_verified_at: Some(laravel::now()),
        ..form
    })
    .await?;

    inertia::flash("toast", "User created successfully.")?;

    Ok(redirect!(index))
}

pub async fn edit(Authenticated(user): Authenticated<User>, target: User) -> laravel::Result<Page> {
    user.authorize(UserPolicy::update, &target).await?;

    Ok(inertia::render("Users/Edit", props! { "editedUser" => target }))
}

pub async fn update(mut target: User, Valid(form): Valid<UpdateUser>) -> laravel::Result<Redirect> {
    let mut query = target.update().name(&form.name).email(&form.email).role(form.role);

    if let Some(password) = &form.password {
        query = query.password(password);
    }

    query.await?;

    inertia::flash("toast", "User updated successfully.")?;

    Ok(redirect!(index))
}

pub async fn destroy(Authenticated(user): Authenticated<User>, target: User) -> laravel::Result<Redirect> {
    user.authorize(UserPolicy::delete, &target).await?;

    target.delete().await?;

    inertia::flash("toast", "User deleted.")?;

    Ok(redirect!(index))
}
