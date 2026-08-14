{-# LANGUAGE OverloadedStrings #-}

module Api.InitApi
    ( registerInitRoutes
    ) where

import Web.Scotty

import App.AppEnv
import App.Flow

import Actions.InitAction

import qualified Domain.Init.InitRequest as InitRequest

import qualified Types.OnInitRequest as OnInit

registerInitRoutes
    :: AppEnv
    -> ScottyM ()

registerInitRoutes appEnv = do

    ----------------------------------------------------------------------
    -- Customer Request
    ----------------------------------------------------------------------

    post "/journeys/:journeyId/init" $ do

        journeyUUID <-
            pathParam "journeyId"

        let request =
                InitRequest.InitRequest
                    { InitRequest.journeyId =
                        journeyUUID
                    }

        liftIO $
            runFlow
                appEnv
                (initialize request)

        text "init requested"

    ----------------------------------------------------------------------
    -- Provider Callback
    ----------------------------------------------------------------------

    post "/on-init" $ do

        requestBody <-
            jsonData
                :: ActionM OnInit.OnInitRequest

        let request =
                InitRequest.InitRequest
                    { InitRequest.journeyId =
                        OnInit.journeyId requestBody
                    }

        liftIO $
            runFlow
                appEnv
                (onInit request)

        text "init received"