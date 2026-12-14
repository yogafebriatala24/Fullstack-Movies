use app::models::{Role, User};
use laravel::testing::prelude::*;

#[laravel::test]
async fn viewers_cannot_access_user_management(app: Application) -> laravel::Result<()> {
    let viewer = User::factory().viewer().create().await?;

    app.get("/users").acting_as(&viewer).await.assert_forbidden();

    app.get("/users/create").acting_as(&viewer).await.assert_forbidden();

    app.post("/users")
        .acting_as(&viewer)
        .form([
            ("name", "Blocked"),
            ("email", "blocked@example.com"),
            ("role", "viewer"),
            ("password", "secret123"),
            ("password_confirmation", "secret123"),
        ])
        .await
        .assert_forbidden();

    Ok(())
}

#[laravel::test]
async fn admins_can_create_users_with_roles_and_update_or_delete_them(app: Application) -> laravel::Result<()> {
    let admin = User::factory().admin().create().await?;

    app.get("/users")
        .acting_as(&admin)
        .await
        .assert_ok()
        .assert_inertia()
        .component("Users/Index")
        .has("users");

    app.post("/users")
        .acting_as(&admin)
        .form([
            ("name", "New Editor"),
            ("email", "EDITOR@example.com"),
            ("role", "admin"),
            ("password", "password123"),
            ("password_confirmation", "password123"),
        ])
        .await
        .assert_redirect_to("/users");

    let created = User::query()
        .filter(User::email.eq("editor@example.com"))
        .first()
        .await?
        .expect("created user should exist");

    assert_eq!(created.role, Role::Admin);

    app.put(format!("/users/{}", created.id))
        .acting_as(&admin)
        .form([
            ("name", "Demoted Viewer"),
            ("email", "editor@example.com"),
            ("role", "viewer"),
            ("password", ""),
            ("password_confirmation", ""),
        ])
        .await
        .assert_redirect_to("/users");

    let updated = User::find_or_fail(created.id).await?;
    assert_eq!(updated.name, "Demoted Viewer");
    assert_eq!(updated.role, Role::Viewer);

    app.delete(format!("/users/{}", created.id))
        .acting_as(&admin)
        .await
        .assert_redirect_to("/users");

    app.assert_model_missing(&created).await;

    Ok(())
}

#[laravel::test]
async fn admins_cannot_delete_themselves(app: Application) -> laravel::Result<()> {
    let admin = User::factory().admin().create().await?;

    app.delete(format!("/users/{}", admin.id))
        .acting_as(&admin)
        .await
        .assert_forbidden();

    app.assert_model_exists(&admin).await;

    Ok(())
}

#[laravel::test]
async fn user_creation_validates_unique_email_and_role(app: Application) -> laravel::Result<()> {
    let admin = User::factory().admin().create().await?;
    let existing = User::factory().create().await?;

    app.post("/users")
        .acting_as(&admin)
        .form([
            ("name", "Duplicate"),
            ("email", existing.email.as_str()),
            ("role", "invalid_role"),
            ("password", "short"),
            ("password_confirmation", "mismatch"),
        ])
        .await
        .assert_redirect()
        .assert_invalid(&["email", "role", "password"]);

    Ok(())
}
