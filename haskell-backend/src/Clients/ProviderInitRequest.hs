{-# LANGUAGE DeriveGeneric #-}

module Clients.ProviderInitRequest where

import GHC.Generics
import Data.Aeson

data ProviderInitRequest =
    ProviderInitRequest
        { journeyId :: String
        }
        deriving
            ( Show
            , Generic
            )

instance ToJSON ProviderInitRequest
instance FromJSON ProviderInitRequest