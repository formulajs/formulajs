import * as dateTime from './date-time.js'
import * as engineering from './engineering.js'
import * as mathTrig from './math-trig.js'
import * as statistical from './statistical.js'

export const BETADIST = statistical.BETA.DIST
export const BETAINV = statistical.BETA.INV
export const BINOMDIST = statistical.BINOM.DIST
export const CEILINGMATH = mathTrig.CEILING.MATH
export const CEILINGPRECISE = mathTrig.CEILING.PRECISE
export const CHIDIST = statistical.CHISQ.DIST
export const CHIDISTRT = statistical.CHISQ.DIST.RT
export const CHIINV = statistical.CHISQ.INV
export const CHIINVRT = statistical.CHISQ.INV.RT
export const CHITEST = statistical.CHISQ.TEST
export const COVAR = statistical.COVARIANCE.P
export const COVARIANCEP = statistical.COVARIANCE.P
export const COVARIANCES = statistical.COVARIANCE.S
export const CRITBINOM = statistical.BINOM.INV
export const ERFCPRECISE = engineering.ERFC.PRECISE
export const ERFPRECISE = engineering.ERF.PRECISE
export const EXPONDIST = statistical.EXPON.DIST
export const FDIST = statistical.F.DIST
export const FDISTRT = statistical.F.DIST.RT
export const FINV = statistical.F.INV
export const FINVRT = statistical.F.INV.RT
export const FLOORMATH = mathTrig.FLOOR.MATH
export const FLOORPRECISE = mathTrig.FLOOR.PRECISE
export const FTEST = statistical.F.TEST
export const GAMMADIST = statistical.GAMMA.DIST
export const GAMMAINV = statistical.GAMMA.INV
export const GAMMALNPRECISE = statistical.GAMMALN.PRECISE
export const HYPGEOMDIST = statistical.HYPGEOM.DIST
export const LOGINV = statistical.LOGNORM.INV

/**
 * Returns the cumulative lognormal distribution.
 *
 * Category: Compatibility
 *
 * @param {*} x The value at which to evaluate the function.
 * @param {*} mean The mean of ln(x).
 * @param {*} standard_dev The standard deviation of ln(x).
 * @param {*} [cumulative] Optional. Pass FALSE for the density as in LOGNORM.DIST.
 */
export const LOGNORMDIST = (x, mean, standard_dev, cumulative = true) =>
  statistical.LOGNORM.DIST(x, mean, standard_dev, cumulative)

export const LOGNORMINV = statistical.LOGNORM.INV
export const MODEMULT = statistical.MODE.MULT
export const MODESNGL = statistical.MODE.SNGL
export const NEGBINOMDIST = statistical.NEGBINOM.DIST
export const NETWORKDAYSINTL = dateTime.NETWORKDAYS.INTL
export const NORMDIST = statistical.NORM.DIST
export const NORMINV = statistical.NORM.INV

/**
 * Returns the standard normal cumulative distribution.
 *
 * Category: Compatibility
 *
 * @param {*} z The value for which you want the distribution.
 * @param {*} [cumulative] Optional. Pass FALSE for the density as in NORM.S.DIST.
 */
export const NORMSDIST = (z, cumulative = true) => statistical.NORM.S.DIST(z, cumulative)

export const NORMSINV = statistical.NORM.S.INV
export const PERCENTILEEXC = statistical.PERCENTILE.EXC
export const PERCENTILEINC = statistical.PERCENTILE.INC
export const PERCENTRANKEXC = statistical.PERCENTRANK.EXC
export const PERCENTRANKINC = statistical.PERCENTRANK.INC
export const POISSONDIST = statistical.POISSON.DIST
export const QUARTILEEXC = statistical.QUARTILE.EXC
export const QUARTILEINC = statistical.QUARTILE.INC
export const RANKAVG = statistical.RANK.AVG
export const RANKEQ = statistical.RANK.EQ
export const SKEWP = statistical.SKEW.P
export const STDEVP = statistical.STDEV.P
export const STDEVS = statistical.STDEV.S
export const TDIST = statistical.T.DIST
export const TDISTRT = statistical.T.DIST.RT
export const TINV = statistical.T.INV
export const TTEST = statistical.T.TEST
export const VARP = statistical.VAR.P
export const VARS = statistical.VAR.S
export const WEIBULLDIST = statistical.WEIBULL.DIST
export const WORKDAYINTL = dateTime.WORKDAY.INTL
export const ZTEST = statistical.Z.TEST
