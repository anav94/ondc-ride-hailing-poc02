module State.JourneyState
    ( JourneyState(..)
    ) where

----------------------------------------------------------------------
-- Journey Lifecycle States
----------------------------------------------------------------------

data JourneyState
    = JourneyCreated
    | Searching
    | OfferReceived
    | OfferSelected
    | BookingConfirmed
    | DriverAssigned
    | DriverAccepted
    | RideStarted
    | RideCompleted
    | RideCancelled
    deriving
        ( Eq
        , Show
        )