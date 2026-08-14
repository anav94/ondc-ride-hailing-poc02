module Services.SelectService
    ( selectOffer
    , completeSelection
    ) where

import App.AppEnv
import App.Flow

import Control.Monad.IO.Class (liftIO)
import Control.Monad.Reader (asks)

import Data.List (find)
import Domain.Journey
import Storage.JourneyStorage
import Domain.Offer

import Clients.ProviderClient
import qualified Domain.Select.SelectRequest as SelectRequest

import State.JourneyEvent
import State.JourneyStateEngine

import qualified Clients.ProviderSelectRequest as ProviderSelectRequest

----------------------------------------------------------------------
-- Customer Request
----------------------------------------------------------------------

selectOffer
    :: SelectRequest.SelectRequest
    -> Flow ()

selectOffer request = do
    let providerRequest =
            ProviderSelectRequest.ProviderSelectRequest
                { ProviderSelectRequest.journeyId =
                    SelectRequest.journeyId request
                , ProviderSelectRequest.offerId =
                    SelectRequest.offerId request
                }

    liftIO $
        sendSelect providerRequest

----------------------------------------------------------------------
-- Provider Callback
----------------------------------------------------------------------

completeSelection
    :: SelectRequest.SelectRequest
    -> Flow ()

completeSelection request = do

    journeyStore <- asks appJourneyStore
    eventStore   <- asks appEventStore
    eventBus     <- asks appEventBus

    maybeJourney <-
        liftIO $
            fetchJourney
                journeyStore
                (SelectRequest.journeyId request)

    case maybeJourney of

        Nothing -> do

            liftIO $
                putStrLn "Journey not found during selection"

        Just journey ->

            case find
                    (\offer ->
                        offerId offer == SelectRequest.offerId request)
                    (availableOffers journey) of

                Nothing -> do

                    liftIO $
                        putStrLn "Selected offer not found"

                Just offer -> do

                    let updatedJourney =
                            journey
                                { selectedOffer = Just offer }

                    liftIO $
                        updateJourney
                            journeyStore
                            updatedJourney

                    liftIO $
                        putStrLn "Selected offer stored"

                    liftIO $
                        applyEvent
                            journeyStore
                            eventStore
                            eventBus
                            (SelectRequest.journeyId request)
                            OfferSelectedEvent