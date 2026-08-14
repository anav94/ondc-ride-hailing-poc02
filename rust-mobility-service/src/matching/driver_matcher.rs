use crate::{
    models::{
        driver::Driver,
        matched_driver::MatchedDriver,
    },
    routing::{
        distance_calculator::DistanceCalculator,
        ride_estimator::RideEstimator,
    },
};

pub struct DriverMatcher;

impl DriverMatcher {
    pub fn find_nearest_drivers(
        pickup_lat: f64,
        pickup_lon: f64,
        drivers: Vec<Driver>,
    ) -> Vec<MatchedDriver> {
        let mut matched_drivers: Vec<MatchedDriver> = drivers
            .into_iter()
            .map(|driver| {
                let distance = DistanceCalculator::calculate_distance(
                    pickup_lat,
                    pickup_lon,
                    driver.latitude,
                    driver.longitude,
                );

                let eta = RideEstimator::estimate_eta(
                    distance,
                    driver.vehicle_type,
                );

                MatchedDriver {
                    driver,
                    distance_to_pickup_km: distance,
                    pickup_eta_minutes: eta,
                }
            })
            .collect();

        matched_drivers.sort_by(|a, b| {
            a.distance_to_pickup_km
                .partial_cmp(&b.distance_to_pickup_km)
                .unwrap()
        });

        matched_drivers.truncate(3);

        matched_drivers
    }
}