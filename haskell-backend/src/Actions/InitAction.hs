module Actions.InitAction
    ( initialize
    , onInit
    ) where

import App.Flow

import Domain.Init.InitRequest

import Services.InitService

----------------------------------------------------------------------
-- Customer Request
----------------------------------------------------------------------

initialize
    :: InitRequest
    -> Flow ()

initialize request =
    requestInit
        (journeyId request)

----------------------------------------------------------------------
-- Provider Callback
----------------------------------------------------------------------

onInit
    :: InitRequest
    -> Flow ()

onInit request =
    completeInit
        (journeyId request)