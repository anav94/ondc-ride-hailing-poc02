use crate::models::{
    driver::Driver,
    driver_status::DriverStatus,
    vehicle_type::VehicleType,
};

pub struct DriverRepository;

impl DriverRepository {
    pub fn get_all_drivers() -> Vec<Driver> {
        vec![
            Driver {
                driver_id: "DRV001".to_string(),
                driver_name: "Rahul Sharma".to_string(),

                vehicle_number: "KA01AB1234".to_string(),
                vehicle_model: "Honda Activa".to_string(),
                vehicle_type: VehicleType::Bike,

                latitude: 12.9350,
                longitude: 77.6240,

                rating: 4.9,

                status: DriverStatus::Online,
            },
            Driver {
                driver_id: "DRV002".to_string(),
                driver_name: "Amit Kumar".to_string(),

                vehicle_number: "KA05CD5678".to_string(),
                vehicle_model: "Bajaj RE".to_string(),
                vehicle_type: VehicleType::Auto,

                latitude: 12.9400,
                longitude: 77.6280,

                rating: 4.8,

                status: DriverStatus::Online,
            },
            Driver {
                driver_id: "DRV003".to_string(),
                driver_name: "Rohit Singh".to_string(),

                vehicle_number: "KA09EF9012".to_string(),
                vehicle_model: "Hyundai i20".to_string(),
                vehicle_type: VehicleType::Cab,

                latitude: 12.9450,
                longitude: 77.6300,

                rating: 4.95,

                status: DriverStatus::Online,
            },
            Driver {
                driver_id: "DRV004".to_string(),
                driver_name: "Vikas Yadav".to_string(),

                vehicle_number: "KA03GH3456".to_string(),
                vehicle_model: "TVS Jupiter".to_string(),
                vehicle_type: VehicleType::Bike,

                latitude: 12.9380,
                longitude: 77.6200,

                rating: 4.7,

                status: DriverStatus::Online,
            },
            Driver {
                driver_id: "DRV005".to_string(),
                driver_name: "Mohit Gupta".to_string(),

                vehicle_number: "KA07JK7890".to_string(),
                vehicle_model: "Maruti Dzire".to_string(),
                vehicle_type: VehicleType::Cab,

                latitude: 12.9480,
                longitude: 77.6320,

                rating: 4.85,

                status: DriverStatus::Online,
            },
        ]
    }

    pub fn get_driver_by_id(driver_id: &str) -> Option<Driver> {
        Self::get_all_drivers()
            .into_iter()
            .find(|driver| driver.driver_id == driver_id)
    }
}