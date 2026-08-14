mod handlers;
mod matching;
mod models;
mod offers;
mod pricing;
mod repository;
mod routes;
mod routing;
mod services;
mod state;
mod utils;

use routes::create_router;
use state::create_app_state;

#[tokio::main]
async fn main() {
    let state = create_app_state();

    let app = create_router(state);

    println!("Rust Mobility Service running on :9001");

    let listener = tokio::net::TcpListener::bind("0.0.0.0:9001")
        .await
        .expect("Failed to bind to port 9001");

    axum::serve(listener, app)
        .await
        .expect("Failed to start server");
}
