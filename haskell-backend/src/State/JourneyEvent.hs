module State.JourneyEvent
    ( JourneyEvent(..)
    ) where

----------------------------------------------------------------------
-- Journey Events
----------------------------------------------------------------------

data JourneyEvent
    = JourneyCreatedEvent
    | SearchRequested
    | OfferReceivedEvent
    | OfferSelectedEvent
    | BookingConfirmedEvent
    | DriverAssignedEvent
    | DriverAcceptedEvent
    | RideStartedEvent
    | RideCompletedEvent
    | RideCancelledEvent
    deriving
        ( Eq
        , Show
        )