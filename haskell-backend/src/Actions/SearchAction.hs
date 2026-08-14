module Actions.SearchAction
    ( search
    ) where

import App.Flow

import Domain.Journey (Journey)
import qualified Domain.Search.SearchRequest as SearchRequest

import Services.SearchService

search
    :: SearchRequest.SearchRequest
    -> Flow Journey

search request =
    createNewJourney request