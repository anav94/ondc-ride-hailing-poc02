use serde::{Deserialize, Serialize};

#[derive(Clone, Debug, Serialize, Deserialize)]
pub struct Offer {
    pub id: String,

    pub driver_id: String,
    pub driver_name: String,

    pub vehicle_type: String,
    pub vehicle_number: String,
    pub vehicle_model: String,

    pub rating: f64,

    // Driver → Pickup
    pub distance_to_pickup_km: f64,
    pub pickup_eta_minutes: u32,

    // Pickup → Destination
    pub trip_distance_km: f64,
    pub trip_eta_minutes: u32,

    // Pricing
    pub estimated_fare: f64,
    pub currency: String,
}