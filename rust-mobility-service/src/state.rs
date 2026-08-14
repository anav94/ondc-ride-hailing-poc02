use std::sync::Arc;
use tokio::sync::Mutex;

use crate::models::{
    driver::Driver,
    driver_status::DriverStatus,
    vehicle_type::VehicleType,
    ride_request::RideRequest,
};


#[derive(Clone)]
pub struct AppState {

    // Waiting for driver acceptance
    pub ride_requests:
        Arc<Mutex<Vec<RideRequest>>>,

    // Driver accepted / ride in progress
    pub active_rides:
        Arc<Mutex<Vec<RideRequest>>>,

    // Completed rides
    pub completed_rides:
        Arc<Mutex<Vec<RideRequest>>>,

    // Registered drivers
    pub drivers:
        Arc<Mutex<Vec<Driver>>>,
}



pub fn create_app_state() -> AppState {


    AppState {


        ride_requests:
            Arc::new(
                Mutex::new(
                    Vec::new()
                )
            ),



        active_rides:
            Arc::new(
                Mutex::new(
                    Vec::new()
                )
            ),


        completed_rides:
            Arc::new(
                Mutex::new(
                    Vec::new()
                )
            ),




        drivers:
            Arc::new(
                Mutex::new(

                    vec![

                        Driver {

                            driver_id:
                                "driver-001".to_string(),


                            driver_name:
                                "Mohit Gupta".to_string(),


                            vehicle_number:
                                "KA07JK7890".to_string(),


                            vehicle_model:
                                "Maruti Dzire".to_string(),


                            vehicle_type:
                                VehicleType::Cab,


                            latitude:
                                12.9716,


                            longitude:
                                77.5946,


                            rating:
                                4.8,


                            status:
                                DriverStatus::Online,

                        }

                    ]

                )
            ),


    }

}