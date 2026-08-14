const API_BASE = "http://localhost:9001";

// ===============================
// DRIVER DETAILS
// ===============================

export async function getDrivers() {
  const response = await fetch(`${API_BASE}/drivers`);

  if (!response.ok) {
    throw new Error("Failed loading drivers");
  }

  return response.json();
}

// ===============================
// AVAILABLE RIDE REQUESTS
// ===============================

export async function getRideRequests() {
  const response = await fetch(`${API_BASE}/ride-requests`);

  if (!response.ok) {
    throw new Error("Failed loading ride requests");
  }

  return response.json();
}

// ===============================
// ACCEPT RIDE REQUEST
// ===============================

export async function acceptRideRequest(requestId, driverId) {
  const response = await fetch(
    `${API_BASE}/ride-requests/${requestId}/accept/${driverId}`,

    {
      method: "POST",
    },
  );

  if (!response.ok) {
    throw new Error("Failed accepting ride");
  }

  return response.text();
}

// ===============================
// ACTIVE RIDES
// ===============================

export async function getActiveRides() {
  const response = await fetch(`${API_BASE}/active-rides`);

  if (!response.ok) {
    throw new Error("Failed loading active rides");
  }

  return response.json();
}

// ===============================
// START RIDE
// ===============================

export async function startRide(journeyId) {
  const response = await fetch(
    `${API_BASE}/start-ride`,

    {
      method: "POST",

      headers: {
        "Content-Type": "application/json",
      },

      body: JSON.stringify({
        journeyId,
      }),
    },
  );

  if (!response.ok) {
    throw new Error("Failed starting ride");
  }

  return response.text();
}

// ===============================
// COMPLETE RIDE
// ===============================

export async function completeRide(journeyId) {
  const response = await fetch(
    `${API_BASE}/complete-ride`,

    {
      method: "POST",

      headers: {
        "Content-Type": "application/json",
      },

      body: JSON.stringify({
        journeyId,
      }),
    },
  );

  if (!response.ok) {
    throw new Error("Failed completing ride");
  }

  return response.text();
}

// ===============================
// CANCEL RIDE
// ===============================

export async function cancelRide(journeyId) {
  const response = await fetch(
    `${API_BASE}/cancel`,

    {
      method: "POST",

      headers: {
        "Content-Type": "application/json",
      },

      body: JSON.stringify({
        journeyId,
      }),
    },
  );

  if (!response.ok) {
    throw new Error("Failed cancelling ride");
  }

  return response.text();
}

export async function getDriverProfile() {
  const response = await fetch(`${API_BASE}/driver-profile`);

  if (!response.ok) {
    throw new Error("Failed loading driver profile");
  }

  return response.json();
}

export async function getCompletedRides() {
  const response = await fetch(`${API_BASE}/completed-rides`);

  if (!response.ok) {
    throw new Error("Failed to fetch completed rides");
  }

  return response.json();
}
