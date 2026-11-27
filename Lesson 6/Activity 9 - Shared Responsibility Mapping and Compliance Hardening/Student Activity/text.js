checkMultiFactor

function checkcredentials(config) {
      return config.adminCredentials.unique && config.adminCredentials.defaultPasswordChanged;
    }