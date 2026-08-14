use uuid::Uuid;

use crate::{
    models::{
        driver::Driver,
        driver_status::DriverStatus,
        requests::RegisterDriverRequest,
    },
    repository::driver_repository::DriverRepository,
    state::AppState,
};

pub async fn register_driver(
    _state: AppState,
    request: RegisterDriverRequest,
) -> Driver {
    Driver {
        driver_id: Uuid::new_v4().to_string(),
        driver_name: request.driver_name,
        vehicle_number: request.vehicle_number,
        vehicle_model: request.vehicle_model,
        vehicle_type: request.vehicle_type,
        latitude: 0.0,
        longitude: 0.0,
        rating: 5.0,
        status: DriverStatus::Offline,
    }
}

pub async fn list_drivers() -> Vec<Driver> {
    DriverRepository::get_all_drivers()
}

pub async fn driver_online(
    _driver_id: String,
) -> &'static str {
    // TODO: Update DriverRepository when persistence is added.
    "OK"
}

pub async fn driver_offline(
    _driver_id: String,
) -> &'static str {
    // TODO: Update DriverRepository when persistence is added.
    "OK"
}