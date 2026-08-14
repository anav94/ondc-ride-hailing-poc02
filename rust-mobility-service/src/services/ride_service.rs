use uuid::Uuid;

use crate::{
    models::{
        requests::{
            AcceptRidePath,
            CancelRequest,
            SelectRequest,
            ConfirmRequest,
            InitRequest,
            StatusRequest,
        },
        ride_request::RideRequest,
    },
    services::callback_service::{
        send_on_cancel,
        send_on_confirm,
        send_on_status,
        send_on_select,
        send_on_init,
    },
    state::AppState,
    utils::id_generator::generate_ride_request_id,
};

pub async fn init(
    _state: AppState,
    payload: InitRequest,
) -> &'static str {

    println!("Received /init request");

    println!(
        "Journey ID = {}",
        payload.journey_id
    );

    send_on_init(
        payload.journey_id.clone(),
    )
    .await;

    "ACK"
}

//
// SELECT
//

pub async fn select(
    _state: AppState,
    request: SelectRequest,
) -> &'static str {

    println!("Received /select request");

    println!(
        "Journey ID = {}",
        request.journey_id
    );

    println!(
        "Offer ID = {}",
        request.offer_id
    );

    send_on_select(
        request.journey_id.clone(),
        request.offer_id.clone(),
    )
    .await;

    "ACK"
}


//
// CONFIRM
//

pub async fn confirm(
    state: AppState,
    payload: ConfirmRequest,
) -> &'static str {

    println!(
        "Received /confirm for {}",
        payload.journey_id
    );

    //
    // Check if ride already exists in pending requests
    //

    {
        let requests =
            state
                .ride_requests
                .lock()
                .await;

        if requests
            .iter()
            .any(|request| request.journey_id == payload.journey_id)
        {
            println!(
                "Ride request already exists for journey {}",
                payload.journey_id
            );

        

            return "ACK";
        }
    }

    //
    // Check if ride is already active
    //

    {
        let rides =
            state
                .active_rides
                .lock()
                .await;

        if rides
            .iter()
            .any(|ride| ride.journey_id == payload.journey_id)
        {
            println!(
                "Ride is already active for journey {}",
                payload.journey_id
            );

            return "ACK";
        }
    }

    //
    // Create new ride request
    //

    let ride_request = RideRequest {

        request_id:
            Uuid::new_v4()
                .to_string(),

        ride_request_id:
            generate_ride_request_id(),

        journey_id:
            payload.journey_id,

        pickup:
            payload.pickup,

        destination:
            payload.destination,

        fare:
            payload.fare,

        distance:
            payload.distance,

        customer_name:
            "Rahul Sharma".to_string(),

        driver_id:
            "".to_string(),

        status:
            "SEARCHING_DRIVER".to_string(),
    };

    //
    // Add to pending queue
    //

    {
        let mut requests =
            state
                .ride_requests
                .lock()
                .await;

        requests.push(ride_request);
    }

    println!("Ride request created successfully");

    "ACK"
}


//
// DRIVER ACCEPT STATUS
//

pub async fn accept_ride(
    payload: StatusRequest,
) -> &'static str {

    send_on_status(
        payload.journey_id,
        "DRIVER_ACCEPTED",
    )
    .await;

    "ACK"
}


//
// START RIDE
//

pub async fn start_ride(
    state: AppState,
    payload: StatusRequest,
) -> &'static str {

    println!("==============================");
    println!("START RIDE");
    println!(
        "Journey: {}",
        payload.journey_id
    );
    println!("==============================");

    {
        let mut rides =
            state
                .active_rides
                .lock()
                .await;

        if let Some(ride) =
            rides
                .iter_mut()
                .find(|ride|
                    ride.journey_id == payload.journey_id
                )
        {
            ride.status =
                "RIDE_STARTED"
                    .to_string();

            println!("Ride marked as started");

        } else {

            println!("Ride not found");
        }
    }

    send_on_status(
        payload.journey_id,
        "RIDE_STARTED",
    )
    .await;

    println!(
        "RIDE_STARTED callback sent"
    );

    "ACK"
}


//
// COMPLETE RIDE
//

pub async fn complete_ride(
    state: AppState,
    payload: StatusRequest,
) -> &'static str {

    println!("==============================");
    println!("COMPLETE RIDE");
    println!(
        "Journey: {}",
        payload.journey_id
    );
    println!("==============================");

    //
    // Remove from active rides
    // and move to completed rides
    //

    let completed_ride = {

        let mut rides =
            state
                .active_rides
                .lock()
                .await;

        let ride =
            rides
                .iter()
                .find(|ride|
                    ride.journey_id
                        == payload.journey_id
                )
                .cloned();

        rides.retain(|ride|
            ride.journey_id
                != payload.journey_id
        );

        ride
    };

    if let Some(mut ride) =
        completed_ride
    {

        ride.status =
            "RIDE_COMPLETED"
                .to_string();

        state
            .completed_rides
            .lock()
            .await
            .push(ride);

        println!(
            "Ride moved to completed rides"
        );
    }

    send_on_status(
        payload.journey_id,
        "RIDE_COMPLETED",
    )
    .await;

    println!(
        "RIDE_COMPLETED callback sent"
    );

    "ACK"
}


//
// CANCEL
//

pub async fn cancel(
    state: AppState,
    payload: CancelRequest,
) -> &'static str {

    println!("==============================");
    println!("CANCEL RIDE");
    println!(
        "Journey: {}",
        payload.journey_id
    );
    println!("==============================");

    //
    // Remove pending request
    //

    {
        let mut requests =
            state
                .ride_requests
                .lock()
                .await;

        requests.retain(|request|
            request.journey_id
                != payload.journey_id
        );
    }

    //
    // Remove active ride
    //

    {
        let mut rides =
            state
                .active_rides
                .lock()
                .await;

        rides.retain(|ride|
            ride.journey_id
                != payload.journey_id
        );
    }

    println!(
        "Ride removed from backend state"
    );

    send_on_cancel(
        payload.journey_id,
    )
    .await;

    println!(
        "RIDE_CANCELLED callback sent"
    );

    "ACK"
}


//
// DRIVER DASHBOARD
// Pending ride requests
//

pub async fn list_ride_requests(
    state: AppState,
) -> Vec<RideRequest> {

    let requests =
        state
            .ride_requests
            .lock()
            .await;

    requests.clone()
}


//
// DRIVER ACCEPTS REQUEST
//

pub async fn accept_ride_request(
    state: AppState,
    path: AcceptRidePath,
) -> &'static str {

    println!("==============================");
    println!("DRIVER ACCEPT ENDPOINT HIT");

    println!(
        "Request ID: {}",
        path.request_id
    );

    println!(
        "Driver ID : {}",
        path.driver_id
    );

    println!("==============================");

    let mut requests =
        state
            .ride_requests
            .lock()
            .await;

    println!(
        "Pending ride requests: {}",
        requests.len()
    );

    let maybe_request =
        requests
            .iter()
            .find(|request|
                request.request_id
                    == path.request_id
            )
            .cloned();

    match maybe_request {

        None => {

            println!(
                "❌ Ride Request Not Found"
            );

            "Ride Request Not Found"
        }

        Some(request) => {

            println!(
                "✅ Matching ride request found"
            );

            println!(
                "Journey ID: {}",
                request.journey_id
            );

            println!(
                "Calling send_on_confirm..."
            );

            send_on_confirm(
                request.journey_id.clone(),
                path.driver_id.clone(),
            )
            .await;

            println!(
                "send_on_confirm completed"
            );

            println!(
                "Calling send_on_status..."
            );

            send_on_status(
                request.journey_id.clone(),
                "DRIVER_ACCEPTED",
            )
            .await;

            println!(
                "send_on_status completed"
            );

            requests.retain(|request|
                request.request_id
                    != path.request_id
            );

            println!(
                "Removed from pending queue"
            );

            drop(requests);

            //
            // Update ride details
            //

            let mut active_request =
                request;

            active_request.driver_id =
                path.driver_id.clone();

            active_request.status =
                "DRIVER_ACCEPTED"
                    .to_string();

            state
                .active_rides
                .lock()
                .await
                .push(active_request);

            println!(
                "Moved to active rides"
            );

            println!(
                "Ride accepted by driver {}",
                path.driver_id
            );

            "ACK"
        }
    }
}


//
// COMPLETED RIDES
//

pub async fn list_completed_rides(
    state: AppState,
) -> Vec<RideRequest> {

    let rides =
        state
            .completed_rides
            .lock()
            .await;

    rides.clone()
}