{-# LANGUAGE OverloadedStrings #-}

module Clients.ProviderClient
    ( sendSearch
    , sendSelect
    , sendInit
    , sendConfirm
    , sendStatus
    , sendCancel
    ) where

import Network.HTTP.Simple

import Data.Aeson
    ( object
    , (.=)
    )

import qualified Clients.ProviderSearchRequest as ProviderSearchRequest
import qualified Clients.ProviderSelectRequest as ProviderSelectRequest
import qualified Clients.ProviderConfirmRequest as ProviderConfirmRequest
import qualified Clients.ProviderCancelRequest as ProviderCancelRequest
import qualified Clients.ProviderInitRequest as ProviderInitRequest

------------------------------------------------------------
-- Search
------------------------------------------------------------

sendSearch
    :: ProviderSearchRequest.ProviderSearchRequest
    -> IO ()

sendSearch providerRequest = do

    initialRequest <-
        parseRequest
            "POST http://localhost:9001/search"

    let request =
            setRequestMethod
                "POST"
            $
            setRequestHeader
                "Content-Type"
                ["application/json"]
            $
            setRequestBodyJSON
                providerRequest
            $
            initialRequest

    response <-
        httpNoBody
            request

    print $
        getResponseStatusCode
            response

------------------------------------------------------------
-- Select
------------------------------------------------------------

sendSelect
    :: ProviderSelectRequest.ProviderSelectRequest
    -> IO ()

sendSelect providerRequest = do

    initialRequest <-
        parseRequest
            "POST http://localhost:9001/select"

    let request =
            setRequestMethod
                "POST"
            $
            setRequestHeader
                "Content-Type"
                ["application/json"]
            $
            setRequestBodyJSON providerRequest
            $
            initialRequest

    response <-
        httpNoBody
            request

    print $
        getResponseStatusCode
            response


------------------------------------------------------------
-- Init
------------------------------------------------------------

sendInit
    :: String
    -> IO ()

sendInit journeyUUID = do

    initialRequest <-
        parseRequest
            "POST http://localhost:9001/init"

    let request =
            setRequestMethod
                "POST"
            $
            setRequestHeader
                "Content-Type"
                ["application/json"]
            $
            setRequestBodyJSON
                ProviderInitRequest.ProviderInitRequest
                    { ProviderInitRequest.journeyId =
                        journeyUUID
                    }
            $
            initialRequest

    response <-
        httpNoBody
            request

    print $
        getResponseStatusCode
            response


------------------------------------------------------------
-- Confirm
------------------------------------------------------------

sendConfirm
    :: String
    -> String
    -> String
    -> Int
    -> String
    -> IO ()

sendConfirm
    journeyId
    pickup
    destination
    fare
    distance = do


    initialRequest <-
        parseRequest
            "POST http://localhost:9001/confirm"


    let request =

            setRequestMethod
                "POST"

            $
            setRequestHeader
                "Content-Type"
                ["application/json"]

            $
            setRequestBodyJSON

                (object

                    [ "journey_id"
                        .= journeyId

                    , "pickup"
                        .= pickup

                    , "destination"
                        .= destination

                    , "fare"
                        .= fare

                    , "distance"
                        .= distance

                    ]

                )

            $
            initialRequest



    response <-
        httpNoBody
            request



    print
        (
            getResponseStatusCode
                response
        )
------------------------------------------------------------
-- Status
------------------------------------------------------------

sendStatus
    :: String
    -> IO ()

sendStatus journeyKey =
    putStrLn $
        "TODO : send STATUS -> "
            ++ journeyKey


------------------------------------------------------------
-- Cancel
------------------------------------------------------------

sendCancel
    :: String
    -> IO ()

sendCancel journeyKey = do

    initialRequest <-
        parseRequest
            "POST http://localhost:9001/cancel"

    let request =
            setRequestMethod
                "POST"
            $
            setRequestHeader
                "Content-Type"
                ["application/json"]
            $
            setRequestBodyJSON
                ProviderCancelRequest.ProviderCancelRequest
                    { ProviderCancelRequest.journeyId =
                        journeyKey
                    }
            $
            initialRequest

    response <-
        httpNoBody
            request

    print $
        getResponseStatusCode
            response