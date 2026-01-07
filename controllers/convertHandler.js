function ConvertHandler() {
  
  this.getNum = function(input) {
    let result = input.split(/[a-zA-Z]/)[0];
    if (result === "") return 1; 
    
    if (result.split('/').length > 2) return 'invalid number';
    
    try {
      if (result.includes('/')) {
        let values = result.split('/');
        return parseFloat(values[0]) / parseFloat(values[1]);
      }
      return parseFloat(result);
    } catch (e) {
      return 'invalid number';
    }
  };
  
  this.getUnit = function(input) {
    let unit = input.match(/[a-zA-Z]+$/)[0].toLowerCase();
    const validUnits = ['gal', 'l', 'mi', 'km', 'lbs', 'kg'];
    if (!validUnits.includes(unit)) return 'invalid unit';
    return unit === 'l' ? 'L' : unit; // Specific FCC requirement for capital L
  };
  
  this.getReturnUnit = function(initUnit) {
    const map = { 'gal': 'L', 'L': 'gal', 'mi': 'km', 'km': 'mi', 'lbs': 'kg', 'kg': 'lbs' };
    return map[initUnit];
  };

  this.spellOutUnit = function(unit) {
    const map = { 'gal': 'gallons', 'L': 'liters', 'mi': 'miles', 'km': 'kilometers', 'lbs': 'pounds', 'kg': 'kilograms' };
    return map[unit];
  };
  
  this.convert = function(initNum, initUnit) {
    const galToL = 3.78541;
    const lbsToKg = 0.453592;
    const miToKm = 1.60934;
    let result;
    
    switch (initUnit) {
      case 'gal': result = initNum * galToL; break;
      case 'L':   result = initNum / galToL; break;
      case 'lbs': result = initNum * lbsToKg; break;
      case 'kg':  result = initNum / lbsToKg; break;
      case 'mi':  result = initNum * miToKm; break;
      case 'km':  result = initNum / miToKm; break;
    }
    return parseFloat(result.toFixed(5));
  };
}

module.exports = ConvertHandler;