{-# LANGUAGE OverloadedStrings #-}

module Api.JourneyApi
    ( registerJourneyRoutes
    ) where

import Web.Scotty

import App.AppEnv
import App.Flow

import qualified Domain.Journey as Journey
import qualified Domain.Offer as Offer

import Actions.JourneyAction

import Types.GetJourneyResponse
import Types.JourneyEventsResponse
import Types.OfferResponse

import Services.EventService


registerJourneyRoutes
    :: AppEnv
    -> ScottyM ()

registerJourneyRoutes appEnv = do

    ------------------------------------------------------------------
    -- Get Journey
    ------------------------------------------------------------------

    get "/journeys/:journeyId" $ do

        journeyKey <-
            pathParam "journeyId"

        maybeJourney <-
            liftIO $
                runFlow
                    appEnv
                    (getJourney journeyKey)

        case maybeJourney of

            Nothing ->
                text "Journey not found"

            Just journey ->
                json $
                    GetJourneyResponse
                        { responseJourneyId =
                            Journey.journeyUUID journey

                          , responseRideId =
                             Journey.rideId journey

                        , responsePickupLocation =
                            Journey.pickupLocation journey

                        , responsePickupLatitude =
                            Journey.pickupLatitude journey

                        , responsePickupLongitude =
                            Journey.pickupLongitude journey

                        , responseDestination =
                            Journey.destination journey

                        , responseDestinationLatitude =
                            Journey.destinationLatitude journey

                        , responseDestinationLongitude =
                            Journey.destinationLongitude journey

                        , responseState =
                            show
                                (Journey.currentState journey)
                        }

    ------------------------------------------------------------------
    -- Journey Timeline
    ------------------------------------------------------------------

    get "/journeys/:journeyId/events" $ do

        journeyKey <-
            pathParam "journeyId"

        journeyEvents <-
            liftIO $
                getTimeline
                    (appEventStore appEnv)
                    journeyKey

        json $
            JourneyEventsResponse
                { events =
                    map show journeyEvents
                }

    ------------------------------------------------------------------
    -- Selected Offer
    ------------------------------------------------------------------

    get "/journeys/:journeyId/offer" $ do

        journeyKey <-
            pathParam "journeyId"

        maybeJourney <-
            liftIO $
                runFlow
                    appEnv
                    (getJourney journeyKey)

        case maybeJourney of

            Nothing ->
                text "Journey not found"

            Just journey ->

                case Journey.availableOffers journey of

                    [] ->
                        text "Offer not available"

                    offer : _ ->
                        json $
                            OfferResponse
                                { responseOfferId =
                                    Offer.offerId offer

                                , responseDriverName =
                                    Offer.driverName offer

                                , responseVehicleType =
                                    Offer.vehicleType offer

                                , responseVehicleNumber =
                                    Offer.vehicleNumber offer

                                , responseVehicleModel =
                                    Offer.vehicleModel offer

                                , responseEstimatedFare =
                                    Offer.estimatedFare offer

                                , responseCurrency =
                                    Offer.currency offer

                                , responseEtaMinutes =
                                    Offer.etaMinutes offer
                                }