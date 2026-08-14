{-# LANGUAGE GeneralizedNewtypeDeriving #-}

module Infrastructure.IdGenerator
    ( generateJourneyUUID
    , generateRideId
    , generateOfferId
    , generateTransactionId
    , generateMessageId
    ) where

import Data.IORef
import System.IO.Unsafe (unsafePerformIO)

import Data.UUID (toString)
import Data.UUID.V4 (nextRandom)
import Text.Printf (printf)

----------------------------------------------------------------------
-- UUID Generators
----------------------------------------------------------------------

generateJourneyUUID :: IO String
generateJourneyUUID =
    toString <$> nextRandom

generateTransactionId :: IO String
generateTransactionId =
    toString <$> nextRandom

generateMessageId :: IO String
generateMessageId =
    toString <$> nextRandom

----------------------------------------------------------------------
-- Business ID Counters
----------------------------------------------------------------------

{-# NOINLINE rideCounter #-}
rideCounter :: IORef Int
rideCounter =
    unsafePerformIO (newIORef 32100)

{-# NOINLINE offerCounter #-}
offerCounter :: IORef Int
offerCounter =
    unsafePerformIO (newIORef 4500)

----------------------------------------------------------------------
-- Business ID Generators
----------------------------------------------------------------------

generateRideId :: IO String
generateRideId =
    atomicModifyIORef' rideCounter $
        \counter ->
            let next = counter + 1
            in (next, printf "JRN%04d" next)

generateOfferId :: IO String
generateOfferId =
    atomicModifyIORef' offerCounter $
        \counter ->
            let next = counter + 1
            in (next, printf "OFF-%06d" next)