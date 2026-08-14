const API_BASE = "http://localhost:8080";

function buildSearchRequest(pickup, destination) {
  return {
    context: {
      domain: "ONDC:TRV10",
      action: "search",
      country: "IND",
      city: "std:080",
      version: "2.0.0",

      bap_id: "customer-ui",
      bap_uri: "http://localhost:5173",

      bpp_id: null,
      bpp_uri: null,

      transaction_id: crypto.randomUUID(),
      message_id: crypto.randomUUID(),

      timestamp: new Date().toISOString(),
      ttl: "PT30S",
    },

    message: {
      intent: {
        fulfillment: {
          stops: [
            {
              location: {
                gps: `${pickup.latitude},${pickup.longitude}`,
              },
              type: "START",
            },
            {
              location: {
                gps: `${destination.latitude},${destination.longitude}`,
              },
              type: "END",
            },
          ],
        },

        payment: {
          collected_by: "BAP",
        },
      },
    },
  };
}

async function handleResponse(response) {
  if (!response.ok) {
    throw new Error(await response.text());
  }

  return response.json();
}

export async function searchRide(pickup, destination) {
  const response = await fetch(`${API_BASE}/search`, {
    method: "POST",

    headers: {
      "Content-Type": "application/json",
    },

    body: JSON.stringify(buildSearchRequest(pickup, destination)),
  });

  return handleResponse(response);
}

export async function getJourney(journeyId) {
  const response = await fetch(`${API_BASE}/journeys/${journeyId}`);

  return handleResponse(response);
}

export async function getJourneyEvents(journeyId) {
  const response = await fetch(`${API_BASE}/journeys/${journeyId}/events`);

  return handleResponse(response);
}

export async function getOffer(journeyId) {
  const response = await fetch(`${API_BASE}/journeys/${journeyId}/offer`);

  return handleResponse(response);
}

export async function selectOffer(journeyId, offerId) {
  const response = await fetch(`${API_BASE}/journeys/${journeyId}/select`, {
    method: "POST",

    headers: {
      "Content-Type": "application/json",
    },

    body: JSON.stringify({
      offerId,
    }),
  });

  return handleResponse(response);
}

export async function confirmRide(journeyId) {
  const response = await fetch(`${API_BASE}/journeys/${journeyId}/confirm`, {
    method: "POST",
  });

  return handleResponse(response);
}

export async function cancelRide(journeyId) {
  const response = await fetch(`${API_BASE}/journeys/${journeyId}/cancel`, {
    method: "POST",
  });

  if (!response.ok) {
    throw new Error(await response.text());
  }

  return response.text();
}
