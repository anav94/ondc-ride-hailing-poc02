{-# LANGUAGE DeriveGeneric #-}

module Clients.ProviderSelectRequest where

import GHC.Generics
import Data.Aeson

data ProviderSelectRequest =
    ProviderSelectRequest
        { journeyId :: String
        , offerId :: String
        }
        deriving (Show, Eq, Generic)

instance ToJSON ProviderSelectRequest
instance FromJSON ProviderSelectRequest