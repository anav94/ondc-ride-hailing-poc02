use serde::{Deserialize, Serialize};

use crate::models::driver::Driver;

#[derive(Clone, Debug, Serialize, Deserialize)]
pub struct MatchedDriver {
    pub driver: Driver,

    /// Distance from driver to customer's pickup location (km)
    pub distance_to_pickup_km: f64,

    /// Estimated time for driver to reach pickup
    pub pickup_eta_minutes: u32,
}