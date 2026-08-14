{-# LANGUAGE DeriveGeneric #-}

module Beckn.OnSearch where

import GHC.Generics
import Data.Aeson

data OnSearchResponse =
    OnSearchResponse
        { catalog :: Catalog
        }
    deriving (Show, Generic)

data Catalog =
    Catalog
        { providers :: [Provider]
        }
    deriving (Show, Generic)

data Provider =
    Provider
        { id :: String
        , descriptor :: Descriptor
        , items :: [Item]
        }
    deriving (Show, Generic)

data Descriptor =
    Descriptor
        { name :: String
        }
    deriving (Show, Generic)

data Item =
    Item
        { itemId :: String
        , itemDescriptor :: Descriptor
        , price :: Price
        }
    deriving (Show, Generic)

data Price =
    Price
        { currency :: String
        , value :: String
        }
    deriving (Show, Generic)

instance FromJSON OnSearchResponse
instance FromJSON Catalog
instance FromJSON Provider
instance FromJSON Descriptor
instance FromJSON Item
instance FromJSON Price

instance ToJSON OnSearchResponse
instance ToJSON Catalog
instance ToJSON Provider
instance ToJSON Descriptor
instance ToJSON Item
instance ToJSON Price