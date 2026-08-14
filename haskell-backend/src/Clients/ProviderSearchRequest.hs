{-# LANGUAGE DeriveGeneric #-}

module Clients.ProviderSearchRequest where

import Data.Aeson
import GHC.Generics

data ProviderSearchRequest =
    ProviderSearchRequest
        { journeyId      :: String
        , pickupLat      :: Double
        , pickupLon      :: Double
        , destinationLat :: Double
        , destinationLon :: Double
        }
        deriving
            ( Show
            , Generic
            )

instance ToJSON ProviderSearchRequest
instance FromJSON ProviderSearchRequest