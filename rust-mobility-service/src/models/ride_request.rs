#[derive(Clone, Debug, serde::Serialize)]
pub struct RideRequest {

    pub request_id: String,

    pub ride_request_id: String,

    pub journey_id: String,


    pub pickup: String,

    pub destination: String,


    pub fare: u32,

    pub distance: String,


    pub customer_name: String,

    pub driver_id: String,

    pub status: String,
}