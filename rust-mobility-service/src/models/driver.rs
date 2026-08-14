use serde::{Deserialize, Serialize};

use crate::models::{
    driver_status::DriverStatus,
    vehicle_type::VehicleType,
};

#[derive(Clone, Debug, Serialize, Deserialize)]
pub struct Driver {
    pub driver_id: String,
    pub driver_name: String,

    pub vehicle_number: String,
    pub vehicle_model: String,
    pub vehicle_type: VehicleType,

    pub latitude: f64,
    pub longitude: f64,

    pub rating: f64,

    pub status: DriverStatus,
}