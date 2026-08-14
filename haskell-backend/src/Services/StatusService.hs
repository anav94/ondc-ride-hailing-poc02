module Services.StatusService
    ( acceptRide
    , startRide
    , completeRide
    ) where

import App.AppEnv
import App.Flow

import Control.Monad.IO.Class (liftIO)
import Control.Monad.Reader (asks)

import State.JourneyEvent
import State.JourneyStateEngine

----------------------------------------------------------------------
-- Driver Accepted
----------------------------------------------------------------------

acceptRide
    :: String      -- Journey UUID
    -> Flow ()

acceptRide
    journeyUUID = do

    journeyStore <-
        asks appJourneyStore

    eventStore <-
        asks appEventStore

    eventBus <-
        asks appEventBus

    liftIO $
        applyEvent
            journeyStore
            eventStore
            eventBus
            journeyUUID
            DriverAcceptedEvent

----------------------------------------------------------------------
-- Ride Started
----------------------------------------------------------------------

startRide
    :: String      -- Journey UUID
    -> Flow ()

startRide
    journeyUUID = do

    journeyStore <-
        asks appJourneyStore

    eventStore <-
        asks appEventStore

    eventBus <-
        asks appEventBus

    liftIO $
        applyEvent
            journeyStore
            eventStore
            eventBus
            journeyUUID
            RideStartedEvent

----------------------------------------------------------------------
-- Ride Completed
----------------------------------------------------------------------

completeRide
    :: String      -- Journey UUID
    -> Flow ()

completeRide
    journeyUUID = do

    journeyStore <-
        asks appJourneyStore

    eventStore <-
        asks appEventStore

    eventBus <-
        asks appEventBus

    liftIO $
        applyEvent
            journeyStore
            eventStore
            eventBus
            journeyUUID
            RideCompletedEvent