use serde::{Deserialize, Serialize};

#[derive(Clone, Copy, Debug, Serialize, Deserialize, PartialEq, Eq)]
pub enum VehicleType {
    Bike,
    Auto,
    Cab,
}

impl VehicleType {
    pub fn average_speed_kmph(&self) -> f64 {
        match self {
            VehicleType::Bike => 7.0,
            VehicleType::Auto => 14.0,
            VehicleType::Cab => 20.0,
        }
    }

    pub fn base_fare(&self) -> f64 {
        match self {
            VehicleType::Bike => 6.0,
            VehicleType::Auto => 11.0,
            VehicleType::Cab => 23.0,
        }
    }

    pub fn distance_rate(&self) -> f64 {
        match self {
            VehicleType::Bike => 8.0,
            VehicleType::Auto => 12.0,
            VehicleType::Cab => 15.0,
        }
    }

    pub fn time_rate(&self) -> f64 {
        match self {
            VehicleType::Bike => 1.5,
            VehicleType::Auto => 2.0,
            VehicleType::Cab => 3.0,
        }
    }
}