pub(crate) use qorex_skills::install_system_skills;
pub(crate) use qorex_skills::system_cache_root_dir;

use std::path::Path;

pub(crate) fn uninstall_system_skills(qorex_home: &Path) {
    let system_skills_dir = system_cache_root_dir(qorex_home);
    let _ = std::fs::remove_dir_all(&system_skills_dir);
}
