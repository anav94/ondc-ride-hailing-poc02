use std::sync::atomic::{AtomicUsize, Ordering};

static RR_COUNTER: AtomicUsize = AtomicUsize::new(32100);

pub fn generate_ride_request_id() -> String {
    let next = RR_COUNTER.fetch_add(1, Ordering::SeqCst) + 1;
    format!("RR{}", next)
}