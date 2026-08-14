use axum::{
    Router,
    routing::{get, post},
};

use tower_http::cors::{Any, CorsLayer};

use crate::{
    handlers::{
        driver_handler::{
            driver_offline,
            driver_online,
            list_drivers,
            register_driver,
            get_driver_profile,
            completed_rides,
        },

        health_handler::root,

        ride_handler::{
            accept_ride,
            accept_ride_request,
            cancel,
            complete_ride,
            confirm,
            init,
            list_ride_requests,
            list_active_rides,
            select,
            start_ride,
        },

        search_handler::search,
    },

    state::AppState,
};



pub fn create_router(
    state: AppState
) -> Router {


    Router::new()


        // Health

        .route(
            "/",
            get(root)
        )



        // Beckn lifecycle

        .route(
            "/search",
            post(search)
        )

        .route(
            "/driver-profile",
            get(get_driver_profile)
        )

        .route(
            "/select",
            post(select)
        )

        .route(
    "/init",
    post(init)
)


        .route(
            "/confirm",
            post(confirm)
        )



        // Ride lifecycle

        .route(
            "/accept-ride",
            post(accept_ride)
        )


        .route(
            "/start-ride",
            post(start_ride)
        )


        .route(
            "/complete-ride",
            post(complete_ride)
        )


        .route(
            "/cancel",
            post(cancel)
        )



        // Driver management

        .route(
            "/drivers",
            post(register_driver)
        )


        .route(
            "/drivers",
            get(list_drivers)
        )


        .route(
            "/drivers/:driver_id/online",
            post(driver_online)
        )


        .route(
            "/drivers/:driver_id/offline",
            post(driver_offline)
        )



        // Driver ride queue

        .route(
            "/ride-requests",
            get(list_ride_requests)
        )


        .route(
            "/active-rides",
            get(list_active_rides)
        )


        .route(
            "/ride-requests/:request_id/accept/:driver_id",
            post(accept_ride_request)
        )

        .route(
            "/completed-rides",
            get(completed_rides),
        )



        // CORS

        .layer(
            CorsLayer::new()
                .allow_origin(Any)
                .allow_methods(Any)
                .allow_headers(Any)
        )


        .with_state(state)

}