use crate::models::vehicle_type::VehicleType;

pub struct RideEstimator;

impl RideEstimator {
    pub fn estimate_eta(distance_km: f64, vehicle_type: VehicleType) -> u32 {
        let speed = vehicle_type.average_speed_kmph();

        if speed <= 0.0 {
            return 0;
        }

        let eta_minutes = (distance_km / speed) * 60.0;

        eta_minutes.ceil() as u32
    }
}