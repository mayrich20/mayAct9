"use strict";

// Simulated settings only. Refreshing the page restores these starter values.
const cloudConfig = {
  
  adminCredentials: {
     unique: true, 
     defaultPasswordChanged: true 
    },

  firewall: { 
    unrestrictedAdminAccess: true, 
    adminSource: "0.0.0.0/0" 
  },

  logging: {
     enabled: true, 
     retentionDays: 30, 
     protectedFromChanges: true 
    },

  storage: { 
    encrypted: true, 
    encryptedInTransit: true 
  },
 
  multifactor: {
    code: "may-2391",
    key: "hello",
    verification: true,
    mpin: 1234
  },
  
  disclosure: {
    security: true,

  }
  
  
};
