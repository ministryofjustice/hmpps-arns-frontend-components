// Require app insights before anything else to allow for instrumentation of bunyan and express
import 'applicationinsights'

import app from './server/index'
import logger from './logger'

app.then(application => {
  application.listen(application.get('port'), () => {
    logger.info(`Server listening on port ${application.get('port')}`)
  })
})
