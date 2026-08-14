module Services.EventService
    ( recordEvent
    , getTimeline
    ) where

import Store.EventBus
import Store.EventStore

import State.JourneyEvent

----------------------------------------------------------------------
-- Record Journey Event
----------------------------------------------------------------------

recordEvent
    :: EventStore
    -> EventBus
    -> String          -- Journey UUID
    -> JourneyEvent
    -> IO ()

recordEvent
    store
    bus
    journeyUUID
    event = do

    appendEvent
        store
        journeyUUID
        event

    publishEvent
        bus
        (show event)

----------------------------------------------------------------------
-- Journey Timeline
----------------------------------------------------------------------

getTimeline
    :: EventStore
    -> String          -- Journey UUID
    -> IO [JourneyEvent]

getTimeline =
    getEvents