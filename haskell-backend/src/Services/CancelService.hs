module Services.CancelService
    ( requestCancellation
    , completeCancellation
    ) where

import App.AppEnv
import App.Flow

import Control.Monad.IO.Class (liftIO)
import Control.Monad.Reader (asks)

import State.JourneyEvent
import State.JourneyStateEngine

import Clients.ProviderClient

----------------------------------------------------------------------
-- Customer requests cancellation
--
-- Customer
--    ↓
-- POST /journeys/:journeyId/cancel
--    ↓
-- sendCancel()
--    ↓
-- Rust Provider
----------------------------------------------------------------------

requestCancellation
    :: String      -- Journey UUID
    -> Flow ()

requestCancellation journeyUUID =
    liftIO $
        sendCancel
            journeyUUID

----------------------------------------------------------------------
-- Provider callback
--
-- Rust Provider
--    ↓
-- POST /on-cancel
--    ↓
-- RideCancelledEvent
----------------------------------------------------------------------

completeCancellation
    :: String      -- Journey UUID
    -> Flow ()

completeCancellation journeyUUID = do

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
            RideCancelledEvent