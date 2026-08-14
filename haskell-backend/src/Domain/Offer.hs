module Domain.Offer where

data Offer =
    Offer
        { offerId :: String

        , driverName :: String

        , vehicleType :: String

        , vehicleNumber :: String

        , vehicleModel :: String

        , estimatedFare :: Double

        , currency :: String

        , etaMinutes :: Int

        , estimatedDistance :: String
        }
        deriving (Show)