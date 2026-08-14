module Domain.JourneyFactory
    ( createJourney
    ) where

import Domain.Journey
import State.JourneyState

createJourney
    :: String      -- Journey UUID
    -> String      -- Ride ID
    -> String      -- Pickup
    -> Double      -- Pickup Latitude
    -> Double      -- Pickup Longitude
    -> String      -- Destination
    -> Double      -- Destination Latitude
    -> Double      -- Destination Longitude
    -> Journey

createJourney
    journeyUUIDValue
    rideIdValue
    pickup
    pickupLat
    pickupLng
    destinationValue
    destinationLat
    destinationLng =

    Journey
        { journeyUUID =
            journeyUUIDValue

        , rideId =
            rideIdValue

        ------------------------------------------------------------

        , pickupLocation =
            pickup

        , pickupLatitude =
            pickupLat

        , pickupLongitude =
            pickupLng

        ------------------------------------------------------------

        , destination =
            destinationValue

        , destinationLatitude =
            destinationLat

        , destinationLongitude =
            destinationLng

        ------------------------------------------------------------

        , currentState =
            JourneyCreated

        , assignedDriverId =
            Nothing

        , availableOffers =
            []
            
        , selectedOffer =
            Nothing
        }