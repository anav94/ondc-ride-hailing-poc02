module Actions.CancelAction
    ( cancel
    , onCancel
    ) where

import App.Flow

import Domain.Cancel.CancelRequest

import Services.CancelService

----------------------------------------------------------------------
-- Customer requests cancellation
----------------------------------------------------------------------

cancel
    :: CancelRequest
    -> Flow ()

cancel request =
    requestCancellation
        (journeyId request)

----------------------------------------------------------------------
-- Provider callback
----------------------------------------------------------------------

onCancel
    :: CancelRequest
    -> Flow ()

onCancel request =
    completeCancellation
        (journeyId request)