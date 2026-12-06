import { PaymentService } from '../../src/payment/payment'

describe('PaymentService', () => {
  let payment: PaymentService

  beforeEach(() => {
    payment = new PaymentService(100)
  })

  test('starts with the given amount and unpaid status', () => {
    expect(payment.getAmount()).toBe(100)
    expect(payment.getIsPaid()).toBe(false)
  })

  test('rejects an invalid starting amount', () => {
    expect(() => new PaymentService(0)).toThrow()
    expect(() => new PaymentService(-1)).toThrow()
    expect(() => new PaymentService(Number.NaN)).toThrow()
  })

  test('applies discounts to the current amount', () => {
    payment.applyDiscount(20)
    expect(payment.getAmount()).toBe(80)

    payment.applyDiscount(20)
    expect(payment.getAmount()).toBe(64)
  })

  test('accepts discount boundary values of 0 and 100', () => {
    payment.applyDiscount(0)
    expect(payment.getAmount()).toBe(100)

    payment.applyDiscount(100)
    expect(payment.getAmount()).toBe(0)
  })

  test('ignores invalid discounts without changing payment state', () => {
    payment.applyDiscount(-1)
    payment.applyDiscount(101)
    payment.applyDiscount(Number.NaN)

    expect(payment.getAmount()).toBe(100)
    expect(payment.getIsPaid()).toBe(false)
  })

  test('allows payment once and ignores discounts after payment', () => {
    expect(payment.pay()).toBe(true)
    expect(payment.getIsPaid()).toBe(true)

    expect(payment.pay()).toBe(false)

    payment.applyDiscount(20)
    expect(payment.getAmount()).toBe(100)
  })
})
