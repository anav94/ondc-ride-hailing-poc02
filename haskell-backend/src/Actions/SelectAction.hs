module Actions.SelectAction
    ( select
    , onSelect
    ) where

import App.Flow

import Domain.Select.SelectRequest

import Services.SelectService

----------------------------------------------------------------------
-- Customer Request
----------------------------------------------------------------------

select
    :: SelectRequest
    -> Flow ()

select request =
    selectOffer request

----------------------------------------------------------------------
-- Provider Callback
----------------------------------------------------------------------

onSelect
    :: SelectRequest
    -> Flow ()

onSelect request =
    completeSelection request