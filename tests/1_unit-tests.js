const chai = require('chai');
let assert = chai.assert;
const ConvertHandler = require('../controllers/convertHandler.js');

let convertHandler = new ConvertHandler();

suite('Unit Tests', function(){

  suite('Function convertHandler.getNum(input)', function() {
    
    test('Whole number input', function(done) {
      assert.equal(convertHandler.getNum('32L'), 32);
      done();
    });
    
    test('Decimal input', function(done) {
      assert.equal(convertHandler.getNum('3.2L'), 3.2);
      done();
    });
    
    test('Fractional input', function(done) {
      assert.equal(convertHandler.getNum('1/2L'), 0.5);
      done();
    });
    
    test('Fractional input with a decimal', function(done) {
      assert.equal(convertHandler.getNum('5.4/3L'), 1.8);
      done();
    });
    
    test('Invalid double fraction', function(done) {
      assert.equal(convertHandler.getNum('3/2/3L'), 'invalid number');
      done();
    });
    
    test('No numerical input (default to 1)', function(done) {
      assert.equal(convertHandler.getNum('L'), 1);
      done();
    });
  });

  suite('Function convertHandler.getUnit(input)', function() {
    
    test('For each valid input unit', function(done) {
      let input = ['gal', 'l', 'mi', 'km', 'lbs', 'kg', 'GAL', 'L', 'MI', 'KM', 'LBS', 'KG'];
      input.forEach(function(ele) {
        assert.equal(convertHandler.getUnit(ele), ele === 'l' || ele === 'L' ? 'L' : ele.toLowerCase());
      });
      done();
    });
    
    test('Invalid input unit', function(done) {
      assert.equal(convertHandler.getUnit('34kilograms'), 'invalid unit');
      done();
    });
  });

  suite('Function convertHandler.getReturnUnit(initUnit)', function() {
    test('Proper return unit for each valid input unit', function(done) {
      let input = ['gal', 'L', 'mi', 'km', 'lbs', 'kg'];
      let expect = ['L', 'gal', 'km', 'mi', 'kg', 'lbs'];
      input.forEach(function(ele, i) {
        assert.equal(convertHandler.getReturnUnit(ele), expect[i]);
      });
      done();
    });
  });

  suite('Function convertHandler.spellOutUnit(unit)', function() {
    test('Proper spelled-out string for each valid input unit', function(done) {
      let input = ['gal', 'L', 'mi', 'km', 'lbs', 'kg'];
      let expect = ['gallons', 'liters', 'miles', 'kilometers', 'pounds', 'kilograms'];
      input.forEach(function(ele, i) {
        assert.equal(convertHandler.spellOutUnit(ele), expect[i]);
      });
      done();
    });
  });

  suite('Function convertHandler.convert(num, unit)', function() {
    test('gal to L', function(done) {
      assert.approximately(convertHandler.convert(5, 'gal'), 18.92705, 0.1);
      done();
    });
    
    test('L to gal', function(done) {
      assert.approximately(convertHandler.convert(5, 'L'), 1.32086, 0.1);
      done();
    });
    
    test('mi to km', function(done) {
      assert.approximately(convertHandler.convert(5, 'mi'), 8.0467, 0.1);
      done();
    });
    
    test('km to mi', function(done) {
      assert.approximately(convertHandler.convert(5, 'km'), 3.10686, 0.1);
      done();
    });
    
    test('lbs to kg', function(done) {
      assert.approximately(convertHandler.convert(5, 'lbs'), 2.26796, 0.1);
      done();
    });
    
    test('kg to lbs', function(done) {
      assert.approximately(convertHandler.convert(5, 'kg'), 11.02312, 0.1);
      done();
    });
  });
});