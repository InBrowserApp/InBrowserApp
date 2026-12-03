use rs_retrace::{ClassFilter, Retracer};
use std::{
    mem, str,
    sync::{
        atomic::{AtomicBool, Ordering},
        Mutex,
    },
};

static INPUT: Mutex<Vec<u8>> = Mutex::new(Vec::new());
static OUTPUT: Mutex<Vec<u8>> = Mutex::new(Vec::new());
static PARTIAL: AtomicBool = AtomicBool::new(false);

#[unsafe(no_mangle)]
pub extern "C" fn prepare_input(length: usize) -> *mut u8 {
    let mut input = INPUT.lock().unwrap();
    input.resize(length, 0);
    input.as_mut_ptr()
}

#[unsafe(no_mangle)]
pub extern "C" fn retrace(mapping_length: usize) -> i32 {
    let input = mem::take(&mut *INPUT.lock().unwrap());
    let Some((mapping, trace)) = input.split_at_checked(mapping_length) else {
        return -1;
    };
    let (Ok(mapping), Ok(trace)) = (str::from_utf8(mapping), str::from_utf8(trace)) else {
        return -1;
    };
    if mapping.trim().is_empty() {
        return -1;
    }
    let filter = ClassFilter::from_stack_trace(trace);
    let Ok(retracer) = Retracer::from_mapping_with_filter(mapping.trim_start_matches('\u{feff}'), &filter) else {
        return -1;
    };
    PARTIAL.store(!retracer.warnings().is_empty(), Ordering::Relaxed);
    let mut output = OUTPUT.lock().unwrap();
    *output = retracer.retrace_stack_trace(trace).into_bytes();
    output.len() as i32
}

#[unsafe(no_mangle)]
pub extern "C" fn result_pointer() -> *const u8 {
    OUTPUT.lock().unwrap().as_ptr()
}

#[unsafe(no_mangle)]
pub extern "C" fn has_warnings() -> bool {
    PARTIAL.load(Ordering::Relaxed)
}
