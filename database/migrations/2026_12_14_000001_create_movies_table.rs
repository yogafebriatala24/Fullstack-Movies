use laravel::db::Transaction;

pub async fn migrate(tx: &mut Transaction<'_>) -> laravel::Result<()> {
    tx.schema()
        .create("movies", |table| {
            table.id();
            table.foreign_id("user_id").constrained().cascade_on_delete();
            table.string("title");
            table.string("director");
            table.string("genre");
            table.integer("release_year");
            table.integer("duration_minutes");
            table.text("synopsis").nullable();
            table.timestamps();

            table.index(["genre", "release_year"]);
        })
        .await
}
