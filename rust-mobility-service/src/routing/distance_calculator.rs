pub struct DistanceCalculator;

impl DistanceCalculator {
    const EARTH_RADIUS_KM: f64 = 6371.0;

    pub fn calculate_distance(
        start_lat: f64,
        start_lon: f64,
        end_lat: f64,
        end_lon: f64,
    ) -> f64 {
        let d_lat = (end_lat - start_lat).to_radians();
        let d_lon = (end_lon - start_lon).to_radians();

        let start_lat = start_lat.to_radians();
        let end_lat = end_lat.to_radians();

        let a = (d_lat / 2.0).sin().powi(2)
            + start_lat.cos()
                * end_lat.cos()
                * (d_lon / 2.0).sin().powi(2);

        let c = 2.0 * a.sqrt().atan2((1.0 - a).sqrt());

        Self::EARTH_RADIUS_KM * c
    }
}