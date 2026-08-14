use reqwest::Client;

use crate::offers::offer::Offer;

pub async fn send_on_search(
    journey_id: String,
    offer_id: String,
    driver_id: String,
    driver_name: String,
    vehicle_type: String,
    vehicle_number: String,
    vehicle_model: String,
    estimated_fare: f64,
    currency: String,
    eta_minutes: i32,
) {
    let client = Client::new();

    let response = client
        .post("http://localhost:8080/on-search")
        .json(&serde_json::json!({
            "journeyId": journey_id,
            "offerId": offer_id,
            "driverId": driver_id,
            "driverName": driver_name,
            "vehicleType": vehicle_type,
            "vehicleNumber": vehicle_number,
            "vehicleModel": vehicle_model,
            "estimatedFare": estimated_fare,
            "currency": currency,
            "etaMinutes": eta_minutes
        }))
        .send()
        .await;

    match response {
        Ok(response) => {
            println!("✓ on-search callback sent");
            println!("Status: {}", response.status());
        }

        Err(error) => {
            println!(
                "✗ on-search callback failed: {:?}",
                error
            );
        }
    }
}


pub async fn send_on_select(
    journey_id: String,
    offer_id: String,
) {
    let client = Client::new();

    let response = client
        .post("http://localhost:8080/on-select")
        .json(&serde_json::json!({
            "journeyId": journey_id,
            "offerId": offer_id
        }))
        .send()
        .await;

    match response {
        Ok(response) => {
            println!("✓ on-select callback sent");
            println!("Status: {}", response.status());
        }

        Err(error) => {
            println!("✗ on-select callback failed: {:?}", error);
        }
    }
}

pub async fn send_on_init(
    journey_id: String,
) {
    let client = Client::new();

    let response = client
        .post("http://localhost:8080/on-init")
        .json(&serde_json::json!({
            "journeyId": journey_id
        }))
        .send()
        .await;

    match response {
        Ok(response) => {
            println!("✓ on-init callback sent");
            println!("Status: {}", response.status());

            let body =
                response
                    .text()
                    .await
                    .unwrap_or_default();

            println!("Response: {}", body);
        }

        Err(error) => {
            println!(
                "✗ on-init callback failed: {:?}",
                error
            );
        }
    }
}

pub async fn send_on_confirm(
    journey_id: String,
    driver_id: String,
) {
    let client = Client::new();

    let response = client
        .post("http://localhost:8080/on-confirm")
        .json(&serde_json::json!({
            "journeyId": journey_id,
            "driverId": driver_id
        }))
        .send()
        .await;


    match response {

        Ok(response) => {

            println!("✓ on-confirm callback sent");

            println!(
                "Status: {}",
                response.status()
            );

            let body =
                response
                    .text()
                    .await
                    .unwrap_or_default();

            println!(
                "Response: {}",
                body
            );
        }


        Err(error) => {

            println!(
                "✗ on-confirm callback failed: {:?}",
                error
            );

        }
    }
}


pub async fn send_on_status(journey_id: String, status: &str) {
    let client = Client::new();

    let response = client
        .post("http://localhost:8080/on-status")
        .json(&serde_json::json!({
            "journeyId": journey_id,
            "status": status
        }))
        .send()
        .await;

    match response {
        Ok(response) => {
            println!("✓ on-status callback sent");
            println!("Status: {}", response.status());

            let body = response.text().await.unwrap_or_default();
            println!("Response: {}", body);
        }

        Err(error) => {
            println!("✗ on-status callback failed: {:?}", error);
        }
    }
}

pub async fn send_on_cancel(journey_id: String) {
    let client = Client::new();

    let response = client
        .post("http://localhost:8080/on-cancel")
        .json(&serde_json::json!({
            "journeyId": journey_id
        }))
        .send()
        .await;

    match response {
        Ok(_) => {
            println!("✓ on-cancel callback sent");
        }

        Err(error) => {
            println!("✗ on-cancel callback failed: {:?}", error);
        }
    }
}
