use serde::{Deserialize, Serialize};

use crate::models::vehicle_type::VehicleType;

#[derive(Debug, Deserialize, Serialize)]
pub struct SearchRequest {
    #[serde(rename = "journeyId")]
    pub journey_id: String,

    #[serde(rename = "pickupLat")]
    pub pickup_lat: f64,

    #[serde(rename = "pickupLon")]
    pub pickup_lon: f64,

    #[serde(rename = "destinationLat")]
    pub destination_lat: f64,

    #[serde(rename = "destinationLon")]
    pub destination_lon: f64,
}


#[derive(Debug, Deserialize, Serialize)]
pub struct SelectRequest {
    #[serde(rename = "journeyId")]
    pub journey_id: String,

    #[serde(rename = "offerId")]
    pub offer_id: String,
}

#[derive(Debug, Deserialize, Serialize)]
pub struct InitRequest {
    #[serde(rename = "journeyId")]
    pub journey_id: String,
}



#[derive(Debug, Deserialize, Serialize)]
pub struct ConfirmRequest {

    pub journey_id: String,

    pub pickup: String,

    pub destination: String,

    pub fare: u32,

    pub distance: String,

}

#[derive(Debug, Deserialize, Serialize)]
pub struct StatusRequest {
    #[serde(rename = "journeyId")]
    pub journey_id: String,
}

#[derive(Debug, Deserialize, Serialize)]
pub struct CancelRequest {
    #[serde(rename = "journeyId")]
    pub journey_id: String,
}


#[derive(Debug, Deserialize)]
pub struct RegisterDriverRequest {
    pub driver_name: String,
    pub vehicle_number: String,
    pub vehicle_model: String,
    pub vehicle_type: VehicleType,
}

#[derive(Clone, Serialize)]
pub struct RideRequestResponse {
    pub request_id: String,
    pub ride_request_id: String,
    pub journey_id: String,
}

#[derive(Debug, Deserialize)]
pub struct AcceptRidePath {
    pub request_id: String,
    pub driver_id: String,
}