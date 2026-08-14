{-# LANGUAGE DeriveGeneric #-}

module Beckn.Search where

import GHC.Generics
import Data.Aeson
import Data.Aeson.Types (defaultOptions)

data SearchRequest =
    SearchRequest
        { intent :: Intent
        }
    deriving (Show, Generic)

data Intent =
    Intent
        { fulfillment :: Fulfillment
        , payment :: Payment
        }
    deriving (Show, Generic)

data Fulfillment =
    Fulfillment
        { stops :: [Stop]
        }
    deriving (Show, Generic)

data Stop =
    Stop
        { location :: Location
        , type_ :: String
        }
    deriving (Show, Generic)

data Location =
    Location
        { gps :: String
        }
    deriving (Show, Generic)

data Payment =
    Payment
        { collected_by :: String
        }
    deriving (Show, Generic)


instance FromJSON SearchRequest
instance ToJSON SearchRequest

instance FromJSON Intent
instance ToJSON Intent

instance FromJSON Fulfillment
instance ToJSON Fulfillment


instance FromJSON Stop where
    parseJSON =
        genericParseJSON
            defaultOptions
                { fieldLabelModifier =
                    \field ->
                        if field == "type_"
                            then "type"
                            else field
                }


instance ToJSON Stop where
    toJSON =
        genericToJSON
            defaultOptions
                { fieldLabelModifier =
                    \field ->
                        if field == "type_"
                            then "type"
                            else field
                }


instance FromJSON Location
instance ToJSON Location

instance FromJSON Payment
instance ToJSON Payment