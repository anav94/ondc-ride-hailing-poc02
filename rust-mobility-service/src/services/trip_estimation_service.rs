use crate::{
    models::{
        trip_estimate::TripEstimate,
        vehicle_type::VehicleType,
    },
    routing::distance_calculator::DistanceCalculator,
    routing::ride_estimator::RideEstimator,
};

pub struct TripEstimationService;

impl TripEstimationService {
    pub fn estimate_trip(
        pickup_lat: f64,
        pickup_lon: f64,
        destination_lat: f64,
        destination_lon: f64,
        vehicle_type: VehicleType,
    ) -> TripEstimate {

        let distance = DistanceCalculator::calculate_distance(
            pickup_lat,
            pickup_lon,
            destination_lat,
            destination_lon,
        );

        let eta = RideEstimator::estimate_eta(
            distance,
            vehicle_type,
        );

        TripEstimate {
            trip_distance_km: distance,
            trip_eta_minutes: eta,
        }
    }
}