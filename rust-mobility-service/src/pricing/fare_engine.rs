use crate::models::vehicle_type::VehicleType;

pub struct FareEngine;

impl FareEngine {
    pub fn calculate_fare(
        distance_km: f64,
        eta_minutes: u32,
        vehicle_type: VehicleType,
    ) -> f64 {
        let base_fare = vehicle_type.base_fare();
        let distance_fare = distance_km * vehicle_type.distance_rate();
        let time_fare = eta_minutes as f64 * vehicle_type.time_rate();

        let total_fare = base_fare + distance_fare + time_fare;

        // Round to 2 decimal places
        (total_fare * 100.0).round() / 100.0
    }
}