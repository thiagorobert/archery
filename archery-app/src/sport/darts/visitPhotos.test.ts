import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { visitCaption, visitsWithPhotos } from './visitPhotos';
import { galleryOf } from '../../components/photos/gallery';

describe('visitCaption', () => {
  it('lists the visit, its darts and what it scored', () => {
    assert.equal(
      visitCaption({ number: 3, darts: ['T20', '20', '5'], result: '85' }),
      'Visit 3 · T20 · 20 · 5 = 85'
    );
  });

  it('names the player and adds bust or checkout', () => {
    assert.equal(
      visitCaption({
        number: 7,
        player: 'Bob',
        darts: ['T20', 'D16'],
        result: '92',
        notes: ['checkout'],
      }),
      'Visit 7 · Bob · T20 · D16 = 92 · checkout'
    );
    assert.equal(
      visitCaption({
        number: 4,
        darts: ['T20', 'T20', '20'],
        result: '0',
        notes: ['bust'],
      }),
      'Visit 4 · T20 · T20 · 20 = 0 · bust'
    );
  });
});

describe('visitsWithPhotos', () => {
  it('gives each visit its pictures, in the visits order', () => {
    const visits = [
      { id: 'v1', endNumber: 1 },
      { id: 'v2', endNumber: 2 },
      { id: 'v3', endNumber: 3 },
    ];
    const pictures = new Map([
      ['v3', ['blob:c']],
      ['v1', ['blob:a', 'blob:b']],
    ]);
    const groups = visitsWithPhotos(visits, pictures, (v) => `V${v.endNumber}`);
    assert.deepEqual(
      groups.map(({ visit, photos }) => [visit.id, photos.map((p) => p.url)]),
      [
        ['v1', ['blob:a', 'blob:b']],
        ['v2', []],
        ['v3', ['blob:c']],
      ]
    );
    assert.equal(groups[0]!.photos[1]!.alt, 'Visit 1 picture');
    assert.equal(groups[2]!.photos[0]!.caption, 'V3');
    assert.deepEqual(
      galleryOf(groups).map((p) => p.key),
      ['blob:a', 'blob:b', 'blob:c']
    );
  });
});
