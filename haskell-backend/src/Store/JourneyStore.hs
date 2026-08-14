module Store.JourneyStore
    ( JourneyStore
    , newJourneyStore
    , saveJourney
    , getJourney
    ) where

import Data.IORef
import qualified Data.Map as Map

import Domain.Journey

----------------------------------------------------------------------
-- Journey Store
----------------------------------------------------------------------

type JourneyStore =
    IORef (Map.Map String Journey)

newJourneyStore :: IO JourneyStore
newJourneyStore =
    newIORef Map.empty

----------------------------------------------------------------------
-- Save Journey
----------------------------------------------------------------------

saveJourney
    :: JourneyStore
    -> Journey
    -> IO ()

saveJourney store journey =
    atomicModifyIORef'
        store
        (\journeys ->
            ( Map.insert
                (journeyUUID journey)
                journey
                journeys
            , ()
            )
        )

----------------------------------------------------------------------
-- Fetch Journey by Journey UUID
----------------------------------------------------------------------

getJourney
    :: JourneyStore
    -> String
    -> IO (Maybe Journey)

getJourney store journeyUUID =
    Map.lookup
        journeyUUID
        <$> readIORef store