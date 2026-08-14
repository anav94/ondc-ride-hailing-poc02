{-# LANGUAGE DeriveGeneric #-}

module Types.SearchResponse where

import GHC.Generics
import Data.Aeson

data SearchResponse =
    SearchResponse
        { journeyId :: String
        }
    deriving (Show, Generic)

instance ToJSON SearchResponse