{-# LANGUAGE DeriveGeneric #-}

module Domain.Select.CustomerSelectRequest where

import Data.Aeson
import GHC.Generics

data CustomerSelectRequest =
    CustomerSelectRequest
        { offerId :: String
        }
        deriving
            (Show, Eq, Generic)

instance FromJSON CustomerSelectRequest
instance ToJSON CustomerSelectRequest