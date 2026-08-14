{-# LANGUAGE OverloadedStrings #-}

module Api.SearchApi
    ( registerSearchRoutes
    ) where

import Web.Scotty

import App.AppEnv
import App.Flow

import Services.SearchService

import qualified Domain.Search.SearchRequest as InternalSearch
import qualified Domain.Journey as Journey

import qualified Beckn.BecknRequest as BecknRequest
import qualified Beckn.Search as Search
import qualified Types.OnSearchRequest as OnSearch
import qualified Types.SearchResponse as SearchResponse

import Infrastructure.AckBuilder

registerSearchRoutes
    :: AppEnv
    -> ScottyM ()

registerSearchRoutes appEnv = do

    ------------------------------------------------------------
    -- SEARCH
    ------------------------------------------------------------

    post "/search" $ do

        becknRequest <-
            jsonData
                :: ActionM
                    (BecknRequest.BecknRequest Search.SearchRequest)

        let ondcRequest =
                BecknRequest.message becknRequest

        let startStop =
                head
                    (Search.stops
                        (Search.fulfillment
                            (Search.intent ondcRequest)))

        let endStop =
                last
                    (Search.stops
                        (Search.fulfillment
                            (Search.intent ondcRequest)))

        let startGps =
                Search.gps
                    (Search.location startStop)

        let endGps =
                Search.gps
                    (Search.location endStop)

        let (pickupLat, pickupLon) =
                parseGPS startGps

        let (destinationLat, destinationLon) =
                parseGPS endGps

        let requestBody =
                InternalSearch.SearchRequest
                    { InternalSearch.pickupLocation = ""
                    , InternalSearch.pickupLatitude = pickupLat
                    , InternalSearch.pickupLongitude = pickupLon
                    , InternalSearch.destinationLocation = ""
                    , InternalSearch.destinationLatitude = destinationLat
                    , InternalSearch.destinationLongitude = destinationLon
                    }

        journey <-
            liftIO $
                runFlow
                    appEnv
                    (createNewJourney requestBody)

        json $
            SearchResponse.SearchResponse
                { SearchResponse.journeyId =
                    Journey.journeyUUID journey
                }


    ------------------------------------------------------------
    -- ON_SEARCH
    ------------------------------------------------------------

    post "/on-search" $ do

        requestBody <-
            jsonData
                :: ActionM OnSearch.OnSearchRequest

        liftIO $
            putStrLn ">>> RECEIVED /on-search <<<"

        liftIO $
            putStrLn $
                "Offer ID = " ++ OnSearch.offerId requestBody

        liftIO $
            runFlow
                appEnv
                (attachOfferFromProvider
                    (OnSearch.journeyId requestBody)
                    (OnSearch.offerId requestBody)
                    (OnSearch.driverName requestBody)
                    (OnSearch.vehicleType requestBody)
                    (OnSearch.vehicleNumber requestBody)
                    (OnSearch.vehicleModel requestBody)
                    (OnSearch.estimatedFare requestBody)
                    (OnSearch.currency requestBody)
                    (OnSearch.etaMinutes requestBody))

        ack <-
            liftIO $
                buildAckResponse
                    "on_search"

        json ack


------------------------------------------------------------
-- GPS parser
------------------------------------------------------------

parseGPS :: String -> (Double, Double)

parseGPS value =
    let
        (lat, rest) =
            span (/= ',') value

        lon =
            drop 1 rest

    in
        (read lat, read lon)