/*
  This library makes a webhook call to additional applications to extend
  functionality of the indexer. This library is currently targeted at the
  ipfs-file-pin-service app.
*/

// Global npm libraries
import axios from 'axios'

// Local libraries
import config from '../../config/index.js'

class Webhook {
  constructor () {
    // Encapsulate dependencies
    this.axios = axios
    this.config = config
  }

  // Generate a webhook to pass new claim data to the ssp-api.
  // The claim object is passed through as-is: its `proofOfBurnTxid` key is part
  // of the wire format consumed by ipfs-file-pin-service, so it is not renamed
  // even though it may now hold a BCH payment txid (PS010 v2).
  async webhookNewClaim (claim) {
    try {
      const url = `${this.config.pinUrl}/ipfs/pin-claim`
      console.log('webhook calling for new claim: ', url)

      await this.axios.post(url, claim)

      return true
    } catch (err) {
      console.error('Error in webhookNewClaim(): ', err)
      // throw err
      console.log('Skipping error and continuing processing. Check ipfs-file-pin-service')
      return false
    }
  }
}

export default Webhook
