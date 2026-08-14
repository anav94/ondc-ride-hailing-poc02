use axum::{
    extract::{Path, State},
    Json,
};

use crate::{
    models::{
        driver::Driver,
        requests::RegisterDriverRequest,
        ride_request::RideRequest,
    },
    services::{
        driver_service,
        ride_service,
    },
    state::AppState,
};

pub async fn get_driver_profile(
    State(state): State<AppState>,
)
-> Json<Vec<Driver>> {


    let drivers =
        state
            .drivers
            .lock()
            .await;


    Json(
        drivers.clone()
    )
}

pub async fn register_driver(
    State(state): State<AppState>,
    Json(request): Json<RegisterDriverRequest>,
) -> Json<Driver> {
    Json(driver_service::register_driver(state, request).await)
}

pub async fn list_drivers() -> Json<Vec<Driver>> {
    Json(driver_service::list_drivers().await)
}

pub async fn driver_online(
    Path(driver_id): Path<String>,
) -> &'static str {
    driver_service::driver_online(driver_id).await
}

pub async fn driver_offline(
    Path(driver_id): Path<String>,
) -> &'static str {
    driver_service::driver_offline(driver_id).await
}

pub async fn completed_rides(
    State(state): State<AppState>,
)
-> Json<Vec<RideRequest>> {

    Json(
        ride_service::list_completed_rides(state).await
    )
}