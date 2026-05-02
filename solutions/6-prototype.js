// BEGIN
function Money(value, currency = 'usd') {
  this.value = value;
  this.currency = currency;
}

Money.prototype.getValue = function() {
  return this.value;
};

Money.prototype.getCurrency = function() {
  return this.currency;
};

Money.prototype.exchangeTo = function(currency) {
  if (this.currency === currency) {
    return new Money(this.value, this.currency);
  }
  const rate = this.currency === 'usd' ? 0.7 : 1.2;
  return new Money(this.value * rate, currency);
};

Money.prototype.add = function(money) {
  const converted = money.exchangeTo(this.currency);
  return new Money(this.value + converted.getValue(), this.currency);
};

Money.prototype.format = function() {
  const symbols = { usd: 'USD', eur: 'EUR' };
  return this.value.toLocaleString('en-US', {
    style: 'currency',
    currency: symbols[this.currency],
  });
};

export default Money;
// END
