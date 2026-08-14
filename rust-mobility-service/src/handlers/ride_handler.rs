use axum::{
    extract::{Path, State},
    response::IntoResponse,
    Json,
};

use crate::{
    models::{
        requests::{
            AcceptRidePath,
            CancelRequest,
            ConfirmRequest,
            InitRequest,
            SelectRequest,
            StatusRequest,
        },
        ride_request::RideRequest,
    },
    services::ride_service,
    state::AppState,
};


pub async fn select(
    State(state): State<AppState>,
    Json(payload): Json<SelectRequest>,
) -> &'static str {

    ride_service::select(
        state,
        payload
    )
    .await
}

pub async fn init(
    State(state): State<AppState>,
    Json(payload): Json<InitRequest>,
) -> &'static str {

    ride_service::init(
        state,
        payload,
    )
    .await
}


pub async fn confirm(
    State(state): State<AppState>,
    Json(payload): Json<ConfirmRequest>,
) -> &'static str {

    ride_service::confirm(
        state,
        payload
    )
    .await
}


pub async fn accept_ride(
    Json(payload): Json<StatusRequest>,
) -> &'static str {

    ride_service::accept_ride(payload)
        .await
}


pub async fn start_ride(
    State(state): State<AppState>,
    Json(payload): Json<StatusRequest>,
) -> &'static str {

    ride_service::start_ride(
        state,
        payload,
    )
    .await
}


pub async fn complete_ride(
    State(state): State<AppState>,
    Json(payload): Json<StatusRequest>,
) -> &'static str {

    ride_service::complete_ride(
        state,
        payload,
    )
    .await
}


pub async fn cancel(
    State(state): State<AppState>,
    Json(payload): Json<CancelRequest>,
) -> impl IntoResponse {
    ride_service::cancel(state, payload).await
}


pub async fn list_ride_requests(
    State(state): State<AppState>,
) -> Json<Vec<RideRequest>> {

    Json(
        ride_service::list_ride_requests(state)
            .await
    )
}


pub async fn accept_ride_request(
    Path(path): Path<AcceptRidePath>,
    State(state): State<AppState>,
) -> &'static str {

    ride_service::accept_ride_request(
        state,
        path
    )
    .await
}

pub async fn list_active_rides(
    State(state): State<AppState>,
) -> Json<Vec<RideRequest>> {

    let rides =
        state
            .active_rides
            .lock()
            .await;


    Json(
        rides.clone()
    )
}

pub async fn list_completed_rides(
    state: AppState,
) -> Vec<RideRequest> {

    let rides =
        state
            .completed_rides
            .lock()
            .await;

    rides.clone()
}