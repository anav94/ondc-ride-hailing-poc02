module Services.ConfirmService
    ( confirmJourney
    , assignDriver
    ) where

import App.AppEnv
import App.Flow

import Control.Monad.IO.Class (liftIO)
import Control.Monad.Reader (asks)

import Domain.Journey
import Domain.Offer

import Storage.JourneyStorage

import State.JourneyEvent
import State.JourneyStateEngine

import Clients.ProviderClient

----------------------------------------------------------------------
-- Confirm Journey
--
-- Beckn Flow:
--
-- Customer
--    ↓
-- /confirm
--    ↓
-- sendConfirm()
--    ↓
-- Rust Provider
--    ↓
-- /on-confirm
--    ↓
-- BookingConfirmedEvent
--    ↓
-- DriverAssignedEvent
----------------------------------------------------------------------

confirmJourney
    :: String
    -> Flow ()

confirmJourney journeyUUID = do

    liftIO $
        putStrLn "========== CONFIRM JOURNEY =========="

    liftIO $
        putStrLn $
            "Journey = " ++ journeyUUID

    journeyStore <- asks appJourneyStore
    eventStore   <- asks appEventStore
    eventBus     <- asks appEventBus

    maybeJourney <-
        liftIO $
            fetchJourney journeyStore journeyUUID

    case maybeJourney of

        Nothing -> do
            liftIO $
                putStrLn "Journey not found"

        Just journey ->

            case selectedOffer journey of

                Nothing -> do
                    liftIO $
                        putStrLn "No selected offer found"

                Just offer -> do

                    liftIO $
                        putStrLn "Applying BookingConfirmedEvent..."

                    liftIO $
                        applyEvent
                            journeyStore
                            eventStore
                            eventBus
                            journeyUUID
                            BookingConfirmedEvent

                    liftIO $
                        putStrLn "BookingConfirmedEvent applied"

                    liftIO $
                        sendConfirm
                            journeyUUID
                            (pickupLocation journey)
                            (destination journey)
                            (round $ estimatedFare offer)
                            (estimatedDistance offer)

                    liftIO $
                        putStrLn "sendConfirm completed"


assignDriver
    :: String
    -> String
    -> Flow ()

assignDriver journeyUUID driverId = do

    journeyStore <- asks appJourneyStore
    eventStore   <- asks appEventStore
    eventBus     <- asks appEventBus

    maybeJourney <-
        liftIO $
            fetchJourney journeyStore journeyUUID

    case maybeJourney of

        Nothing ->
            pure ()

        Just journey -> do

            let updatedJourney =
                    journey
                        { assignedDriverId = Just driverId }

            liftIO $
                updateJourney
                    journeyStore
                    updatedJourney

            liftIO $
                applyEvent
                    journeyStore
                    eventStore
                    eventBus
                    journeyUUID
                    DriverAssignedEvent