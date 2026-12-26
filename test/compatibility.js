import { expect } from 'chai'
import * as compatibility from '../src/compatibility.js'
import * as error from '../src/utils/error.js'

describe('Compatibility', () => {
  it('BETADIST', () => {
    // the example in Microsoft's documentation
    expect(compatibility.BETADIST(2, 8, 10, 1, 3)).to.approximately(0.6854705810546875, 1e-9)
    // exact value: the chance of 8 or more successes in 17 trials with probability (1.5 - 1) / (3 - 1)
    expect(compatibility.BETADIST(1.5, 8, 10, 1, 3)).to.approximately(172815655 / 4294967296, 1e-9)
    expect(compatibility.BETADIST(0.25, 8, 10)).to.approximately(172815655 / 4294967296, 1e-9)
    expect(compatibility.BETADIST(4, 8, 10, 1, 3)).to.equal(error.num)
    // empty bounds, Excel: BETADIST(0.5,8,10,,)
    expect(compatibility.BETADIST(0.5, 8, 10, null, null)).to.approximately(0.685470581054688, 1e-9)
    // control: too few arguments
    expect(compatibility.BETADIST(2, 8)).to.equal(error.value)
  })
})
