const express = require('express');
const reporting = require('./reporting');
const auth = require('../../middelwares/auth');

const router = express.Router();

router.get('/', auth, reporting.index)
router.get('/line-chart', auth, reporting.lineChart)
router.post('/index', auth, reporting.data)

router.get('/marketing-roi', auth, reporting.marketingRoi)
router.get('/sales-funnel', auth, reporting.salesFunnel)
router.get('/time-on-market', auth, reporting.timeOnMarket)

module.exports = router