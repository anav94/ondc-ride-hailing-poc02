{-# LANGUAGE DeriveGeneric #-}

module Types.OnInitRequest where

import GHC.Generics
import Data.Aeson

data OnInitRequest =
    OnInitRequest
        { journeyId :: String
        }
        deriving
            ( Show
            , Generic
            )

instance FromJSON OnInitRequest