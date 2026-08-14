module Services.InitService
    ( requestInit
    , completeInit
    ) where

import App.AppEnv
import App.Flow

import Control.Monad.IO.Class (liftIO)
import Control.Monad.Reader (asks)

import Clients.ProviderClient

import State.JourneyEvent
import State.JourneyStateEngine

----------------------------------------------------------------------
-- Customer requests initialization
----------------------------------------------------------------------

requestInit
    :: String
    -> Flow ()

requestInit journeyUUID =
    liftIO $
        sendInit journeyUUID

----------------------------------------------------------------------
-- Provider callback
----------------------------------------------------------------------

completeInit
    :: String
    -> Flow ()

completeInit journeyUUID = do
    liftIO $
        putStrLn $
            "INIT COMPLETED FOR JOURNEY = "
                ++ journeyUUID