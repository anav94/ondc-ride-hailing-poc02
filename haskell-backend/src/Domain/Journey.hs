module Domain.Journey where

import State.JourneyState
import Domain.Offer


data Journey =
    Journey
        { journeyUUID :: String
        , rideId :: String

        ------------------------------------------------------------------
        -- Trip Details
        ------------------------------------------------------------------

        , pickupLocation :: String
        , pickupLatitude :: Double
        , pickupLongitude :: Double

        , destination :: String
        , destinationLatitude :: Double
        , destinationLongitude :: Double

        ------------------------------------------------------------------
        -- Journey State
        ------------------------------------------------------------------

        , currentState :: JourneyState

        ------------------------------------------------------------------
        -- Assignment
        ------------------------------------------------------------------

        , assignedDriverId :: Maybe String

        ------------------------------------------------------------------
        -- Selected Provider Offer
        ------------------------------------------------------------------

        , availableOffers :: [Offer]
        , selectedOffer :: Maybe Offer
        }
        deriving (Show)