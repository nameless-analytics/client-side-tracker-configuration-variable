// --------------------------------------------------------------------------------------------------------------
// NAMELESS ANALYTICS | CLIENT SIDE | TRACKER CONFIGURATION VARIABLE
// This variable is used to store configuration data for the Nameless Analytics Client-Side Tracker Tag.
// --------------------------------------------------------------------------------------------------------------

const Object = require('Object');

data.is_na_config_variable = true;

Object.delete(data, 'gtmEventId');
// The platform's code is for GTM monitoring, which reads it from the container: no event carries it.
Object.delete(data, 'platform_code');
return data;
