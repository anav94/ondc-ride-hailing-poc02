{-# LANGUAGE OverloadedStrings #-}

module Api.CancelApi
    ( registerCancelRoutes
    ) where

import Web.Scotty

import App.AppEnv
import App.Flow

import Actions.CancelAction

import qualified Domain.Cancel.CancelRequest as CancelRequest

import qualified Types.OnCancelRequest as OnCancel

registerCancelRoutes
    :: AppEnv
    -> ScottyM ()

registerCancelRoutes appEnv = do

    ----------------------------------------------------------------------
    -- Customer requests cancellation
    ----------------------------------------------------------------------

    post "/journeys/:journeyId/cancel" $ do

        journeyUUID <-
            pathParam "journeyId"

        let cancelRequest =
                CancelRequest.CancelRequest
                    { CancelRequest.journeyId =
                        journeyUUID
                    }

        liftIO $
            runFlow
                appEnv
                (cancel cancelRequest)

        text "cancel requested"

    ----------------------------------------------------------------------
    -- Provider callback
    ----------------------------------------------------------------------

    post "/on-cancel" $ do

        requestBody <-
            jsonData
                :: ActionM OnCancel.OnCancelRequest

        let cancelRequest =
                CancelRequest.CancelRequest
                    { CancelRequest.journeyId =
                        OnCancel.journeyId requestBody
                    }

        liftIO $
            runFlow
                appEnv
                (onCancel cancelRequest)

        text "cancel received"