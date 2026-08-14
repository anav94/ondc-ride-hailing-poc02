use uuid::Uuid;

use crate::{
    models::{
        matched_driver::MatchedDriver,
        trip_estimate::TripEstimate,
    },
    offers::offer::Offer,
    pricing::fare_engine::FareEngine,
};

pub struct OfferGenerator;

impl OfferGenerator {
    pub fn generate_offer(
        matched_driver: MatchedDriver,
        trip_estimate: TripEstimate,
    ) -> Offer {
        let fare = FareEngine::calculate_fare(
            trip_estimate.trip_distance_km,
            trip_estimate.trip_eta_minutes,
            matched_driver.driver.vehicle_type,
        );

        Offer {
            id: format!("OFFER-{}", Uuid::new_v4()),

            driver_id: matched_driver.driver.driver_id,
            driver_name: matched_driver.driver.driver_name,

            vehicle_number: matched_driver.driver.vehicle_number,
            vehicle_model: matched_driver.driver.vehicle_model,
            vehicle_type: format!("{:?}", matched_driver.driver.vehicle_type),

            rating: matched_driver.driver.rating,

            distance_to_pickup_km: matched_driver.distance_to_pickup_km,
            pickup_eta_minutes: matched_driver.pickup_eta_minutes,

            trip_distance_km: trip_estimate.trip_distance_km,
            trip_eta_minutes: trip_estimate.trip_eta_minutes,

            estimated_fare: fare,
            currency: "INR".to_string(),
        }
    }
}