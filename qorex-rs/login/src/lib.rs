mod device_code_auth;
mod pkce;
mod server;

pub use qorex_client::BuildCustomCaTransportError as BuildLoginHttpClientError;
pub use device_code_auth::DeviceCode;
pub use device_code_auth::complete_device_code_login;
pub use device_code_auth::request_device_code;
pub use device_code_auth::run_device_code_login;
pub use server::LoginServer;
pub use server::ServerOptions;
pub use server::ShutdownHandle;
pub use server::run_login_server;

// Re-export commonly used auth types and helpers from qorex-core for compatibility
pub use qorex_app_server_protocol::AuthMode;
pub use qorex_core::AuthManager;
pub use qorex_core::QorexAuth;
pub use qorex_core::auth::AuthDotJson;
pub use qorex_core::auth::CLIENT_ID;
pub use qorex_core::auth::QOREX_API_KEY_ENV_VAR;
pub use qorex_core::auth::OPENAI_API_KEY_ENV_VAR;
pub use qorex_core::auth::login_with_api_key;
pub use qorex_core::auth::logout;
pub use qorex_core::auth::save_auth;
pub use qorex_core::token_data::TokenData;
