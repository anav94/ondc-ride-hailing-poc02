module Storage.JourneyStorage
    ( persistJourney
    , fetchJourney
    , updateJourney
    ) where

import Domain.Journey
import Store.JourneyStore

----------------------------------------------------------------------
-- Persist Journey
----------------------------------------------------------------------

persistJourney
    :: JourneyStore
    -> Journey
    -> IO ()

persistJourney =
    saveJourney

----------------------------------------------------------------------
-- Fetch Journey by Journey UUID
----------------------------------------------------------------------

fetchJourney
    :: JourneyStore
    -> String      -- Journey UUID
    -> IO (Maybe Journey)

fetchJourney =
    getJourney

----------------------------------------------------------------------
-- Update Journey
----------------------------------------------------------------------

updateJourney
    :: JourneyStore
    -> Journey
    -> IO ()

updateJourney =
    saveJourney