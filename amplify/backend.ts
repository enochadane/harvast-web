import { defineBackend } from '@aws-amplify/backend';
import { auth } from './auth/resource';
import { data } from './data/resource';

/**
 * @see https://docs.amplify.aws/react/build-a-backend/ to add storage, functions, and more
 */
defineBackend({
  auth,
  data,
});

// backend.addOutput({
//   auth: {
//     aws_region: process.env.COGNITO_REGION,
//     user_pool_id: process.env.COGNITO_USER_POOL_ID,
//     user_pool_client_id: process.env.COGNITO_USER_POOL_CLIENT_ID,
//     username_attributes: ['phone_number'],
//     standard_required_attributes: ['phone_number'],
//     user_verification_types: ['phone_number'],
//     mfa_configuration: 'NONE',
//     unauthenticated_identities_enabled: true,
//     password_policy: {
//       min_length: 8,
//       require_lowercase: true,
//       require_uppercase: true,
//       require_numbers: true,
//       require_symbols: true,
//     },
//   },
// });
