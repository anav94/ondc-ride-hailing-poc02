{-# LANGUAGE DeriveGeneric #-}

module Types.GetJourneyResponse where

import GHC.Generics
import Data.Aeson

data GetJourneyResponse =
    GetJourneyResponse
        { responseJourneyId :: String
        , responseRideId :: String

        , responsePickupLocation :: String
        , responsePickupLatitude :: Double
        , responsePickupLongitude :: Double

        , responseDestination :: String
        , responseDestinationLatitude :: Double
        , responseDestinationLongitude :: Double

        , responseState :: String
        }
        deriving (Show, Generic)

instance ToJSON GetJourneyResponse