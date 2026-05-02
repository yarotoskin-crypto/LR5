// BEGIN
const make = (numer = 0, denom = 1) => ({
  numer,
  denom,
  setNumer(value) {
    this.numer = value;
  },
  setDenom(value) {
    this.denom = value;
  },
  getNumer() {
    return this.numer;
  },
  getDenom() {
    return this.denom;
  },
  toString() {
    return `${this.numer}/${this.denom}`;
  },
  add(rat) {
    const newNumer = this.numer * rat.getDenom() + this.denom * rat.getNumer();
    const newDenom = this.denom * rat.getDenom();
    return make(newNumer, newDenom);
  },
});

export default make;
// END