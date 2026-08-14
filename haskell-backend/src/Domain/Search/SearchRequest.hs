{-# LANGUAGE DeriveGeneric #-}

module Domain.Search.SearchRequest where

import Data.Aeson
import GHC.Generics

data SearchRequest =
    SearchRequest
        { pickupLocation :: String
        , pickupLatitude :: Double
        , pickupLongitude :: Double

        , destinationLocation :: String
        , destinationLatitude :: Double
        , destinationLongitude :: Double
        }
        deriving
            ( Show
            , Eq
            , Generic
            )

instance FromJSON SearchRequest

instance ToJSON SearchRequest