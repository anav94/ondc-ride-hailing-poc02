module State.StateTransitionService
    ( transition
    ) where

import State.JourneyEvent
import State.JourneyState

----------------------------------------------------------------------
-- Journey State Transitions
----------------------------------------------------------------------

transition
    :: JourneyState
    -> JourneyEvent
    -> Maybe JourneyState

----------------------------------------------------------------------
-- Search Flow
----------------------------------------------------------------------

transition JourneyCreated SearchRequested =
    Just Searching

transition Searching OfferReceivedEvent =
    Just OfferReceived

----------------------------------------------------------------------
-- Booking Flow
----------------------------------------------------------------------

transition OfferReceived OfferSelectedEvent =
    Just OfferSelected

transition OfferSelected BookingConfirmedEvent =
    Just BookingConfirmed



----------------------------------------------------------------------
-- Driver Assignment
----------------------------------------------------------------------


transition BookingConfirmed DriverAcceptedEvent =
    Just DriverAccepted
----------------------------------------------------------------------
-- Ride Lifecycle
----------------------------------------------------------------------

transition DriverAccepted RideStartedEvent =
    Just RideStarted

transition RideStarted RideCompletedEvent =
    Just RideCompleted

----------------------------------------------------------------------
-- Cancellation
----------------------------------------------------------------------

transition Searching RideCancelledEvent =
    Just RideCancelled

transition OfferReceived RideCancelledEvent =
    Just RideCancelled

transition OfferSelected RideCancelledEvent =
    Just RideCancelled

transition BookingConfirmed RideCancelledEvent =
    Just RideCancelled

transition DriverAssigned RideCancelledEvent =
    Just RideCancelled

transition DriverAccepted RideCancelledEvent =
    Just RideCancelled

transition RideStarted RideCancelledEvent =
    Just RideCancelled

----------------------------------------------------------------------
-- Invalid Transition
----------------------------------------------------------------------

transition _ _ =
    Nothing