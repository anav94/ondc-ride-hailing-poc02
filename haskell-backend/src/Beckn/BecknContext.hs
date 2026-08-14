{-# LANGUAGE DeriveGeneric #-}

module Beckn.BecknContext where

import GHC.Generics
import Data.Aeson
import Data.Text (Text)

data BecknContext =
    BecknContext
        { domain        :: Text
        , action        :: Text
        , country       :: Text
        , city          :: Text
        , version       :: Text
        , bapId         :: Text
        , bapUri        :: Text
        , bppId         :: Maybe Text
        , bppUri        :: Maybe Text
        , transactionId :: Text
        , messageId     :: Text
        , timestamp     :: Text
        , ttl            :: Text
        }
    deriving (Show, Generic)

instance ToJSON BecknContext where
    toJSON = genericToJSON defaultOptions
        { fieldLabelModifier = \field ->
            case field of
                "bapId"         -> "bap_id"
                "bapUri"        -> "bap_uri"
                "bppId"         -> "bpp_id"
                "bppUri"        -> "bpp_uri"
                "transactionId" -> "transaction_id"
                "messageId"     -> "message_id"
                other           -> other
        }

instance FromJSON BecknContext where
    parseJSON = genericParseJSON defaultOptions
        { fieldLabelModifier = \field ->
            case field of
                "bapId"         -> "bap_id"
                "bapUri"        -> "bap_uri"
                "bppId"         -> "bpp_id"
                "bppUri"        -> "bpp_uri"
                "transactionId" -> "transaction_id"
                "messageId"     -> "message_id"
                other           -> other
        }