module Utils.DisplayId where

import Text.Printf (printf)

journeyDisplayId :: Int -> String
journeyDisplayId n =
    printf "JRN-%06d" n

rideRequestDisplayId :: Int -> String
rideRequestDisplayId n =
    printf "RR-%06d" n

driverDisplayId :: Int -> String
driverDisplayId n =
    printf "DRV-%03d" n