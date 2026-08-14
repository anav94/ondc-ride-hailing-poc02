module State.JourneyStateEngine
    ( applyEvent
    ) where

import Domain.Journey

import Storage.JourneyStorage

import Store.EventBus
import Store.EventStore
import Store.JourneyStore

import State.JourneyEvent
import State.StateTransitionService

import Services.EventService

----------------------------------------------------------------------
-- Apply Journey Event
----------------------------------------------------------------------

applyEvent
    :: JourneyStore
    -> EventStore
    -> EventBus
    -> String          -- Journey UUID
    -> JourneyEvent
    -> IO ()

applyEvent
    journeyStore
    eventStore
    eventBus
    journeyUUID
    event = do

    ------------------------------------------------------------
    -- Fetch Journey
    ------------------------------------------------------------

    maybeJourney <-
        fetchJourney
            journeyStore
            journeyUUID

    case maybeJourney of

        Nothing ->
            pure ()

        Just journey ->

            case transition
                    (currentState journey)
                    event of

                ----------------------------------------------------
                -- Invalid Transition
                ----------------------------------------------------

                Nothing ->
                    pure ()

                ----------------------------------------------------
                -- Valid Transition
                ----------------------------------------------------

                Just newState -> do

                    let updatedJourney =
                            journey
                                { currentState =
                                    newState
                                }

                    ------------------------------------------------
                    -- Persist Updated Journey
                    ------------------------------------------------

                    updateJourney
                        journeyStore
                        updatedJourney

                    ------------------------------------------------
                    -- Record Event
                    ------------------------------------------------

                    recordEvent
                        eventStore
                        eventBus
                        journeyUUID
                        event