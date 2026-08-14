{-# LANGUAGE DeriveGeneric #-}

module Types.OnSearchRequest where

import GHC.Generics
import Data.Aeson

data OnSearchRequest =
    OnSearchRequest
        { journeyId :: String
        , driverId :: String
        , driverName :: String
        , vehicleType :: String
        , vehicleNumber :: String
        , vehicleModel :: String
        , etaMinutes :: Int
        ,estimatedFare :: Double
        ,currency :: String
        , offerId :: String
        }
        deriving (Show, Generic)

instance FromJSON OnSearchRequest