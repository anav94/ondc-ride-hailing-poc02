module Services.SearchService
    ( createNewJourney
    , attachOfferFromProvider
    ) where

import App.AppEnv
import App.Flow

import Control.Monad.IO.Class (liftIO)
import Control.Monad.Reader

import Domain.Journey
import Domain.JourneyFactory
import Domain.Offer
import qualified Domain.Search.SearchRequest as SearchRequest

import qualified Clients.ProviderSearchRequest as ProviderSearchRequest

import Infrastructure.IdGenerator

import Storage.JourneyStorage

import State.JourneyEvent
import State.JourneyStateEngine

import Services.EventService

import Clients.ProviderClient


----------------------------------------------------------------------
-- Create Journey
----------------------------------------------------------------------

createNewJourney :: SearchRequest.SearchRequest -> Flow Journey
createNewJourney request = do

    journeyStore <-
        asks appJourneyStore

    eventStore <-
        asks appEventStore

    eventBus <-
        asks appEventBus

    ------------------------------------------------------------
    -- Generate IDs
    ------------------------------------------------------------

    journeyUUID <-
        liftIO generateJourneyUUID

    rideId <-
        liftIO generateRideId

    ------------------------------------------------------------
    -- Build Journey
    ------------------------------------------------------------

    let newJourney =
            createJourney
                journeyUUID
                rideId
                (SearchRequest.pickupLocation request)
                (SearchRequest.pickupLatitude request)
                (SearchRequest.pickupLongitude request)
                (SearchRequest.destinationLocation request)
                (SearchRequest.destinationLatitude request)
                (SearchRequest.destinationLongitude request)

    ------------------------------------------------------------
    -- Persist Journey
    ------------------------------------------------------------

    liftIO $
        persistJourney
            journeyStore
            newJourney

    ------------------------------------------------------------
    -- Record Events
    ------------------------------------------------------------

    liftIO $
        recordEvent
            eventStore
            eventBus
            journeyUUID
            JourneyCreatedEvent

    liftIO $
        applyEvent
            journeyStore
            eventStore
            eventBus
            journeyUUID
            SearchRequested

    ------------------------------------------------------------
    -- Notify Rust Provider
    ------------------------------------------------------------

    let providerRequest =
            ProviderSearchRequest.ProviderSearchRequest
                { ProviderSearchRequest.journeyId = journeyUUID
                , ProviderSearchRequest.pickupLat =
                    SearchRequest.pickupLatitude request
                , ProviderSearchRequest.pickupLon =
                    SearchRequest.pickupLongitude request
                , ProviderSearchRequest.destinationLat =
                    SearchRequest.destinationLatitude request
                , ProviderSearchRequest.destinationLon =
                    SearchRequest.destinationLongitude request
                }

    liftIO $
        sendSearch providerRequest

    ------------------------------------------------------------
    -- Return Updated Journey
    ------------------------------------------------------------

    maybeJourney <-
        liftIO $
            fetchJourney
                journeyStore
                journeyUUID

    case maybeJourney of

        Just journey ->
            pure journey

        Nothing ->
            pure newJourney

----------------------------------------------------------------------
-- Attach Offer received from Rust Provider
----------------------------------------------------------------------

attachOfferFromProvider
    :: String
    -> String
    -> String
    -> String
    -> String
    -> String
    -> Double
    -> String
    -> Int
    -> Flow ()

attachOfferFromProvider
    journeyUUID
    offerIdValue
    driverNameValue
    vehicleTypeValue
    vehicleNumberValue
    vehicleModelValue
    estimatedFareValue
    currencyValue
    etaValue = do

    journeyStore <-
        asks appJourneyStore

    eventStore <-
        asks appEventStore

    eventBus <-
        asks appEventBus

    maybeJourney <-
        liftIO $
            fetchJourney
                journeyStore
                journeyUUID

    case maybeJourney of

        Nothing ->
            pure ()

        Just journey -> do

            ------------------------------------------------------------
            -- Generate Offer ID
            ------------------------------------------------------------


            ------------------------------------------------------------
            -- Build Provider Offer
            ------------------------------------------------------------

            let providerOffer =
                    Offer
                        { offerId = offerIdValue
                        , driverName = driverNameValue
                        , vehicleType = vehicleTypeValue
                        , vehicleNumber = vehicleNumberValue
                        , vehicleModel = vehicleModelValue
                        , estimatedFare = estimatedFareValue
                        , currency = currencyValue
                        , etaMinutes = etaValue
                        ,estimatedDistance = "5 km"
                        }

            let updatedJourney =
                    journey
                        { availableOffers =
                            availableOffers journey ++ [providerOffer]
                        }

            ------------------------------------------------------------
            -- Persist Journey
            ------------------------------------------------------------

            liftIO $
                updateJourney
                    journeyStore
                    updatedJourney

            ------------------------------------------------------------
            -- Apply Event
            ------------------------------------------------------------

            liftIO $
                applyEvent
                    journeyStore
                    eventStore
                    eventBus
                    journeyUUID
                    OfferReceivedEvent

            pure ()