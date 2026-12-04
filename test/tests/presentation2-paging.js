var expect = require('chai').expect;
var should = require('chai').should();
var manifesto = require('../../dist-commonjs/');
var manifests = require('../fixtures/manifests');
var ViewingHint = require('@iiif/vocabulary/dist-commonjs/').ViewingHint;

var manifest;

describe('#presentation2Paging', function() {

    it('loads successfully', function (done) {
        manifesto.loadManifest(manifests.presentation2Paging).then(function(data) {
            manifest = manifesto.parseManifest(data);
            done();
        });
    });

    describe('#isPaged', function() {
        it('is paged', function () {
            var viewingHint = manifest.getViewingHint();
            viewingHint.should.equal(ViewingHint.PAGED);
        });
    });
    
    describe('#isPagingEnabled', function() {
        it('is paging enabled', function () {
            var enabled = manifest.isPagingEnabled();
            enabled.should.equal(true);
        });
    });

    describe('#getNextPageIndex', function() {
        it('skips to the canvas after the current spread', function () {
            var sequence = manifest.getSequenceByIndex(0);
            sequence.getNextPageIndex(0, true).should.equal(1);
            sequence.getNextPageIndex(1, true).should.equal(3);
            sequence.getNextPageIndex(2, true).should.equal(3);
        });
    });

    describe('#getPrevPageIndex', function() {
        it('skips to the canvas before the current spread', function () {
            var sequence = manifest.getSequenceByIndex(0);
            sequence.getPrevPageIndex(1, true).should.equal(0);
            sequence.getPrevPageIndex(4, true).should.equal(2);
            sequence.getPrevPageIndex(3, true).should.equal(2);
        });
    });

});