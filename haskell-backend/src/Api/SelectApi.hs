{-# LANGUAGE OverloadedStrings #-}

module Api.SelectApi
    ( registerSelectRoutes
    ) where

import Web.Scotty

import App.AppEnv
import App.Flow

import qualified Domain.Journey as Journey

import Actions.SelectAction
import Actions.JourneyAction

import qualified Beckn.BecknResponse as BecknResponse

import qualified Domain.Select.SelectRequest as SelectRequest
import qualified Domain.Select.SelectResponse as SelectResponse
import qualified Domain.Select.CustomerSelectRequest as CustomerSelectRequest

import Infrastructure.ContextBuilder


registerSelectRoutes
    :: AppEnv
    -> ScottyM ()

registerSelectRoutes appEnv = do

    post "/journeys/:journeyId/select" $ do

        journeyKey <-
            pathParam "journeyId"

        body <-
            jsonData
                :: ActionM CustomerSelectRequest.CustomerSelectRequest

        let request =
                SelectRequest.SelectRequest
                    { SelectRequest.journeyId = journeyKey
                    , SelectRequest.offerId = CustomerSelectRequest.offerId body
                    }

        liftIO $
            runFlow
                appEnv
                (select request)

        maybeJourney <-
            liftIO $
                runFlow
                    appEnv
                    (getJourney journeyKey)

        case maybeJourney of

            Nothing ->
                text "Journey not found"

            Just journey -> do

                responseContext <-
                    liftIO $
                        buildContext
                            "select"

                let responseMessage =
                        SelectResponse.SelectResponse
                            { SelectResponse.journeyId =
                                Journey.journeyUUID journey

                            , SelectResponse.state =
                                show
                                    (Journey.currentState journey)
                            }

                json $
                    BecknResponse.BecknResponse
                        { BecknResponse.context =
                            responseContext

                        , BecknResponse.message =
                            responseMessage
                        }

    ----------------------------------------------------------------------
    -- Provider Callback
    ----------------------------------------------------------------------

    post "/on-select" $ do

        liftIO $
            putStrLn "========== ON-SELECT CALLBACK HIT =========="

        requestBody <-
            jsonData
                :: ActionM SelectRequest.SelectRequest

        liftIO $
            putStrLn $
                "Journey ID = " ++ SelectRequest.journeyId requestBody

        liftIO $
            runFlow
                appEnv
                (onSelect requestBody)

        liftIO $
            putStrLn "========== ON-SELECT COMPLETED =========="

        text "select received"