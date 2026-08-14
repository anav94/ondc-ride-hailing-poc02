use tokio::time::{sleep, Duration};

use crate::{
    matching::driver_matcher::DriverMatcher,
    models::{
        driver_status::DriverStatus,
        requests::SearchRequest,
    },
    offers::offer_generator::OfferGenerator,
    repository::driver_repository::DriverRepository,
    services::{
        callback_service,
        trip_estimation_service::TripEstimationService,
    },
    state::AppState,
};

pub async fn search(_state: AppState, request: SearchRequest) -> &'static str {
    println!("Received /search request");
    println!("Journey ID = {}", request.journey_id);

    // Step 1: Load all drivers
    let drivers = DriverRepository::get_all_drivers();

    // Step 2: Keep only online drivers
    let online_drivers: Vec<_> = drivers
        .into_iter()
        .filter(|driver| driver.status == DriverStatus::Online)
        .collect();

    if online_drivers.is_empty() {
        println!("No online drivers available");
        return "NO_DRIVER";
    }

    // Step 3: Find nearest drivers
    let matched_drivers = DriverMatcher::find_nearest_drivers(
        request.pickup_lat,
        request.pickup_lon,
        online_drivers,
    );

    // Step 4: Generate offers
    let offers: Vec<_> = matched_drivers
        .into_iter()
        .map(|matched_driver| {
            let trip_estimate = TripEstimationService::estimate_trip(
                request.pickup_lat,
                request.pickup_lon,
                request.destination_lat,
                request.destination_lon,
                matched_driver.driver.vehicle_type,
            );

            OfferGenerator::generate_offer(
                matched_driver,
                trip_estimate,
            )
        })
        .collect();

    // Step 5: Choose the best offer
    let offer = match offers.into_iter().next() {
        Some(offer) => offer,
        None => {
            println!("No offers generated");
            return "NO_DRIVER";
        }
    };

    let journey_id = request.journey_id.clone();

    tokio::spawn(async move {
        sleep(Duration::from_secs(3)).await;

        callback_service::send_on_search(
    journey_id,
    offer.id,
    offer.driver_id,
    offer.driver_name,
    offer.vehicle_type,
    offer.vehicle_number,
    offer.vehicle_model,
    offer.estimated_fare,
    offer.currency,
    offer.pickup_eta_minutes as i32,
)
        .await;
    });

    "ACK"
}